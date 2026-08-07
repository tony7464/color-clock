# Color Clock

A dynamic digital clock built with React. It shows the current date and time,
updates every second, and has a glowing cyberpunk style.

## Built With

- [React](https://react.dev/) - UI library
- [Vite](https://vite.dev/) - Project setup and dev server
- [date-fns](https://date-fns.org/) - Date and time formatting

## How to Run

1. Install the dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the link shown in your terminal (usually http://localhost:5173) in your browser.

## How It Works

- `src/App.jsx` holds the clock logic. It stores the current time in state and
  uses `setInterval` to update it every second.
- The `format` function from `date-fns` turns the date into readable text.
- `src/App.css` and `src/index.css` add the neon glow styling.
