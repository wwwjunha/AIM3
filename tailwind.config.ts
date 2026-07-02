import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        graphite: "#121212",
        slategold: "#cda349",
        goldsoft: "#f6df9b",
      },
      boxShadow: {
        halo: "0 0 40px rgba(246, 223, 155, 0.14)",
        panel: "0 20px 60px rgba(0, 0, 0, 0.45)",
      },
      backgroundImage: {
        "gold-radial":
          "radial-gradient(circle at top, rgba(246,223,155,0.24), rgba(246,223,155,0) 45%)",
      },
    },
  },
  plugins: [],
};

export default config;
