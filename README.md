# MoxieTattoo - Tattoo Artist Website Template

A modern, responsive website template designed specifically for tattoo artists. Built with React, Vite, and styled with a sophisticated design system featuring muted earth tones and elegant typography.

## Features

- **Responsive Design**: Mobile-first approach that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Parallax Hero Section**: Immersive background with scroll effects
- **Dynamic Navigation**: Scroll-based navbar with smooth transitions
- **Minimalist Design**: Focused on the essential elements
- **Fast Loading**: Optimized images and code splitting
- **Easy Customization**: CSS variables and modular components

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables
- **GitHub Pages** - Easy deployment

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd MoxieTattoo
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Main layout wrapper
│   ├── Navbar/         # Navigation component
│   └── Hero/           # Hero section with parallax
├── App.jsx             # Main application component
├── main.jsx            # Application entry point
└── index.css           # Global styles and CSS variables
```

## Customization

### Colors and Theme

The design system uses CSS variables defined in `src/index.css`. You can easily customize:

- Primary and secondary colors
- Typography settings
- Spacing and sizing
- Gradients and effects

### Content

1. **Hero Section**: Update the artist name and tagline in `src/components/Hero/Hero.jsx`
2. **Navigation**: Modify nav items in `src/components/Navbar/Navbar.jsx`

### Images

Replace placeholder images with your own:

- Hero background: Update the URL in `src/components/Hero/Hero.css`

## Deployment

### GitHub Pages

1. Build the project:

```bash
npm run build
```

2. Deploy:

```bash
npm run deploy
```

3. Your site will be available at `https://yourusername.github.io/MoxieTattoo`

### Other Platforms

The built files in the `dist/` folder can be deployed to any static hosting service:

- Netlify
- Vercel
- AWS S3
- Firebase Hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or support, please open an issue on GitHub or contact the development team.
