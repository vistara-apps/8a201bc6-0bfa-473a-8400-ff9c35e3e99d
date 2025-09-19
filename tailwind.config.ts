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
        background: 'hsl(240 10% 95%)',
        accent: 'hsl(30 90% 60%)',
        primary: 'hsl(240 80% 60%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(240 10% 20%)',
        'text-secondary': 'hsl(240 10% 40%)',
        'dark-bg': 'hsl(240 20% 15%)',
        'dark-surface': 'hsl(240 15% 20%)',
        'dark-accent': 'hsl(30 90% 60%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        'xxl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(240, 10%, 30%, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
      },
    },
  },
  plugins: [],
}
export default config
