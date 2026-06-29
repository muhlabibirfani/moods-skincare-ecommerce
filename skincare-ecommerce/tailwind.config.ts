import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3A3F35',
        background: '#FFF8F0',
        accent: '#D8A7B1',
        neutral: {
          50: '#F9F5F0',
          100: '#F3F0EB',
          200: '#E5E0D8',
          300: '#D9D3CB',
          400: '#CCC5BC',
          500: '#B8B0A4',
          600: '#9C9088',
          700: '#7A7268',
          800: '#5A5248',
          900: '#3A3F35',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '12px',
        sm: '8px',
        lg: '16px',
      },
      spacing: {
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
      },
    },
  },
  plugins: [],
}
export default config
