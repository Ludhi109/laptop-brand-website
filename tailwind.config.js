/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#030303",
          dark: "#0b0c10",
          card: "rgba(10, 11, 16, 0.65)",
          blue: "#00f2fe",
          purple: "#7928ca",
          silver: "#c0c0c0",
          accent: "#4facfe"
        }
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        'glow-blue': '0 0 15px rgba(0, 242, 254, 0.45)',
        'glow-purple': '0 0 15px rgba(121, 40, 202, 0.45)',
        'glow-card': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'neon-border': 'inset 0 0 8px rgba(0, 242, 254, 0.3)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'luxury-bg': 'radial-gradient(circle at 50% 50%, #0f1016 0%, #030303 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
