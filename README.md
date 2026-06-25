# AuraFit.AI - Mobile Fitness Planner

AI-powered fitness app built with Expo and React Native. Generate personalized 12-week workout plans tailored to your fitness level, body metrics, and preferred exercise mode.

## Features

- 🎯 Personalized 12-week workout plans
- 📊 Support for Weight Training, Walking, and Swimming
- 📏 Custom body metrics input (height, weight in multiple units)
- 💪 Progressive overload strategies
- 📈 Week 12 progress tracker with specific metrics
- 🎨 Beautiful mobile-first UI

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo`

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/BigDave219/AuraFitAI.git
   cd AuraFitAI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

### Running on Your Device

#### Using Expo Go (Easiest)

1. Download **Expo Go** from [App Store](https://apps.apple.com/app/expo-go/id982107779) or [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. Scan the QR code displayed in your terminal
3. App will load on your device

#### On iOS Simulator (Mac only)

```bash
npm run ios
```

#### On Android Emulator

```bash
npm run android
```

## Project Structure

- `App.js` - Main application component with all screens and logic
- `package.json` - Project dependencies and scripts
- `README.md` - This file

## Screens

1. **Landing** - Welcome screen with app overview
2. **Form** - User input for fitness level, exercise mode, and body metrics
3. **Loading** - Processing state with AI simulation
4. **Results** - Generated 12-week workout plan with strategy, schedule, and progress metrics

## Customization

Edit the `generateWorkoutPlan()` function in `App.js` to:
- Add new exercise modes
- Modify progression strategies
- Update workout schedules
- Change progress metrics

## Technologies

- **React Native** - Mobile app framework
- **Expo** - React Native development platform
- **React Hooks** - State management
- **Feather Icons** - Icon library

## Build for Production

To build standalone apps for app stores:

```bash
npm install -g eas-cli
eas build --platform ios
eas build --platform android
```

See [EAS Build documentation](https://docs.expo.dev/build/introduction/) for more details.

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
