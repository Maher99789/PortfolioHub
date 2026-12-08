export type Protocol = "SPI" | "UART" | "I2C";
export type Tick = { v: number[]; text: string; s: Record<string, any> };
export type Sim = { names: string[]; dirs: string[]; ticks: Tick[] };

export const hex = (b: number) =>
  "0x" + b.toString(16).toUpperCase().padStart(2, "0");
export const bin8 = (b: number) => (b & 0xff).toString(2).padStart(8, "0");

const msb = (b: number) =>
  Array.from({ length: 8 }, (_, i) => (b >> (7 - i)) & 1);
const lsb = (b: number) => Array.from({ length: 8 }, (_, i) => (b >> i) & 1);

// Every bit lasts 4 ticks. One tick is one small step of the animation.

export function buildSPI(m: number, s: number): Sim {
  const ticks: Tick[] = [];
  const mb = msb(m);
  const sb = msb(s);
  for (let i = 0; i < 4; i++)
    ticks.push({
      v: [1, 0, 0, 0],
      text: "CS is high, so no slave is selected. The bus is idle.",
      s: { mreg: m, sreg: s, k: -1 },
    });
  for (let k = 0; k < 8; k++) {
    for (let p = 0; p < 4; p++) {
      const done = k + (p >= 2 ? 1 : 0);
      const mreg = ((m << done) | (s >> (8 - done))) & 0xff;
      const sreg = ((s << done) | (m >> (8 - done))) & 0xff;
      const text =
        p < 2
          ? `Bit ${k + 1} of 8: the master puts ${mb[k]} on MOSI and the slave puts ${sb[k]} on MISO.`
          : p === 2
            ? "SCK rises: each side reads the bit on its input line and shifts it into its register."
            : "SCK is still high. The registers have shifted by one bit. Next, SCK falls and the next bit is put on the lines.";
      ticks.push({
        v: [0, p >= 2 ? 1 : 0, mb[k], sb[k]],
        text,
        s: { mreg, sreg, k },
      });
    }
  }
  for (let i = 0; i < 4; i++)
    ticks.push({
      v: [1, 0, 0, 0],
      text: `CS goes high: the transfer is over. The master received ${hex(s)} and the slave received ${hex(m)}. Both bytes were exchanged at the same time.`,
      s: { mreg: s, sreg: m, k: 8 },
    });
  return {
    names: ["CS", "SCK", "MOSI", "MISO"],
    dirs: ["\u2192", "\u2192", "\u2192", "\u2190"],
    ticks,
  };
}

export function buildUART(b: number): Sim {
  const ticks: Tick[] = [];
  const bits = lsb(b);
  const recv: (number | null)[] = Array(8).fill(null);
  const snap = () => ({ recv: [...recv], done: false });
  for (let i = 0; i < 8; i++)
    ticks.push({
      v: [1],
      text: "The line is idle (high). Nothing is being sent.",
      s: snap(),
    });
  for (let p = 0; p < 4; p++)
    ticks.push({
      v: [0],
      text:
        p < 2
          ? "Start bit: the sender pulls the line low. The receiver sees the falling edge and starts its timer."
          : "The receiver waits until the middle of each bit before it reads the line.",
      s: snap(),
    });
  for (let k = 0; k < 8; k++) {
    for (let p = 0; p < 4; p++) {
      if (p === 2) recv[k] = bits[k];
      const name = k === 0 ? " (LSB, sent first)" : k === 7 ? " (MSB, sent last)" : "";
      ticks.push({
        v: [bits[k]],
        text:
          p < 2
            ? `Data bit ${k}${name} = ${bits[k]} is on the line.`
            : `The receiver reads the middle of the bit and stores ${bits[k]} as bit ${k}.`,
        s: snap(),
      });
    }
  }
  for (let p = 0; p < 4; p++)
    ticks.push({
      v: [1],
      text: "Stop bit: the line goes back high. The frame is complete.",
      s: snap(),
    });
  const ch = b >= 32 && b < 127 ? ` (the character "${String.fromCharCode(b)}")` : "";
  for (let i = 0; i < 8; i++)
    ticks.push({
      v: [1],
      text: `The receiver now holds ${hex(b)}${ch}. There was no clock wire: both sides only agreed on the speed.`,
      s: { recv: [...recv], done: true },
    });
  return { names: ["TX to RX"], dirs: ["\u2192"], ticks };
}

