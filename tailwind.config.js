/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Colores principales según tu paleta
        primary: {
          50: '#F7FAFC',  // Fondo de aplicación
          100: '#E2E8F0', // Bordes y divisores
          200: '#CBD5E0',
          300: '#A0AEC0',
          400: '#718096', // Texto secundario
          500: '#4A7BAB', // Azul secundario
          600: '#1E3A5F', // Azul primario
          700: '#0F2A4A', // Primario oscuro (hover)
          800: '#2D3748', // Texto principal
          900: '#1A202C',
        },
        accent: {
          50: '#FEFCE8',
          100: '#FEF9C3',
          200: '#FEF08A',
          300: '#FDE047',
          400: '#FACC15',
          500: '#D4AF37', // Dorado principal
          600: '#B8941F', // Dorado oscuro
          700: '#A16207',
          800: '#854D0E',
          900: '#713F12',
        },
        functional: {
          success: '#38A169',
          error: '#E53E3E',
          warning: '#DD6B20',
          info: '#6B9BC9', // Secundario claro
        }
      },
      backgroundColor: {
        'app': '#F7FAFC', // Fondo de aplicación
      }
    },
  },
  plugins: [],
}