/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#11131a',
        muted: '#656b78',
        line: '#e6e8ed',
        canvas: '#f7f8fa',
        violet: '#635bff',
        mint: '#b9f7dc',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(26, 32, 44, 0.08)',
        float: '0 28px 90px rgba(26, 32, 44, 0.14)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}
