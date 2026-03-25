import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8f4',
          100: '#f8eadf',
          200: '#f1d2bf',
          300: '#e7b493',
          400: '#db926c',
          500: '#c9734d',
          600: '#a55737',
          700: '#7b402c',
          800: '#542d22',
          900: '#321c17',
        },
        mint: '#e7f4ef',
        cream: '#fffaf6',
        peach: '#fff1e8',
        sand: '#f6efe8',
        ink: '#2d2320',
        sage: '#5d7a6d',
      },
      boxShadow: {
        soft: '0 20px 45px rgba(80, 53, 42, 0.12)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-paws': 'radial-gradient(circle at top left, rgba(201, 115, 77, 0.16), transparent 34%), radial-gradient(circle at bottom right, rgba(231, 244, 239, 0.95), transparent 30%)',
      },
    },
  },
  plugins: [],
};

export default config;
