import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1020", charcoal: "#151A2B", edge: "#262D45",
        cyan: { neon: "#22E4FF" }, violet: { arcade: "#8B5CF6", text: "#A78BFA" }, volt: "#3B82F6", ink: "#E6EAF5", mute: "#9AA3BF"
      },
      fontFamily: { sans: ['ui-rounded', '"Segoe UI"', "system-ui", "sans-serif"] }
    }
  },
  plugins: []
};
export default config;
