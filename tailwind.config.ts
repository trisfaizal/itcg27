import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        itcg: {
          navy: "#0D2B6B",
          "navy-dark": "#071A42",
          "navy-light": "#153C8D",
          blue: "#0066E0",
          "blue-hover": "#0052B8",
          "blue-light": "#EBF3FD",
          red: "#E3062E",
          "red-hover": "#C00426",
          "red-subtle": "rgba(227, 6, 46, 0.08)",
          gray: "#E6E9F2",
          "gray-light": "#F5F7FA",
          "gray-dark": "#75829C",
          white: "#FFFFFF",
        },
        semantic: {
          warning: "#FACC15",
        },
      },
      fontFamily: {
        heading: ["Montserrat", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        body: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      spacing: {
        '22': '5.5rem',
      },
      backgroundImage: {
        'slant-pattern': "repeating-linear-gradient(30deg, transparent, transparent 40px, rgba(13, 43, 107, 0.03) 40px, rgba(13, 43, 107, 0.03) 80px)",
        'slant-grid': "repeating-linear-gradient(30deg, rgba(0, 102, 224, 0.04) 0px, rgba(0, 102, 224, 0.04) 1px, transparent 1px, transparent 48px)",
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      // Design tokens: type scale, containers, motion
      fontSize: {
        'display-xl': ['clamp(2.75rem, 7.5vw, 6.25rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(1.75rem, 3.4vw, 2.75rem)', { lineHeight: '1.08', letterSpacing: '-0.025em' }],
      },
      maxWidth: {
        page: '80rem',
        prose: '42rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,43,107,0.06), 0 12px 32px -16px rgba(13,43,107,0.18)',
        'card-hover': '0 2px 4px rgba(13,43,107,0.08), 0 28px 48px -20px rgba(13,43,107,0.30)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1.04)' },
          '100%': { transform: 'scale(1.12)' },
        },
        'scroll-cue': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.4' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'slow-zoom': 'slow-zoom 24s ease-out infinite alternate',
        'scroll-cue': 'scroll-cue 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
