/** @type {import('tailwindcss').Config} */
// Mapeia marca/tokens.css (cópia em src/styles/tokens.css). Fonte: marca/design-system/02-codigo-tailwind.md
export default {
  content: ['./index.html', './en/index.html', './src/**/*.{js,jsx}'],
  // hover só onde existe mouse: no celular o toque não deixa o hover preso
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        sd: {
          marfim: 'var(--sd-marfim)',
          pedra: 'var(--sd-pedra)',
          branco: 'var(--sd-branco)',
          tinta: 'var(--sd-tinta)',
          cinza: 'var(--sd-cinza)',
          linha: 'var(--sd-linha)',
          noite: 'var(--sd-noite)',
          'noite-2': 'var(--sd-noite-2)',
          esmeralda: 'var(--sd-esmeralda)',
          aceso: 'var(--sd-aceso)', // só sobre a noite
          claro: 'var(--sd-claro)',
          'apoio-noite': 'var(--sd-apoio-noite)',
          foco: 'var(--sd-foco)',
          trilho: 'var(--sd-trilho)',
          'trilho-aceso': 'var(--sd-trilho-aceso)',
          'borda-campo': 'var(--sd-borda-campo)',
          erro: 'var(--sd-erro)',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'sd-h1': ['clamp(44px, 5.6vw, 84px)', { lineHeight: '.94', letterSpacing: '-.045em', fontWeight: '800' }],
        'sd-h2': ['clamp(34px, 4.2vw, 62px)', { lineHeight: '1', letterSpacing: '-.045em', fontWeight: '800' }],
        'sd-h3': ['26px', { lineHeight: '1.1', letterSpacing: '-.035em', fontWeight: '700' }],
        'sd-h4': ['20px', { lineHeight: '1.2', letterSpacing: '-.035em', fontWeight: '700' }],
      },
      borderRadius: { 'sd-sm': 'var(--sd-r-sm)', 'sd-md': 'var(--sd-r-md)', 'sd-lg': 'var(--sd-r-lg)' },
      boxShadow: { sd: 'var(--sd-shadow)', 'sd-glow': 'var(--sd-glow)' },
      transitionTimingFunction: { sd: 'var(--sd-ease)', DEFAULT: 'var(--sd-ease)' },
      transitionDuration: { 'sd-fast': '160ms', 'sd-base': '280ms', 'sd-slow': '420ms', 'sd-foto': 'var(--sd-dur-foto)', DEFAULT: '160ms' },
      keyframes: {
        'sd-l8': {
          '0%': { opacity: '1' }, '16.6%': { opacity: '0' }, '33.3%': { opacity: '1' },
          '41.6%': { opacity: '0' }, '66.6%, 100%': { opacity: '1' },
        },
        'sd-surgir': { from: { opacity: '0', transform: 'translateY(-6px)' }, to: { opacity: '1', transform: 'none' } },
        'sd-piscar': { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0' } },
      },
      animation: { 'sd-acender': 'sd-l8 400ms step-end both', 'sd-surgir': 'sd-surgir 280ms var(--sd-ease) both', 'sd-piscar': 'sd-piscar 1s step-end infinite' },
    },
  },
  plugins: [],
};
