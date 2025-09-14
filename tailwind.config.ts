import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 100% 50%)',
        accent: 'hsl(170 100% 45%)',
        background: 'hsl(220 14% 98%)',
        surface: 'hsl(220 14% 100%)',
        'text-primary': 'hsl(220 13% 25%)',
        'text-secondary': 'hsl(220 13% 45%)',
        border: 'hsl(220 13% 90%)',
        muted: 'hsl(220 13% 70%)',
        // Dark theme colors for the network visualization
        'dark-bg': 'hsl(220 30% 8%)',
        'dark-surface': 'hsl(220 25% 12%)',
        'dark-border': 'hsl(220 20% 20%)',
        'network-blue': 'hsl(200 100% 60%)',
        'network-glow': 'hsl(200 100% 80%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(220, 13%, 10%, 0.1)',
        'modal': '0 12px 32px hsla(220, 13%, 10%, 0.2)',
        'glow': '0 0 20px hsla(200, 100%, 60%, 0.3)',
        'glow-strong': '0 0 40px hsla(200, 100%, 60%, 0.5)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px hsla(200, 100%, 60%, 0.3)' },
          '50%': { boxShadow: '0 0 40px hsla(200, 100%, 60%, 0.6)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
