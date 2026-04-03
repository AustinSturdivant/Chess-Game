# Chess Game

A modern, feature-rich web-based chess application built with React, TypeScript, and Vite.

## Features

- **Play Against AI** - Challenge Stockfish engine with 4 difficulty levels:
  - Beginner (Elo ~800)
  - Intermediate (Elo ~1600)
  - Advanced (Elo ~2400)
  - Expert (Elo ~3200)

- **Local Multiplayer** - Play against a friend on the same device

- **Game Management**
  - Save and load games from IndexedDB/localStorage
  - Track move history
  - Resume interrupted games

- **Professional UI**
  - Responsive design (mobile-friendly)
  - Interactive chess board with move highlighting
  - Real-time game status
  - Smooth animations

- **Developer-Friendly**
  - Full TypeScript support with strict mode
  - Comprehensive type definitions
  - Clean architecture with separation of concerns
  - Vitest for unit tests
  - ESLint & Prettier for code quality

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **Chess Engine**: Stockfish.js
- **Move Validation**: chess.js
- **Styling**: Tailwind CSS
- **Testing**: Vitest + React Testing Library

## Project Structure

```
src/
├── components/        # React components
│   ├── ChessBoard.tsx      # Interactive chess board
│   ├── GameControls.tsx    # Game controls and actions
│   ├── GameMenu.tsx        # Main menu
│   └── SavedGames.tsx      # Saved games list
├── hooks/            # Custom React hooks
│   ├── useChessGame.ts     # Chess game logic
│   └── useStockfish.ts     # AI move management
├── services/         # Business logic services
│   ├── stockfishService.ts # Stockfish integration
│   └── gameStorageService.ts # Save/load games
├── store/           # Zustand store
│   └── gameStore.ts        # Game state management
├── types/           # TypeScript types and interfaces
│   ├── index.ts            # Core game types
│   └── stockfish.d.ts      # Stockfish type declarations
├── App.tsx          # Main application component
├── index.css        # Tailwind CSS imports
└── main.tsx         # React entry point
```

## Getting Started

### Prerequisites

- Node.js 22.7.0+
- npm 10.8.2+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test

# Run tests with UI
npm run test:ui
```

### Development Server

The application will be available at `http://localhost:5173/` after running `npm run dev`.

## Usage

1. **Start a Game**
   - Choose to play against AI or locally
   - Select difficulty level for AI games
   - White plays first

2. **Make Moves**
   - Click on a piece to select it (valid moves highlight in green)
   - Click on a highlighted square to move
   - Invalid moves are prevented

3. **Save/Load Games**
   - Use "Save Game" to save the current position
   - Use "Load Game" to resume a saved game
   - Games are automatically persisted in browser storage

4. **Game Controls**
   - **New Game**: Start a fresh game
   - **Save Game**: Save current position
   - **Load Game**: Resume a saved game
   - **Resign**: Concede the current game

## Architecture Decisions

### State Management
Used **Zustand** for lightweight, minimal-boilerplate state management. Alternatives considered (Redux, Context API) were overkill for this scope.

### Chess Logic Separation
Game logic is cleanly separated into:
- `useChessGame` hook - Handles move validation and game state
- `useStockfish` hook - Manages AI moves and thinking state
- `gameStore` - Centralized game state store

### Custom Chess Board
Implemented a custom chess board component using HTML/CSS instead of external libraries to:
- Maintain full control over styling and behavior
- Avoid dependency compatibility issues
- Reduce bundle size
- Provide educational value

### Type Safety
Strict TypeScript configuration ensures:
- Type-only imports where appropriate
- No implicit `any` types
- Full IDE support and refactoring capabilities

## Testing Strategy

The project is set up for:
- **Unit Tests**: Component and logic testing with Vitest
- **Integration Tests**: Game flow and state management
- **E2E Tests**: Full game scenarios (to be added)

To add tests:
```bash
npm run test        # Run tests
npm run test:ui     # Interactive test UI
```

## Future Enhancements

- [ ] Online multiplayer (WebSocket)
- [ ] Game analysis and engine evaluation
- [ ] Move suggestions
- [ ] Elo rating system tracking
- [ ] Opening theory database
- [ ] Timer controls (blitz, rapid, classical)
- [ ] Dark mode toggle
- [ ] Mobile app version (React Native)
- [ ] Tournament mode
- [ ] User authentication & cloud saves

## Performance Optimization

- Vite's optimized build process
- Code splitting for lazy loading
- Stockfish runs in a worker thread (non-blocking)
- Zustand minimizes re-renders
- CSS-in-JS via Tailwind with PurgeCSS

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - See LICENSE file for details

## Contributing

Contributions welcome! Please follow the existing code style and add tests for new features.

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
