module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  plugins: [require('daisyui')],
  daisyui: { prefix: 'daisy-', themes: ['light'], logs: false },
};
