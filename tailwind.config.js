/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#04080F',
          900: '#0A0F1E',
          800: '#0D1B3E',
          700: '#102347',
          600: '#1A3A6B',
          500: '#1E4D8C',
        },
        blue: {
          accent: '#2563EB',
          bright: '#3B82F6',
          mid: '#60A5FA',
          light: '#93C5FD',
          ice: '#BAE6FD',
          frost: '#E0F2FE',
        },
        process: {
          p1: '#3B82F6',
          p2: '#8B5CF6',
          p3: '#06B6D4',
          p4: '#10B981',
          p5: '#F59E0B',
          p6: '#EF4444',
          p7: '#EC4899',
          p8: '#14B8A6',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'grid-navy': `linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px)`,
        'glow-blue': 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.18) 0%, transparent 65%)',
        'glow-blue-sm': 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 50%)',
      },
      backgroundSize: {
        'grid': '40px 40px',
      },
      boxShadow: {
        'blue-glow': '0 0 20px rgba(37,99,235,0.3)',
        'blue-glow-lg': '0 0 40px rgba(37,99,235,0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(37,99,235,0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.4s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        slideIn: { from: { transform: 'translateX(-10px)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
        fadeIn: { from: { opacity: 0, transform: 'translateY(6px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        glowPulse: { '0%,100%': { boxShadow: '0 0 10px rgba(37,99,235,0.3)' }, '50%': { boxShadow: '0 0 25px rgba(37,99,235,0.7)' } },
      },
    },
  },
  plugins: [],
}
