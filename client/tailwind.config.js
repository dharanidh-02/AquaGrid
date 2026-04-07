/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    blue: '#1e40af',  // blue-800
                    teal: '#0d9488',  // teal-600
                    green: '#15803d', // green-700
                    dark: '#0f172a',  // slate-900
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'hero-pattern': "url('/water-pattern.svg')", // Placeholder
            }
        },
    },
    plugins: [],
}
