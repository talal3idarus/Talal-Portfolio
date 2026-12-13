/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0C0C0B',
        line: { DEFAULT: '#262624', strong: '#45443F', link: '#6B6A64' },
        tile: { DEFAULT: '#141413', hover: '#181816', line: '#1F1E1C' },
        ink: '#EDEAE3',
        muted: '#A8A59E',
        faint: '#8A877F',
        accent: { DEFAULT: '#E0624E', hover: '#E8735F' },
        teal: '#5BBFB2',
        win: '#E2B45C',
      },
      fontFamily: {
        sans: ['"Inter Tight"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      fontSize: {
        bento: ['clamp(2.5rem, min(4.1vw, 7vh), 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.04em' }],
        talk: ['clamp(2.5rem, min(3.8vw, 7vh), 5rem)', { lineHeight: '1', letterSpacing: '-0.03em' }],
        h2: ['clamp(2.25rem, 5.5vw, 4rem)', { lineHeight: '1', letterSpacing: '-0.03em' }],
        mail: ['clamp(1.5rem, 5.4vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        band: ['clamp(3.5rem, 11vw, 10rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
      },
    },
  },
  plugins: [],
};
