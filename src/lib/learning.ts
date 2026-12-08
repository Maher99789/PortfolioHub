export type Note = {
  title: string;
  description: string;
  file: string; // PDF placed in public/learning/
};

// Add a PDF to public/learning/, then add a block here.
export const notes: Note[] = [
  {
    title: "SPI communication",
    description: "Signals, the four modes and tips for writing an SPI driver.",
    file: "/learning/spi-communication.pdf",
  },
  {
    title: "UART communication",
    description: "Frame format, baud rate, errors and driver tips.",
    file: "/learning/uart-communication.pdf",
  },
  {
    title: "I2C communication",
    description: "Addressing, ACK, repeated start and a bus scan.",
    file: "/learning/i2c-communication.pdf",
  },
];