/** @type {import('tailwindcss').Config} */
module.exports = {
  // Touch screens keep :hover on after a tap.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#152a3e", soft: "#c3d3e0" },
        // These change between day and night. Set in globals.css.
        ...Object.fromEntries(
          [
            "page",
            "fg",
            "muted",
            "dim",
            "rule",
            "focus",
            "button",
            "on-button",
            "bar",
            "bar-edge",
            "lamp",
            "job",
            "job-1",
            "job-line",
            "job-link",
            "contact",
          ].map((name) => [name, `var(--${name})`]),
        ),
      },
      boxShadow: {
        bar: "var(--shadow-bar)",
        card: "var(--shadow-card)",
        "card-raised": "var(--rim), 0 18px 30px #00000026",
        job: "var(--shadow-job)",
        rim: "var(--rim)",
        "rim-raised": "var(--rim), 0 8px 16px #0000002e",
      },
      transitionTimingFunction: {
        // Set in globals.css.
        arrive: "var(--arrive)",
        travel: "var(--travel)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "cursive"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
