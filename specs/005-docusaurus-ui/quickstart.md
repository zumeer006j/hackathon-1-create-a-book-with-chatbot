# Quickstart Guide: Docusaurus Documentation Site

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager
- Git

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd book_frontend
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Start Development Server
```bash
npm run start
# or
yarn start
```

This will start the development server at `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
# or
yarn build
```

### 5. Serve Production Build
```bash
npm run serve
# or
yarn serve
```

## Project Structure

```
book_frontend/
├── docs/                 # Documentation content
├── src/                  # Custom React components
│   ├── components/       # Reusable components
│   ├── pages/            # Custom pages
│   └── css/              # Custom styles
├── static/               # Static assets
├── docusaurus.config.js  # Docusaurus configuration
├── package.json          # Project dependencies
└── sidebars.js           # Navigation configuration
```

## Customization

### Adding New Documentation Pages
1. Create a new `.md` or `.mdx` file in the `docs/` directory
2. Add the file to `sidebars.js` to make it appear in the navigation

### Custom Styling
1. Add custom CSS to `src/css/custom.css`
2. Or create new components in `src/components/` with custom styling

### Theme Configuration
Modify `docusaurus.config.js` to:
- Change colors and themes
- Update site metadata
- Configure plugins
- Customize navigation

## Development Workflow

1. Make changes to documentation files
2. Update components or styling as needed
3. Test changes locally using `npm run start`
4. Build and test using `npm run build` and `npm run serve`
5. Commit changes and create a pull request