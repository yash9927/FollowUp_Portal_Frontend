/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       fontSize: {
        'portal-tiny': ['10px', { lineHeight: '14px', letterSpacing: '0.05em' }], // Smallest labels/badges
        'portal-label': ['11px', { lineHeight: '16px', letterSpacing: '0.1em', fontWeight: '700' }], // ALL CAPS headers/labels
        'portal-body': ['13px', { lineHeight: '20px' }], // Standard table/form data
        'portal-header': ['14px', { lineHeight: '20px', fontWeight: '700' }], // Main section headers
        'portal-title': ['18px', { lineHeight: '28px', fontWeight: '700' }], // Page titles
      },
      colors: {
        // PRIMARY: Blue Chip - Banking, finance, enterprise
        primary: {
          50: '#f0f4fe',
          100: '#dee9fc',
          200: '#b5d1fa',
          300: '#82b1f5',
          400: '#4688ed',
          500: '#1e5fd9', // Main - Trust blue
          600: '#1648b3', // Buttons
          700: '#133a91', // Hover
          800: '#123177', // Dark
          900: '#132b5f', // Deep navy
        },
        // SECONDARY: Light Gray
        secondary: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
    },
  },
  plugins: [],
}