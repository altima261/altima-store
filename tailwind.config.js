import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx","./components/**/*.tsx"],
  theme: { extend: { colors: { ink:"#050507", lift:"#0C0B0A", gold:"#D4AF37", shine:"#FFD700" },
    fontFamily: { display:["var(--f-serif)"], head:["var(--f-cairo)"], body:["var(--f-plex)"] } } },
  plugins: [] } satisfies Config;
