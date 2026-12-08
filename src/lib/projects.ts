export type Project = {
  title: string;
  description: string;
  why?: { label: string; text: string };
  tags: string[];
};

// Add a new project here and it appears on the Projects page.
export const projects: Project[] = [
  {
    title: "Electric motor test bench",
    description:
      "Desktop application used as a test bench for an electric motor framework.",
    why: {
      label: "Why Wails",
      text: "Wails combines a Go backend with a web interface and uses the system webview, so apps are small and fast, and build for Windows, macOS and Linux.",
    },
    tags: ["Wails", "Svelte", "TypeScript"],
  },
  {
    title: "STM32H7 touchscreen interface",
    description:
      "Embedded project on STM32H7 with a graphical interface made in TouchGFX, configured with STM32CubeIDE and CubeMX.",
    tags: ["STM32H7", "TouchGFX", "STM32CubeIDE", "CubeMX"],
  },
  {
    title: "Microcontroller drivers for ATSAM",
    description:
      "Drivers for UART, internal flash memory and external QSPI flash memory.",
    tags: ["C/C++", "ATSAM", "UART", "QSPI flash"],
  },
  {
    title: "Robotics with ROS 2",
    description: "Robotics project built with the ROS 2 framework.",
    tags: ["ROS 2", "Robotics"],
  },
  {
    title: "Personal portfolio website",
    description:
      "The website you are viewing, built as a Svelte and TypeScript project.",
    why: {
      label: "Why Svelte and TypeScript",
      text: "Svelte compiles to small, fast JavaScript, and TypeScript catches mistakes before the code runs. The result is a light page that is easy to maintain.",
    },
    tags: ["Svelte", "TypeScript"],
  },
];
