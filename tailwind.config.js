/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        darkBg: 'rgb(var(--color-bg) / <alpha-value>)',
        bgBase: 'rgb(var(--color-bg) / <alpha-value>)',
        card: 'rgb(var(--color-card) / <alpha-value>)',
        inset: 'rgb(var(--color-inset) / <alpha-value>)',
        cardBorder: 'rgb(var(--color-border) / <alpha-value>)',
        line: 'rgb(var(--color-border) / <alpha-value>)',
        ember: 'rgb(var(--color-ember) / <alpha-value>)',
        emberSoft: 'rgb(var(--color-ember-soft) / <alpha-value>)',
        offWhite: 'rgb(var(--color-fg) / <alpha-value>)',
        fg: 'rgb(var(--color-fg) / <alpha-value>)',
        warmGrey: 'rgb(var(--color-muted) / <alpha-value>)',
        mutedGrey: 'rgb(var(--color-subtle) / <alpha-value>)',
        teal: 'rgb(var(--color-teal) / <alpha-value>)',
        purple: 'rgb(var(--color-purple) / <alpha-value>)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 6s ease infinite',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'marquee-left': 'marquee-left 40s linear infinite',
        'marquee-right': 'marquee-right 40s linear infinite',
        'bounce-subtle': 'bounce-subtle 2s ease-in-out infinite',
        'blink': 'blink-cursor 1s step-end infinite',
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
}
