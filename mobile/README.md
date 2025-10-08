# Family Budget Mobile App

A modern React Native mobile application for managing family budgets with beautiful charts and analytics.

## Features

- 📱 **Mobile-First Design**: Optimized for mobile devices with touch-friendly interface
- 💰 **Budget Management**: Add, edit, and track budget categories
- 📊 **Visual Analytics**: Interactive charts and graphs for spending analysis
- 📈 **Trends Analysis**: Monthly spending trends and projections
- 🏷️ **Category Performance**: Track spending by category
- 💾 **Local Storage**: Data persists locally using AsyncStorage
- 🌙 **Dark Theme**: Modern dark theme optimized for mobile

## Screens

### 1. Input Screen
- Add new budget categories
- Set projected and actual amounts
- View current month's categories
- Real-time budget calculations

### 2. Summary Screen
- Overview of current month's budget
- Category breakdown with remaining amounts
- Monthly comparison across all months
- Quick stats and insights

### 3. Analysis Screen
- Interactive charts and graphs
- Monthly trends visualization
- Category performance analysis
- Spending distribution pie charts

## Technology Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **React Native Paper**: Material Design components
- **React Native Chart Kit**: Beautiful charts and graphs
- **AsyncStorage**: Local data persistence
- **Expo Linear Gradient**: Gradient backgrounds
- **React Navigation**: Tab navigation

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on device/simulator:
```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

## Project Structure

```
mobile/
├── src/
│   ├── screens/          # Screen components
│   │   ├── InputScreen.js
│   │   ├── SummaryScreen.js
│   │   └── AnalysisScreen.js
│   ├── components/       # Reusable components
│   ├── data/            # Data management
│   │   └── BudgetData.js
│   ├── theme/           # Theme configuration
│   │   └── theme.js
│   └── utils/           # Utility functions
├── App.js               # Main app component
├── package.json         # Dependencies
└── app.json            # Expo configuration
```

## Features Comparison

| Feature | Desktop (PyQt5) | Mobile (React Native) |
|---------|----------------|----------------------|
| Input Management | ✅ | ✅ |
| Summary Views | ✅ | ✅ |
| Charts & Analytics | ✅ | ✅ |
| Data Persistence | ✅ | ✅ |
| Modern UI | ✅ | ✅ |
| Cross-Platform | ❌ | ✅ |
| Touch Interface | ❌ | ✅ |
| Mobile Optimized | ❌ | ✅ |

## Development

The mobile app replicates all functionality from the desktop version while adding mobile-specific features:

- **Touch-friendly interface** with larger buttons and touch targets
- **Responsive design** that works on all screen sizes
- **Native performance** with React Native
- **Cross-platform** support for iOS and Android
- **Modern mobile UI** with Material Design components

## Data Storage

The app uses AsyncStorage for local data persistence, ensuring:
- Data is stored locally on the device
- No internet connection required
- Fast access to budget data
- Secure local storage

## Charts and Analytics

The Analysis screen includes:
- **Line Charts**: Monthly spending trends
- **Bar Charts**: Category performance comparison
- **Pie Charts**: Spending distribution
- **Interactive**: Touch and zoom support

## Getting Started

1. Make sure you have Node.js and npm installed
2. Install Expo CLI: `npm install -g @expo/cli`
3. Install dependencies: `npm install`
4. Start the app: `npm start`
5. Use Expo Go app on your phone to scan the QR code, or run on simulator

## Future Enhancements

- Cloud sync capabilities
- Export to PDF functionality
- Budget alerts and notifications
- Multi-user support
- Advanced analytics and insights