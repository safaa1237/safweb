/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                darkGreen: "#5c8d89",
                green: "#74b49b",
                lightGreen: "#a7d7c5",
                veryLightGreen: "#f4f9f4",
                darkGrey: "#828282",
                lightGrey: "#f2f2f2",
                coolPurple: "#673ab7",
            },
            fontWeight: {
                light: 600,
                heavy: 800,
            },
        },
    },
    plugins: [],
};
