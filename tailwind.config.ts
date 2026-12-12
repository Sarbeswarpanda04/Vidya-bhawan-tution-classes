import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        yt: {
          red: '#FF0000',
          'red-hover': '#D90000',
          dark: '#0F0F0F',
          surface: '#181818',
          elevated: '#212121',
          border: '#272727',
          'light-bg': '#F9F9F9',
          'light-surface': '#FFFFFF',
          'light-elevated': '#F2F2F2',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'yt-card': '0 4px 20px -2px rgba(0, 0, 0, 0.08)',
        'yt-card-dark': '0 8px 24px -4px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
