export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 50px rgba(15, 23, 42, 0.18)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(16, 185, 129, 0.18), transparent 40%), radial-gradient(circle at right, rgba(96, 165, 250, 0.12), transparent 35%), linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
      }
    }
  },
  plugins: []
};
