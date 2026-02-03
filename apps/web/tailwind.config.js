/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F5F5",
        surface: "#FFFFFF",
        elevated: "#F2F2F2",
        border: "#D1D5DB",
        divider: "#E5E7EB",
        primary: {
          DEFAULT: "#F97316",
          hover: "#EA580C",
          pressed: "#C2410C"
        },
        secondary: {
          DEFAULT: "#6B7280",
          hover: "#4B5563",
          pressed: "#374151"
        },
        positive: "#22C55E",
        tense: "#F59E0B",
        neutral: "#9CA3AF",
        disabled: "#E5E7EB",
        danger: "#EF4444",
        focus: "#F97316",
        speaker1: "#111827",
        speaker2: "#6B7280",
        text: {
          primary: "#111827",
          secondary: "#374151",
          muted: "#6B7280",
          placeholder: "#9CA3AF"
        }
      }
    }
  },
  plugins: []
};

module.exports = config;
