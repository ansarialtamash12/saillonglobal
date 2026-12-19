import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { navy: "#0B2545", blue: "#123D68", teal: "#079B8E", gold: "#D9A52B", brand: "#E85D2A", mist: "#F7FAFC" },
    fontFamily: { display: ["Fraunces", "Georgia", "serif"], sans: ["Inter", "system-ui", "sans-serif"] },
  } },
  plugins: [],
};
export default config;
