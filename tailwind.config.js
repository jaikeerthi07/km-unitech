/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'primary-yellow': '#FFD700',
                'deep-green': '#0A3D2E',
                'accent-green': '#2E7D32',
                'hover-green': '#1B5E20',
            },
            fontFamily: {
                heading: ['Poppins', 'sans-serif'],
                main: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                'glow': '0 0 15px rgba(46, 125, 50, 0.3)',
            }
        },
    },
    plugins: [],
}
