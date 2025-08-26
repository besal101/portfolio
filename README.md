# Terminal Portfolio

A modern, interactive terminal-style portfolio built with Next.js 14, TypeScript, and Tailwind CSS. Features a fully functional terminal interface with animated WebGL background, command execution, theme switching, and built-in arcade games.

## Features

- **Interactive Terminal**: Full-featured terminal with command history, tab completion, and ghost text
- **Built-in Arcade**: Play classic games like Snake and Tetris directly in the terminal
- **WebGL Background**: Animated shader-based background with smooth noise patterns
- **Theme Support**: Light/dark theme switching with smooth transitions
- **Responsive Design**: Optimized for desktop and mobile devices
- **TypeScript**: Fully typed for better development experience
- **Modern Stack**: Built with Next.js 14, React 18, and Tailwind CSS

## Commands

- `help` - Show available commands
- `about` - Personal bio and focus
- `experience` - Professional experience
- `education` - Educational background
- `skills` - Technical skills and tools
- `projects` - Featured projects with links
- `contact` - Contact information
- `social` - Social media links
- `resume` - Open resume
- `snake` - Open terminal arcade (includes Snake and Tetris games)
- `whoami` - Fun identity check
- `ls` - List sections
- `theme [light|dark]` - Switch themes
- `clear` - Clear terminal

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd terminal-portfolio
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Personal Information

Edit `lib/constants.ts` to update your personal information, projects, experience, and social links:

```typescript
export const COMMAND_DATA: CommandData = {
  personalInfo: {
    email: "your-email@example.com",
    location: "Your Location",
    status: "Your current status",
    resumeUrl: "https://your-resume-url.com",
  },
  // ... other data
};
```

### Styling

The project uses Tailwind CSS for styling. You can customize:

- Colors and theme in `tailwind.config.js`
- Global styles in `styles/globals.css`
- Component-specific styles in individual component files

### WebGL Background

The animated background is implemented in `components/WebGLBackground.tsx`. You can:

- Modify colors by changing the `tintA` and `tintB` vectors
- Adjust animation speed by modifying the time multiplier
- Change noise patterns by tweaking the noise function parameters

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx           # Main page component
├── components/
│   ├── CommandChips.tsx    # Command shortcut buttons
│   ├── Header.tsx         # Top navigation header
│   ├── Terminal.tsx       # Main terminal interface
│   ├── TerminalOutput.tsx # Terminal output renderer
│   └── WebGLBackground.tsx # Animated background
├── hooks/
│   ├── useTerminal.ts     # Terminal state management
│   └── useTheme.ts        # Theme management
├── lib/
│   └── constants.ts       # Data and configuration
├── styles/
│   └── globals.css        # Global styles
├── types/
│   └── index.ts          # TypeScript type definitions
└── ...config files
```

## Performance

The project is optimized for performance:

- WebGL background uses efficient shaders
- Components are properly memoized
- Images and assets are optimized
- Code splitting with Next.js
- Tailwind CSS purging for smaller bundle sizes

## Browser Support

- Modern browsers with WebGL support
- Fallbacks for older browsers (background gracefully degrades)
- Mobile responsive design

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The project can be deployed on any platform that supports Next.js:

- Netlify
- Cloudflare Pages
- AWS Amplify
- Self-hosted with PM2

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - feel free to use this project for your own portfolio!

## Acknowledgments

- Inspired by terminal interfaces and retro computing aesthetics
- WebGL shaders adapted from various online resources
- Icons provided by Lucide React