export const I2C_DEVICE = 0x68;

export function buildI2C(addr: number, data: number): Sim {
  const ticks: Tick[] = [];
  const st = {
    addr: Array(8).fill(null) as (number | null)[],
    addrAck: null as number | null,
    data: Array(8).fill(null) as (number | null)[],
    dataAck: null as number | null,
    driver: "none",
  };
  const snap = () => ({
    addr: [...st.addr],
    addrAck: st.addrAck,
    data: [...st.data],
    dataAck: st.dataAck,
    driver: st.driver,
  });
  const push = (scl: number, sda: number, text: string) =>
    ticks.push({ v: [scl, sda], text, s: snap() });

  for (let i = 0; i < 4; i++)
    push(1, 1, "Both lines are pulled high by the pull-up resistors. The bus is idle.");

  const sclP = [0, 1, 1, 0];
  const startScl = [1, 1, 1, 0];
  const startSda = [1, 1, 0, 0];
  st.driver = "master";
  for (let p = 0; p < 4; p++)
    push(
      startScl[p],
      startSda[p],
      "START: the master pulls SDA low while SCL is high. Every device on the bus now listens.",
    );

  const addrBits = [...Array.from({ length: 7 }, (_, i) => (addr >> (6 - i)) & 1), 0];
  for (let i = 0; i < 8; i++) {
    for (let p = 0; p < 4; p++) {
      if (p >= 1) st.addr[i] = addrBits[i];
      push(
        sclP[p],
        addrBits[i],
        i < 7
          ? `Address byte: the master sends address bit ${6 - i} = ${addrBits[i]}. Data changes only while SCL is low.`
          : "The last bit is R/W. It is 0, which means the master wants to write.",
      );
    }
  }
  const found = addr === I2C_DEVICE;
  st.driver = found ? "slave" : "none";
  for (let p = 0; p < 4; p++) {
    if (p >= 1) st.addrAck = found ? 0 : 1;
    push(
      sclP[p],
      found ? 0 : 1,
      found
        ? `ACK: the slave with address ${hex(I2C_DEVICE)} recognises its address and pulls SDA low.`
        : `NACK: no device has address ${hex(addr)}, so nobody pulls SDA low and it stays high.`,
    );
  }

  if (found) {
    st.driver = "master";
    const dBits = msb(data);
    for (let i = 0; i < 8; i++) {
      for (let p = 0; p < 4; p++) {
        if (p >= 1) st.data[i] = dBits[i];
        push(
          sclP[p],
          dBits[i],
          `Data byte: the master sends bit ${7 - i} = ${dBits[i]}, most significant bit first.`,
        );
      }
    }
    st.driver = "slave";
    for (let p = 0; p < 4; p++) {
      if (p >= 1) st.dataAck = 0;
      push(sclP[p], 0, `ACK: the slave pulls SDA low to confirm it received ${hex(data)}.`);
    }
  }

  st.driver = "master";
  const stopScl = [0, 1, 1, 1];
  const stopSda = [0, 0, 0, 1];
  for (let p = 0; p < 4; p++)
    push(
      stopScl[p],
      stopSda[p],
      found
        ? "STOP: the master releases SDA while SCL is high. The bus is free again."
        : "The master gives up and sends STOP: SDA rises while SCL is high.",
    );
  st.driver = "none";
  for (let i = 0; i < 4; i++)
    push(
      1,
      1,
      found
        ? `Done: ${hex(data)} was written to the device at address ${hex(I2C_DEVICE)}.`
        : "Done: nothing was written because the address was not acknowledged.",
    );
  return { names: ["SCL", "SDA"], dirs: ["\u2192", "\u2194"], ticks };
}
