export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(99, 102, 241, 0.18)',
        soft: '0 20px 80px rgba(15, 23, 42, 0.35)',
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at top, rgba(129, 140, 248, 0.2), transparent 35%)',
        'hero-linear': 'linear-gradient(135deg, rgba(99, 102, 241, 0.18), rgba(14, 165, 233, 0.12))',
      },
      colors: {
        midnight: '#060812',
        'glass-slate': 'rgba(15, 23, 42, 0.65)',
        'glass-ink': 'rgba(8, 11, 22, 0.75)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-9px)' },
        },
      },
    },
  },
  plugins: [],
};
