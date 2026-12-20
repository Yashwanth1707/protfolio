/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        canvas: '#09090B',
        surface: '#111114',
        accent: {
          DEFAULT: '#60A5FA',
          soft: '#3B82F6',
          muted: '#1E3A5F',
        },
      },
    },
  },
  plugins: [],
}
