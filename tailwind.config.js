/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./script.js", "./features.js"],
  theme: {
    extend: {
      colors: {
        "inverse-primary": "#486800",
        "secondary-container": "#474746",
        "on-error": "#690005",
        "on-tertiary-container": "#656464",
        "surface": "#121414",
        "inverse-surface": "#e2e2e2",
        "surface-container-highest": "#333535",
        "surface-bright": "#38393a",
        "surface-container-high": "#282a2b",
        "error-container": "#93000a",
        "on-secondary-fixed-variant": "#474746",
        "on-primary-fixed-variant": "#354e00",
        "secondary": "#c8c6c5",
        "outline-variant": "#424a33",
        "secondary-fixed-dim": "#c8c6c5",
        "tertiary": "#ffffff",
        "tertiary-fixed-dim": "#c9c6c5",
        "secondary-fixed": "#e5e2e1",
        "primary-fixed-dim": "#9bd900",
        "outline": "#8c9479",
        "surface-variant": "#333535",
        "primary-fixed": "#b1f800",
        "background": "#121414",
        "primary": "#ffffff",
        "on-primary": "#243600",
        "on-surface": "#e2e2e2",
        "primary-container": "#b1f800",
        "on-secondary-fixed": "#1c1b1b",
        "on-tertiary-fixed": "#1c1b1b",
        "surface-dim": "#121414",
        "surface-container-low": "#1a1c1c",
        "on-secondary-container": "#b7b5b4",
        "on-error-container": "#ffdad6",
        "tertiary-container": "#e5e2e1",
        "on-surface-variant": "#c2caad",
        "on-primary-fixed": "#131f00",
        "surface-container": "#1e2020",
        "surface-tint": "#9bd900",
        "on-primary-container": "#4d6e00",
        "surface-container-lowest": "#0c0f0f",
        "on-tertiary": "#313030",
        "tertiary-fixed": "#e5e2e1",
        "inverse-on-surface": "#2f3131",
        "error": "#ffb4ab",
        "on-background": "#e2e2e2",
        "on-secondary": "#313030",
        "on-tertiary-fixed-variant": "#474646"
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem"
      },
      spacing: {
        "margin-mobile": "20px",
        "unit": "8px",
        "section-gap": "120px",
        "margin-desktop": "64px",
        "container-max": "1380px",
        "gutter": "24px"
      },
      fontFamily: {
        "headline-lg": ["Sora", "system-ui", "sans-serif"],
        "caption": ["JetBrains Mono", "monospace"],
        "body-md": ["JetBrains Mono", "monospace"],
        "headline-lg-mobile": ["Sora", "system-ui", "sans-serif"],
        "label-mono": ["JetBrains Mono", "monospace"],
        "body-lg": ["JetBrains Mono", "monospace"],
        "headline-xl": ["Sora", "system-ui", "sans-serif"]
      },
      fontSize: {
        "headline-lg": ["40px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" }],
        "caption": ["12px", { lineHeight: "1.4", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg-mobile": ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        "label-mono": ["14px", { lineHeight: "1.0", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-xl": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "800" }]
      },
      boxShadow: {
        neon: "0 0 20px rgba(182,255,0,0.2)"
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ]
};
