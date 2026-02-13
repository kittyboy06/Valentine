/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'valentine-pink': '#ffb7b2',
                'valentine-red': '#ff6961',
                'valentine-white': '#fff0f0',
            },
            fontFamily: {
                'indie': ['"Indie Flower"', 'cursive'],
                'pacifico': ['"Pacifico"', 'cursive'],
            },
        },
    },
    plugins: [], 
}
