/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0B0D',
        surface: '#131418',
        surface2: '#1A1C21',
        border: '#24272D',
        ink: '#F2F1ED',
        muted: '#8B8F98',
        faint: '#5A5D64',
        accent: '#5B7CFA',
        accent2: '#37E29A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1180px',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        flowDown: {
          '0%': { top: '-6px', opacity: '0' },
          '15%': { opacity: '1' },
          '85%': { opacity: '1' },
          '100%': { top: '100%', opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        marquee: 'marquee 28s linear infinite',
        'flow-down': 'flowDown 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
