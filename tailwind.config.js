/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'coquimbo-navy': '#003366',
                'coquimbo-gold': '#C49A00',
                'coquimbo-blue': '#0055A4',
                'coquimbo-light': '#F0F4F8',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
