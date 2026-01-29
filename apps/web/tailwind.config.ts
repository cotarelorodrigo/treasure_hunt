import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        gold: {
          DEFAULT: '#F4D03F',
          dark: '#C9A20E',
          light: '#FCE788',
        },
        ocean: {
          DEFAULT: '#1A3C5A',
          medium: '#234E73',
          light: '#2E6B8A',
          dark: '#0F2940',
        },
        parchment: {
          DEFAULT: '#C9A66B',
          dark: '#A07D4A',
          light: '#F5E6C8',
        },
        shadow: {
          dark: '#0E1E2E',
        },
        midnight: '#0A1420',
        // Secondary colors
        pirate: {
          red: '#C0392B',
          green: '#1E8449',
          black: '#1C1C1C',
          cream: '#F5E6C8',
        },
        // Accent colors
        accent: {
          cyan: '#5DADE2',
          purple: '#8E44AD',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        silk: ['Silkscreen', 'cursive'],
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
        'pixel-sm': '2px 2px 0px 0px rgba(0, 0, 0, 1)',
        'pixel-gold': '4px 4px 0px 0px #C9A20E',
        'pixel-inset': 'inset 2px 2px 0px 0px rgba(0, 0, 0, 0.3)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'coin-spin': 'coinSpin 1s linear infinite',
        'wave': 'wave 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(244, 208, 63, 0.7)' },
          '50%': { boxShadow: '0 0 20px 10px rgba(244, 208, 63, 0.3)' },
        },
        coinSpin: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(10px)' },
        },
      },
      backgroundImage: {
        'parchment-texture': "url('/textures/parchment.png')",
        'ocean-pattern': "url('/textures/ocean.png')",
      },
    },
  },
  plugins: [],
}

export default config
