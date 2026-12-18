# Student Dashboard

A responsive multi-page student dashboard built using React, React Router, and Context API.

## Features

- Three main routes: Overview, Projects, and Team.
- Shared application state using React Context API.
- Interactive project completion status.
- Dashboard statistics update automatically.
- Loading skeleton while the dashboard initializes.
- Custom 404 page for unknown routes.
- Responsive layout for desktop and mobile screens.
- GitHub Pages deployment using GitHub Actions.

## Technologies Used
- React
- Vite
- React Router
- Context API
- CSS
- GitHub Pages

## How to Run

The project can be viewed directly through its GitHub Pages live link.

For local development, install the dependencies and run:

```bash
npm install
npm run dev
```

## Project Structure

- `components/`: Reusable layout and loading components.
- `context/`: Shared dashboard state.
- `pages/`: Individual dashboard routes.
- `App.jsx`: Application routing.
- `index.css`: Application styling.

## Key Decisions

- Used HashRouter to ensure routing works correctly on GitHub Pages.
- Used Context API to share project information across pages.
- Used a loading state with cleanup to manage the initial loading skeleton.
- Used reusable components to avoid repeated markup.
- Used responsive CSS to support different screen sizes.

## Screenshot

See `screenshot.png` in the repository for a preview of the dashboard.
