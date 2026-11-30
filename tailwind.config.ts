import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Red / white / blue identity for IPTV Trends USA (star mark).
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#fef2f2',
        brand: { DEFAULT: '#dc2626', light: '#ef4444', dark: '#b91c1c' },
        navy: { DEFAULT: '#0b2545', deep: '#081a33', light: '#12275a' },
        usared: { DEFAULT: '#b91c1c', light: '#dc2626' },
      },
      fontFamily: {
        display: ['Barlow Condensed', 'Arial Narrow', 'sans-serif'],
        body: ['Barlow', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
