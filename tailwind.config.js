/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#080808',
          raised: '#111111',
          surface: '#181818',
        },
        line: '#292929',
        accent: {
          DEFAULT: '#E32736',
          deep: '#9E0300',
        },
        paper: '#F2F0ED',
        muted: '#898989',
        mist: '#B6B3AE',
      },
      fontFamily: {
        sans: ['Manrope', 'DM Sans', 'Vazirmatn', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Vazirmatn', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        fa: ['Vazirmatn', 'Manrope', 'ui-sans-serif', 'sans-serif'],
        body: ['"DM Sans"', 'Manrope', 'Vazirmatn', 'ui-sans-serif', 'sans-serif'],
      },
      fontSize: {
        micro: ['0.6875rem', { lineHeight: '1', letterSpacing: '0.16em' }],
      },
      letterSpacing: {
        widest: '0.22em',
      },
      maxWidth: {
        shell: '1520px',
      },
      transitionTimingFunction: {
        cinemax: 'cubic-bezier(0.22, 1, 0.36, 1)',
        swifter: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        marqueeRtl: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(50%,0,0)' },
        },
        sweep: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)', opacity: '0' },
          '35%': { opacity: '0.55' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)', opacity: '0' },
        },
        pulseLine: {
          '0%, 100%': { transform: 'scaleY(0.35)', opacity: '0.4' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'marquee-rtl': 'marqueeRtl 38s linear infinite',
        sweep: 'sweep 4.5s ease-in-out infinite',
        'pulse-line': 'pulseLine 2.6s ease-in-out infinite',
        'float-y': 'floatY 7s ease-in-out infinite',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'spin-slow': 'spinSlow 34s linear infinite',
      },
    },
  },
  plugins: [],
}
