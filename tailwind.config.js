/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#09825E',
          light: '#E8F5EF',
          dark: '#065A42',
        },
        ink: {
          900: '#111827',
          700: '#1F2937',
          500: '#6B7280',
          400: '#9CA3AF',
        },
        border: '#E5E7EB',
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F8F9FA',
          hover: '#F9FAFB',
        },
        status: {
          healthy: '#059669',
          warning: '#D97706',
          critical: '#DC2626',
          dark: '#1F2937',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0.05em' }],
      },
      letterSpacing: {
        tighter2: '-0.02em',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08)',
      },
      borderRadius: {
        card: '12px',
      },
      transitionDuration: {
        DEFAULT: '150ms',
      },
    },
  },
  plugins: [],
};
