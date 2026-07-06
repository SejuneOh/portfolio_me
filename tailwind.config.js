/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#f7f4ec',
        paper2: '#efeadd',
        ink: {
          DEFAULT: '#1c1b18',
          soft: '#4a4740',
          faint: '#8a857a',
        },
        rule: '#d8d2c4',
        accent: {
          DEFAULT: '#0d6e63',
          deep: '#0a544c',
          wash: '#e3ede9',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      maxWidth: {
        content: '960px',
      },
    },
  },
  plugins: [],
}
