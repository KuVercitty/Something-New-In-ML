import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#05070d',
        foreground: '#e7ecff',
        primary: '#5ef5ff',
        accent: '#7c5cff',
        muted: '#0f172a',
        glass: 'rgba(255,255,255,0.08)'
      },
      boxShadow: {
        glow: '0 0 20px rgba(94,245,255,0.4)'
      },
      backdropBlur: {
        glass: '20px'
      }
    }
  },
  plugins: []
};

export default config;
