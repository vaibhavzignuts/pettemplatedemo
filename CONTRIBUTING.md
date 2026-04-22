# Contributing to PetTimeline App

## Development Setup

1. Install dependencies:
```bash
npm install
```

2. Install iOS dependencies (macOS only):
```bash
cd ios && pod install && cd ..
```

3. Run the app:
```bash
# iOS
npm run ios

# Android
npm run android
```

## Code Quality

- Run linter: `npm run lint`
- Run tests: `npm test`
- Type check: `npm run type-check`

## Commit Guidelines

Follow conventional commits:
- `feat:` New features
- `fix:` Bug fixes
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks
- `docs:` Documentation updates

## Code Style

- Use TypeScript for all new files
- Follow the existing component structure
- Add proper type definitions
- Write meaningful commit messages
- Keep components small and focused
