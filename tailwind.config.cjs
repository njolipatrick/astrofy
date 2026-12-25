/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        ink: '#edf0f5',
        line: '#3a4552',
        edge: '#66758a',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('daisyui')],
  daisyui: {
    themes: [
      {
        patrick: {
          'color-scheme': 'dark',
          primary: '#8b93ff',
          'primary-content': '#12161b',
          neutral: '#252d37',
          'neutral-content': '#edf0f5',
          'base-100': '#1d232a',
          'base-200': '#191e24',
          'base-300': '#252d37',
          'base-content': '#b4bbc9',
        },
      },
    ],
    logs: false,
  },
};
