# 🛒 E-Commerce App

Welcome to the E-Commerce App! Please note that **this project is primarily an aesthetic design prototype and demo**. It focuses on delivering a premium, highly-polished user interface with complex animations and modern layouts, rather than a fully functional backend-connected application.

![Demo](./demo.gif)

## 🛠️ Tools Used

- **Framework**: [Expo](https://expo.dev/) & [React Native](https://reactnative.dev/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) & React Native Gesture Handler
- **Images & Assets**: Expo Image & Expo Vector Icons
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Project Structure

```text
src/
├── app/                      # Expo Router navigation and screens
│   ├── (tabs)/               # Bottom tab navigation screens
│   │   ├── _layout.tsx
│   │   ├── cart.tsx
│   │   ├── favorites.tsx
│   │   ├── index.tsx         # Home screen
│   │   └── profile.tsx
│   ├── _layout.tsx           # Root layout
│   └── details.tsx           # Product details screen
├── components/               # Reusable UI components
│   ├── Categories/
│   ├── CustomTabBar/         # Animated custom bottom tab bar
│   ├── HeroSection/          # Home screen featured section
│   ├── NewArrivals/          # Product listing section
│   ├── TopNavigation/        # Header navigation
│   ├── MenuButton.tsx
│   ├── SearchInput.tsx
│   ├── Text.tsx              # Custom typography component
│   └── TextInput.tsx
├── constant/                 # Global constants
│   └── colors.ts             # Theme color palette
└── data/                     # Mock data
    └── products.ts           # Product catalog data
```

## 🚀 Get started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the app:

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a [development build](https://docs.expo.dev/develop/development-builds/introduction/) or run it directly on the iOS/Android Simulator.
