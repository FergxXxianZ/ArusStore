/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                "primary": "#FF0000",
                "accent": "#ffffff",
                "background-light": "#f9fafa",
                "background-dark": "#0a0a0a",
                "surface-dark": "#141414",
                "border-dark": "#1f1f1f",
                "yt-red": "#FF0000",
                "brand-red": "#ff0000"
            },
            fontFamily: {
                "display": ["Space Grotesk", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
