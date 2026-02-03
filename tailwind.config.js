const plugin = require('tailwindcss/plugin');

module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('tw-animate-css'),
    plugin(function({ addVariant }) {
      addVariant('dark', ({ modifySelectors, separator }) => {
        modifySelectors(({ className }) => `.dark .${className}`);
      });
    }),
  ],
};
