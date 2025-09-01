# MoxieTattoo - Tattoo Artist Website Template

A modern, responsive React + Vite website template designed specifically for tattoo artists and studios. Based on the successful Seventh Heaven Tattoo website structure.

## Features

- **Responsive Design** - Works perfectly on all devices
- **Google Reviews Integration** - Real-time customer reviews from Google Places API
- **Modern UI** - Clean, professional design with glassmorphism effects
- **Fast Performance** - Built with Vite for optimal loading speeds
- **Routing** - Multi-page navigation with React Router
- **Mobile-First** - Optimized for mobile devices
- **SEO Ready** - Structured for search engine optimization

## Tech Stack

- React 19
- Vite 7
- React Router DOM
- CSS3 with modern features (backdrop-filter, CSS Grid, Flexbox)
- Google Places API integration
- GitHub Pages deployment ready

## Getting Started

### Prerequisites

- Node.js (v20.17.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd MoxieTattoo
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:
   Create a `.env` file with:

```
VITE_GOOGLE_PLACES_API_KEY=your_api_key_here
VITE_GOOGLE_PLACE_ID=your_place_id_here
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run deploy` - Deploy to GitHub Pages

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Layout/         # Main layout wrapper
│   ├── Navbar/         # Navigation component
│   ├── Hero/           # Hero section
│   ├── AboutMe/        # Artist information
│   ├── Reviews/        # Google reviews display
│   ├── Aftercare/      # Tattoo aftercare page
│   ├── Directions/     # Studio location & hours
│   └── Events/         # Events & updates
├── services/           # API services
│   └── googleReviews.js # Google Places API integration
├── pages/              # Page-level components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── styles/             # Global styles
└── assets/             # Static assets
```

## Customization

### Branding

- Update the artist name in `src/components/Hero/Hero.jsx`
- Modify colors in `src/index.css` CSS variables
- Replace placeholder content with your information

### Google Reviews

1. Get a Google Places API key from Google Cloud Console
2. Find your Place ID using Google's Place ID Finder
3. Add both to your `.env` file
4. Reviews will automatically load on the Reviews section

### Content Updates

- **About Me**: Edit `src/components/AboutMe/AboutMe.jsx`
- **Aftercare**: Modify `src/components/Aftercare/Aftercare.jsx`
- **Directions**: Update `src/components/Directions/Directions.jsx`
- **Events**: Customize `src/components/Events/Events.jsx`

## Deployment

The site is configured for GitHub Pages deployment:

```bash
npm run deploy
```

This will build the project and deploy it to the `gh-pages` branch.

## Features Included

- **Hero Section** - Eye-catching introduction with booking button
- **About Me** - Artist information and statistics
- **Reviews** - Live Google reviews with star ratings
- **Aftercare** - Comprehensive tattoo aftercare instructions
- **Directions** - Studio location, hours, and contact information
- **Events** - Upcoming events and studio updates
- **Responsive Navigation** - Mobile-friendly hamburger menu
- **Smooth Scrolling** - Smooth navigation between sections

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This template is available for use in personal and commercial projects.

## Support

For questions or customization help, please refer to the component documentation in each folder's README file.
