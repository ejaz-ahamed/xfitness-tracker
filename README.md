# Health And Fitness Tracker

A React app for logging daily calorie intake, calories burned and a short note about meals and exercise, with charts that show weekly trends and overall totals.

**Live demo:** https://xfitness-tracker-two.vercel.app/

## Features

- **Add, edit and delete** daily records (date, calories intake, calories burned, short description). Adding and editing share one modal form whose title changes with the mode.
- **Recent Health Statistics**: every record, newest date first, with edit and delete buttons.
- **Weekly Health Trends**: a bar chart of intake vs. burned for records dated in the last 7 calendar days. It is hidden until there is data in that window.
- **Overall Data**: a pie chart of total intake vs. total burned, shown from the first render.
- **Persistence**: records are saved in `localStorage` under the key `healthAndFitness`.
- **Responsive** layout for desktop, tablet and mobile.

## Tech stack

React 18, Vite, [Recharts](https://recharts.org/), [react-modal](https://github.com/reactjs/react-modal), [notistack](https://notistack.com/) and [react-icons](https://react-icons.github.io/react-icons/).

## Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`; the output goes to `dist/`.

## Project structure

```
src/
  App.jsx                  state, localStorage sync, add/edit/delete logic
  components/
    Header.jsx
    HealthForm.jsx         add/edit modal form
    WeeklyTrends.jsx       bar chart (last 7 calendar days)
    RecentStats.jsx        record list with edit/delete
    OverallData.jsx        pie chart
  utils/dates.js           calendar-day helpers
```
