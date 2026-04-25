export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                ink: 'rgb(var(--ink) / <alpha-value>)',
                surface: 'rgb(var(--surface) / <alpha-value>)',
                'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
                'surface-3': 'rgb(var(--surface-3) / <alpha-value>)',
                'surface-4': 'rgb(var(--surface-4) / <alpha-value>)',
                primary: 'rgb(var(--primary) / <alpha-value>)',
                'primary-fill': 'rgb(var(--primary-fill) / <alpha-value>)',
                'primary-mid': 'rgb(var(--primary-mid) / <alpha-value>)',
                secondary: 'rgb(var(--secondary) / <alpha-value>)',
                'secondary-fill': 'rgb(var(--secondary-fill) / <alpha-value>)',
                accent: 'rgb(var(--accent) / <alpha-value>)',
                danger: 'rgb(var(--danger) / <alpha-value>)',
                'map-bg': 'rgb(var(--map-bg) / <alpha-value>)',
            },
            fontFamily: {
                display: ['"Space Grotesk"', 'sans-serif'],
                body: ['Lexend', 'sans-serif'],
            },
            boxShadow: {
                block: '3px 3px 0 0 rgb(var(--ink))',
                'block-lg': '6px 6px 0 0 rgb(var(--ink))',
            },
            animation: {
                'pulse-ring': 'pulseRing 1.6s ease-out infinite',
                'halo-glow': 'haloGlow 2.4s ease-in-out infinite',
                bob: 'bob 1.8s ease-in-out infinite',
            },
            keyframes: {
                pulseRing: { '0%': { transform: 'scale(1)', opacity: '0.9' }, '100%': { transform: 'scale(2.6)', opacity: '0' } },
                haloGlow: { '0%, 100%': { filter: 'brightness(1)' }, '50%': { filter: 'brightness(1.18) saturate(1.25)' } },
                bob: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-4px)' } },
            },
        },
    },
    plugins: [],
};
