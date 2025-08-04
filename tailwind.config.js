module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Saffron Gold
        primary: {
          50: "#FDF8F0",
          100: "#FAEBD7",
          200: "#F5D5A8",
          300: "#E8C088",
          400: "#D4A574", // saffron-400 - Primary
          500: "#C19660",
          600: "#A67D4C",
          700: "#8B6538",
          800: "#704D24",
          900: "#553610",
          DEFAULT: "#D4A574", // saffron-400
        },
        
        // Secondary Colors - Sophisticated Charcoal
        secondary: {
          50: "#F8F8F8",
          100: "#F0F0F0",
          200: "#E0E0E0",
          300: "#C0C0C0",
          400: "#A0A0A0",
          500: "#808080",
          600: "#606060",
          700: "#404040",
          800: "#2C2C2C", // gray-800 - Secondary
          900: "#1A1A1A",
          DEFAULT: "#2C2C2C", // gray-800
        },

        // Accent Colors - Deep Turmeric
        accent: {
          50: "#FFFBF0",
          100: "#FFF4D6",
          200: "#FFE8AD",
          300: "#FFDC84",
          400: "#FFD05B",
          500: "#E6C332",
          600: "#CDB009",
          700: "#B8860B", // yellow-700 - Accent
          800: "#9A6F09",
          900: "#7C5807",
          DEFAULT: "#B8860B", // yellow-700
        },

        // Background Colors
        background: "#FEFCF7", // cream-50 - Warm cream canvas
        surface: "#F5F2ED", // cream-100 - Subtle depth

        // Text Colors
        text: {
          primary: "#1A1A1A", // gray-900 - Maximum readability
          secondary: "#666666", // gray-500 - Clear hierarchy
        },

        // Status Colors
        success: {
          50: "#F0F8E8",
          100: "#E1F1D1",
          200: "#C3E3A3",
          300: "#A5D575",
          400: "#87C747",
          500: "#69B919",
          600: "#4B8B13",
          700: "#3A6D16",
          800: "#2D5016", // green-800 - Success
          900: "#1F3310",
          DEFAULT: "#2D5016", // green-800
        },

        warning: "#B8860B", // yellow-700 - Same as accent

        error: {
          50: "#FDF2F4",
          100: "#FCE4E9",
          200: "#F9C9D3",
          300: "#F6AEBD",
          400: "#F393A7",
          500: "#E85A75",
          600: "#C73E57",
          700: "#A63246",
          800: "#8B2635", // red-800 - Error
          900: "#701A2A",
          DEFAULT: "#8B2635", // red-800
        },
      },

      fontFamily: {
        'playfair': ['Playfair Display', 'serif'], // Headlines and accents
        'inter': ['Inter', 'sans-serif'], // Body text and CTAs
        'sans': ['Inter', 'sans-serif'], // Default sans
        'serif': ['Playfair Display', 'serif'], // Default serif
      },

      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading': ['2rem', { lineHeight: '1.3' }],
        'subheading': ['1.5rem', { lineHeight: '1.4' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'small': ['0.875rem', { lineHeight: '1.5' }],
      },

      boxShadow: {
        'card': '0 4px 12px rgba(44, 44, 44, 0.1)',
        'button': '0 2px 8px rgba(44, 44, 44, 0.08)',
        'hover': '0 6px 16px rgba(44, 44, 44, 0.12)',
        'soft': '0 2px 4px rgba(44, 44, 44, 0.05)',
      },

      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'parallax': 'parallax 1s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        parallax: {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(-20px)' },
        },
      },

      transitionDuration: {
        '300': '300ms',
      },

      transitionTimingFunction: {
        'smooth': 'ease-out',
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },

      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}