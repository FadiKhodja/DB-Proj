import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // MUI handles most styling; Tailwind kept utility-only to avoid conflicts.
  // Disable preflight so it doesn't reset MUI styles.
  corePlugins: { preflight: false },
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
