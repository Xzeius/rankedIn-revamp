/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // ── Art Deco Color Palette ─────────────────────────────────────────────
      colors: {
        // Core palette
        obsidian:   '#0A0A0A',
        charcoal:   '#141414',
        champagne:  '#F2F0E4',
        gold: {
          DEFAULT: '#D4AF37',
          light:   '#F2E8C4',
          dim:     '#A08828',
          glow:    'rgba(212,175,55,0.15)',
        },
        midnight:   '#1E3D59',
        pewter:     '#888888',

        // Keep brand tokens for recruiter components (backwards compat)
        brand: {
          50:  '#eef2ff',
          100: '#e0e7ff',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#1e1b4b',
        },
        surface: {
          800: '#1e2028',
          900: '#13151a',
          950: '#0d0f14',
        },
      },

      // ── Typography ────────────────────────────────────────────────────────
      fontFamily: {
        display: ['Marcellus', 'Georgia', 'serif'],
        sans:    ['Josefin Sans', 'system-ui', 'sans-serif'],
      },

      // ── Letter Spacing ────────────────────────────────────────────────────
      letterSpacing: {
        deco:    '0.2em',
        widest:  '0.15em',
        title:   '0.1em',
      },

      // ── Shadows & Glows ───────────────────────────────────────────────────
      boxShadow: {
        gold:       '0 0 20px rgba(212,175,55,0.25)',
        'gold-lg':  '0 0 40px rgba(212,175,55,0.35)',
        'gold-sm':  '0 0 8px rgba(212,175,55,0.2)',
        'gold-bar': '0 4px 10px rgba(212,175,55,0.2)',
        card:       '0 8px 40px rgba(0,0,0,0.6)',
      },

      // ── Animations ────────────────────────────────────────────────────────
      animation: {
        'pulse-slow':    'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-in':       'fadeIn 0.6s ease-out forwards',
        'slide-up':      'slideUp 0.6s ease-out forwards',
        'glow-pulse':    'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(212,175,55,0.2)' },
          '50%':      { boxShadow: '0 0 30px rgba(212,175,55,0.4)' },
        },
      },
    },
  },
  plugins: [],
};
