# Blog Context - React Blog Application

A modern React blog application built with Context API for state management and styled with Tailwind CSS. This project demonstrates clean component architecture and efficient state management patterns.

## Features

- 📝 Blog post listing and display
- 🎨 Responsive design with Tailwind CSS
- 🔄 Context API for global state management
- 📄 Pagination support
- ⚡ Fast and optimized performance
- 🎯 Clean component-based architecture

## Tech Stack

- **React** (v18.2.0) - UI library
- **React Context API** - State management
- **Tailwind CSS** (v3.2.7) - Styling framework
- **PostCSS** - CSS processing
- **React Scripts** (v5.0.1) - Build tooling

## Project Structure

```
Blog Context/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── Blog.jsx
│   │   ├── Card.jsx
│   │   ├── Header.jsx
│   │   ├── Pagination.jsx
│   │   ├── Spinner.jsx
│   │   └── Spinner.css
│   ├── context/
│   │   └── AppContext.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── baseUrl.js
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd "Blog Context"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000).

## Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Components

- **Header** - Application header and navigation
- **Blog** - Main blog container component
- **Card** - Individual blog post card
- **Pagination** - Pagination controls for blog posts
- **Spinner** - Loading indicator

## State Management

This project uses React Context API for global state management:
- `AppContext.js` - Contains the application's global state and provides context to child components

## Styling

The project uses Tailwind CSS for styling:
- Configuration: `tailwind.config.js`
- PostCSS setup: `postcss.config.js`

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

Created with ❤️ using React and Tailwind CSS

## Acknowledgments

- React team for the amazing library
- Tailwind CSS for the utility-first CSS framework
- Create React App for the boilerplate setup

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
