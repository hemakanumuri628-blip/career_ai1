/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand — deep navy + sky/teal accent system
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcdfff',
          300: '#8ecbff',
          400: '#59abff',
          500: '#3389fc',
          600: '#1c6af0',
          700: '#1553df',
          800: '#1843b4',
          900: '#1a3c8e',
          950: '#14265a',
        },
        accent: {
          50: '#effefb',
          100: '#c8fef5',
          200: '#92faec',
          300: '#52f0dd',
          400: '#20d8c6',
          500: '#0bb8a8',
          600: '#079588',
          700: '#0a7770',
          800: '#0e5d59',
          900: '#114d4a',
          950: '#042f2d',
        },
        success: {
          50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7',
          400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857',
          800: '#065f46', 900: '#064e3b', 950: '#022c22',
        },
        warning: {
          50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d',
          400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309',
          800: '#92400e', 900: '#78350f', 950: '#451a03',
        },
        error: {
          50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5',
          400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c',
          800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a',
        },
        ink: {
          50: '#f6f7f9', 100: '#eceef2', 200: '#d4d8e0', 300: '#aeb6c4',
          400: '#828ea3', 500: '#636f86', 600: '#4e586f', 700: '#40485a',
          800: '#373d4d', 900: '#0b1220', 950: '#060b16',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #1c6af0 0%, #0bb8a8 100%)',
        'gradient-brand-soft': 'linear-gradient(135deg, rgba(28,106,240,0.12) 0%, rgba(11,184,168,0.12) 100%)',
        'gradient-dark': 'linear-gradient(160deg, #0b1220 0%, #14265a 100%)',
        'mesh-1': 'radial-gradient(at 20% 20%, rgba(28,106,240,0.25) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(11,184,168,0.22) 0px, transparent 50%), radial-gradient(at 75% 75%, rgba(28,106,240,0.18) 0px, transparent 50%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(11, 18, 32, 0.12)',
        'glass-lg': '0 20px 60px rgba(11, 18, 32, 0.18)',
        glow: '0 0 40px rgba(28, 106, 240, 0.35)',
        'glow-accent': '0 0 40px rgba(11, 184, 168, 0.35)',
        'soft': '0 2px 8px rgba(11, 18, 32, 0.06)',
        'soft-lg': '0 12px 32px rgba(11, 18, 32, 0.12)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in-down': 'fadeInDown 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-in-right': 'slideInRight 0.4s ease-out forwards',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 4s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'gradient-pan': 'gradientPan 8s ease infinite',
        'blink': 'blink 1.2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.85' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        gradientPan: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
      },
    },
  },
  plugins: [],
};
