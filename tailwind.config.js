/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F8F4E8',
        ink: '#09090B',
        acid: '#D2E823',
        mutedCream: '#EFE9D9',
        lightGrey: '#D9D5CA',
        secondaryBlack: '#171717',
      },
      boxShadow: {
        'brutal-sm': '2px 2px 0px #09090B',
        'brutal': '4px 4px 0px #09090B',
        'brutal-lg': '8px 8px 0px #09090B',
        'brutal-acid': '4px 4px 0px #D2E823',
        'brutal-white': '4px 4px 0px #FFFFFF',
      },
      fontFamily: {
        display: ['"Commissioner"', 'sans-serif'],
        subheading: ['"Commissioner"', 'sans-serif'],
        sans: ['"Commissioner"', 'sans-serif'],
        body: ['"Commissioner"', 'sans-serif'],
        nav: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"Lucida Console"', 'Monaco', '"Courier New"', 'Courier', 'monospace'],
      },
      fontSize: {
        'base-lg': ['20px', { lineHeight: '1.5' }],
        'lg-plus': ['22px', { lineHeight: '1.5' }],
        'xl-plus': ['24px', { lineHeight: '1.4' }],
        '2xl-plus': ['28px', { lineHeight: '1.35' }],
        '3xl-plus': ['32px', { lineHeight: '1.3' }],
        '4xl-plus': ['40px', { lineHeight: '1.2' }],
        '5xl-plus': ['48px', { lineHeight: '1.15' }],
      }
    },
  },
  plugins: [],
}
