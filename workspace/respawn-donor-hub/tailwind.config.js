module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        respawnBlue: '#1B6CA8', // Example blue from respawnfoundation.org
        respawnTeal: '#1BC6B4', // Example teal from respawnfoundation.org
        respawnDark: '#0A2239',
        respawnLight: '#E6F7F9',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
