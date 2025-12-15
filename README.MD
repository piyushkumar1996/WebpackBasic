# Webpack Tutorial - Step by Step Guide

This document outlines the steps taken to set up a custom webpack configuration from scratch.

## 📋 Table of Contents
- [Initial Setup](#initial-setup)
- [Webpack Basics](#webpack-basics)
- [CSS Handling](#css-handling)
- [HTML Plugin](#html-plugin)
- [TypeScript Support](#typescript-support)
- [React Support](#react-support)
- [Project Structure](#project-structure)
- [Development Server](#development-server)

---

## Initial Setup

1. **Create an empty project using `npm init`**
   - Initialize a new Node.js project with package.json

2. **Setup project structure**
   - Create `src/` folder for source files
   - Create `.gitignore` file
   - Create `README.md` file

3. **Install webpack and webpack-cli as dev dependencies**
   npm install --save-dev webpack webpack-cli


4. **Setup bundle scripts with mode for production and development**
   - Add scripts in `package.json`:
     - `bundle:prod` - Production build
     - `bundle:dev` - Development build
     - `bundle:dev:watch` - Development build with watch mode
     - `bundle:prod:watch` - Production build with watch mode

5. **Understanding Node.js and Webpack**
   - Node.js defaults to CommonJS and cannot directly run ES6 modules in `index.js`
   - Webpack bundles the code into `main.js` which can be executed
   - The bundled `main.js` file works because webpack handles module resolution

---

## Webpack Basics

### Code Optimization
- **Webpack optimization**: Webpack automatically optimizes code by:
  - Adding function results directly (tree-shaking)
  - Removing unused/dead code
  - Bundling everything into optimized output files

### Default Behavior
- Webpack by default works with CSS and JavaScript files
- It processes and bundles these files together




## CSS Handling

### CSS Loader Setup
- **We use `css-loader` to handle CSS files**
  - Install: `npm install --save-dev css-loader`
  - Configure in `webpack.config.js` module rules

### Understanding Loaders
- **Loaders** are transformations applied to source code modules
- They allow you to pre-process files as you import or "load" them
- Webpack uses `rules` with `test` and `use` properties to handle different file types
  - `test`: Regex pattern to match file extensions
  - `use`: Array of loaders to apply


## HTML Plugin

### html-webpack-plugin
- **Purpose**: Introduces an HTML file in the `dist` folder
- Webpack automatically injects the bundled `main.js` script into the HTML
- **Installation**: `npm install --save-dev html-webpack-plugin`

### Benefits
- We can now use DOM APIs and run the webpage using the generated HTML file
- No need to manually create or update HTML files

### mini-css-extract-plugin
- **Purpose**: Generates a bundled and optimized `main.css` file
- Replaces inline styles in the `<head>` tag with a separate CSS file
- **Installation**: `npm install --save-dev mini-css-extract-plugin`
- Better for production: separate CSS file allows for caching and optimization

---

## TypeScript Support

### Setup Requirements
To add TypeScript file support, you need:

1. **`tsconfig.json`** - TypeScript configuration file
2. **`ts-loader`** - Webpack loader for TypeScript
   npm install --save-dev ts-loader

3. **`typescript`** - TypeScript compiler as a dependency
    npm install typescript

### Configuration
- Add TypeScript loader rule in `webpack.config.js`
- Add `.ts` extension to the resolver to handle TypeScript files


## React Support

### Dependencies
- **React and React-DOM** as dependencies
  npm install react react-dom


### JSX Loader Setup
To handle JSX files, add the following loaders:

1. **`babel-loader`** - Transpiles JSX to JavaScript
2. **`@babel/core`** - Babel core compiler
3. **`@babel/preset-react`** - Babel preset for React

**Installation:**
```bash
npm install --save-dev babel-loader @babel/core @babel/preset-react
```

### Configuration
- Configure babel-loader in webpack rules with React preset
- Add `.jsx` extension to the resolver


## Project Structure

The project is organized as follows:

webpackTutorial/
├── src/
│   ├── components/     # React components
│   │   ├── About.jsx
│   │   └── Home.js
│   ├── styles/         # CSS files
│   │   └── home.css
│   └── utils/          # Utility functions
│       ├── math.js
│       └── utils.ts
├── dist/               # Webpack output (generated)
├── index.js            # Entry point
├── webpack.config.js   # Webpack configuration
├── tsconfig.json       # TypeScript configuration
└── package.json


## Development Server

### webpack-dev-server
- **Purpose**: Provides a development server with hot module replacement (HMR)
- **Installation**: `npm install --save-dev webpack-dev-server`

### Features
- Automatic rebuilds when files change
- Hot Module Replacement (HMR) - updates without full page refresh
- Serves files on `http://localhost:8080` by default
- Automatically opens browser

### Usage
npm run dev

### Scripts Available
- `npm run dev` - Start development server with hot reload
- `npm run build` - Create production build
- `npm run build:dev` - Create development build
- `npm run bundle:prod` - Production bundle
- `npm run bundle:dev` - Development bundle
- `npm run bundle:dev:watch` - Development bundle with watch mode
- `npm run bundle:prod:watch` - Production bundle with watch mode

---

## Key Takeaways

1. **Loaders** transform source code (CSS, TypeScript, JSX)
2. **Plugins** extend webpack functionality (HTML generation, CSS extraction)
3. **Resolvers** handle file extensions and module resolution
4. **Development server** provides better DX with hot reload
5. **Project organization** keeps code maintainable and scalable

---

## Notes

- Webpack bundles all modules into optimized output files
- The `dist/` folder contains the final production-ready files
- Always use development mode for debugging and production mode for deployment
- Watch mode automatically rebuilds when source files change
