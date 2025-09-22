const fs = require('fs');

const tailwindConfig = `
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
`;

const postcssConfig = `
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`;

fs.writeFileSync('tailwind.config.js', tailwindConfig.trim());
fs.writeFileSync('postcss.config.js', postcssConfig.trim());

console.log('✅ TailwindCSS and PostCSS config files created!');
