import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF7F1',
        'paper-dim': '#F1EBDD',
        ink: '#1B1A17',
        'ink-soft': '#5C574C',
        'ink-faint': '#8B8474',
        amber: {
          DEFAULT: '#D98E2B',
          dark: '#B8721C',
        },
        pine: {
          DEFAULT: '#1F3A3D',
          light: '#2C5256',
        },
        line: '#E4DCC9',
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        prose: '42rem',
        site: '72rem',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        rise: 'rise 0.6s ease-out both',
      },
    },
  },
  plugins: [],
};
export default config;
