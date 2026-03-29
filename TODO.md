# Theme Toggle Progress

## Pending Steps

- [x] 1. Create `hooks/useTheme.tsx` (hook + context provider for theme state, toggle, AsyncStorage)
- [x] 2. Update `constants/theme.ts` (add lightColors object, export themes.light/dark)
- [x] 3. Update `app/_layout.tsx` (wrap in ThemeProvider, add toggle GhostButton top-right absolute, dynamic StatusBar)
- [ ] 4. Update `components/ui.tsx` (use useTheme() for dynamic Colors)
- [ ] 5. Update screens (login, home etc.): replace Colors → useTheme colors
- [x] 6. Install deps if missing: `npx expo install @react-native-async-storage/async-storage`
- [ ] 7. Test: `npx expo start --clear`, toggle, persist, system change

## Completed
