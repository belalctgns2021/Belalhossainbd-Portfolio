# Jensen Omega Portfolio - React Version

A modern, responsive portfolio website built with React and Tailwind CSS, converted from the original HTML version.

## Features

- **Multi-page React Application** with React Router
- **Dark/Light Mode Toggle** with persistent theme
- **Responsive Design** that works on all devices
- **Interactive Components** with smooth animations
- **Project Filtering** on the projects page
- **Contact Form** with form validation
- **Modern UI** using Tailwind CSS and Material Icons

## Pages

- **Home** - Hero section with introduction and skills showcase
- **About** - Detailed about section with professional journey timeline
- **Projects** - Portfolio projects with filtering capabilities
- **Contact** - Contact form and social media links

## Technologies Used

- React 18
- React Router DOM
- Tailwind CSS
- Material Symbols Icons
- Modern JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

Create a production build:

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header with mobile menu
│   └── ThemeToggle.js     # Dark/light mode toggle button
├── pages/
│   ├── Home.js           # Landing page
│   ├── About.js          # About page with timeline
│   ├── Projects.js       # Projects showcase with filtering
│   └── Contact.js        # Contact form and information
├── App.js                # Main app component with routing
├── index.js              # React entry point
└── index.css             # Global styles and Tailwind imports
```

## Key Features Implemented

### React Router Navigation
- Clean URL routing between pages
- Active navigation state highlighting
- Mobile-responsive navigation menu

### Theme Management
- Dark/light mode toggle
- Persistent theme state
- Smooth transitions between themes

### Interactive Components
- Project filtering system
- Form handling with controlled components
- Hover effects and animations
- Responsive image galleries

### Modern React Patterns
- Functional components with hooks
- State management with useState
- Effect handling with useEffect
- Event handling and form validation

## Customization

### Updating Content
- Edit the content in each page component (`src/pages/`)
- Update project data in `Projects.js`
- Modify personal information in `About.js` and `Contact.js`

### Styling
- Tailwind classes can be modified in each component
- Custom CSS can be added to `src/index.css`
- Color scheme is defined in the Tailwind config in `public/index.html`

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add the route to `App.js`
3. Update navigation in `Header.js`

## Browser Support

This application supports all modern browsers including:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The React version includes several performance optimizations:
- Component-based architecture for better code splitting
- Efficient re-rendering with React's virtual DOM
- Optimized images and assets
- Minimal bundle size with tree shaking

## License

This project is open source and available under the MIT License.