// Tailwind CSS v4 + Vite plugin configuration (ESM export)
// Include index.html and all JS/TS/JSX/TSX files in src so unused styles can be purged.
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
