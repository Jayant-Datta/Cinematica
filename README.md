# 🎬 Cinematica (MovieFlix)

<p align="center">
  <img src="./assets/icons/logo.png" alt="Cinematica Logo" width="90" />
</p>

<p align="center">
  <strong>A modern, high-performance cross-platform mobile movie discovery and watchlist app built with React Native and Expo.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-0.76.9-61DAFB?logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/Expo%20Router-v4-black?logo=expo&logoColor=white" alt="Expo Router" />
  <img src="https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-NativeWind-38B2AC?logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/Backend-Appwrite%20Cloud-FD366E?logo=appwrite&logoColor=white" alt="Appwrite" />
  <img src="https://img.shields.io/badge/Data-TMDB%20API-01D277?logo=themoviedatabase&logoColor=white" alt="TMDB" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Screens Overview](#-screens-overview)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
- [Environment Variables Configuration](#-environment-variables-configuration)
- [Appwrite Backend Setup](#-appwrite-backend-setup)
- [Available Scripts](#-available-scripts)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**Cinematica** (also known as **MovieFlix**) is a sleek, cross-platform mobile application designed for movie enthusiasts. It empowers users to discover the latest and most popular cinema releases, search a vast catalog of titles in real time, view detailed information including cast, box office earnings, and ratings, and track their personal watchlist.

The app features deep integration with **The Movie Database (TMDB) API** for film data and **Appwrite Cloud** for authentication, user sessions, search metric analytics, and custom user watchlists.

---

## ✨ Key Features

- **🔐 User Authentication**: Complete user lifecycle management with signup, login, session persistence, and logout powered by Appwrite Auth.
- **🔥 Real-time Trending Showcase**: Dynamically tracks popular search queries in Appwrite Database (`metrics` collection) and showcases the top-searched trending movies in a horizontal carousel.
- **🎬 Movie Discovery**: Explore top-rated and latest releases loaded in responsive, clean 3-column grid layouts.
- **🔍 Instant Debounced Search**: Fast, debounced search that fetches matching titles as the user types without overwhelming the TMDB API.
- **📑 In-depth Movie Details**:
  - Full-screen poster backdrop
  - Release year, runtime, and community vote score
  - Synopsis & genres
  - Production companies, budget, and worldwide box office earnings
- **📌 Personal Watchlist**: Save favorite movies directly to your cloud account with instant synchronization and pull-to-refresh support.
- **🎨 Modern Dark UI/UX**:
  - Custom dark theme with neon purple accents (`#AB8BFF`) and deep indigo backgrounds (`#030014`)
  - Floating pill bottom navigation bar with active icon highlights
  - Styled with **NativeWind** (Tailwind CSS for React Native)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [React Native 0.76](https://reactnative.dev/) / [Expo SDK 52](https://expo.dev/) |
| **Routing** | [Expo Router v4](https://docs.expo.dev/router/introduction/) (File-based navigation) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [NativeWind v4](https://www.nativewind.dev/) & [Tailwind CSS v3](https://tailwindcss.com/) |
| **Backend & Auth** | [Appwrite Cloud](https://appwrite.io/) (`react-native-appwrite`) |
| **Data Provider** | [The Movie Database (TMDB) API v3](https://developer.themoviedb.org/reference/intro/getting-started) |
| **Gestures & Animations** | `react-native-reanimated`, `react-native-gesture-handler` |
| **Event Bus** | `react-native-event-listeners` |

---

## 📂 Project Architecture

```
Cinematica/
├── app/                      # Expo Router file-based pages and layouts
│   ├── (tabs)/               # Bottom tab navigation screens
│   │   ├── _layout.tsx       # Custom floating bottom tabs configuration
│   │   ├── index.tsx         # Home feed (trending carousel & latest movies)
│   │   ├── profile.tsx       # User profile & logout screen
│   │   ├── saved.tsx         # User's personal saved watchlist
│   │   └── search.tsx        # Search screen with live results
│   ├── movies/
│   │   └── [id].tsx          # Dynamic movie details view
│   ├── _layout.tsx           # Root navigation stack configuration
│   ├── globals.css           # Global Tailwind CSS directives
│   ├── login.tsx             # User authentication login screen
│   └── signup.tsx            # User registration screen
├── assets/                   # Static assets (fonts, icons, background images)
│   ├── fonts/                # Custom fonts (SpaceMono)
│   ├── icons/                # Tab and action icons (home, search, save, star, etc.)
│   └── images/               # Background patterns and logos
├── components/               # Reusable UI components
│   ├── MovieCard.tsx         # Individual movie grid card
│   ├── SearchBar.tsx         # Stylized input component for movie search
│   └── TrendingCard.tsx      # Ranked trending carousel card with backdrop
├── constants/                # Static asset mappings and color constants
│   ├── icons.ts              # Icon bundle imports
│   └── images.ts             # Image bundle imports
├── context/                  # React Context providers
│   └── UserContext.tsx       # Global user session context
├── interfaces/               # Global TypeScript definitions
│   └── interfaces.d.ts       # Movie, TrendingMovie, and MovieDetails models
├── services/                 # API integrations and backend services
│   ├── api.ts                # TMDB API client functions
│   ├── appwrite.ts           # Appwrite Client, Auth, and Database helpers
│   └── useFetch.ts           # Custom hook for asynchronous data fetching
├── types/                    # Additional TypeScript types
│   ├── images.d.ts           # Image asset module declarations
│   └── Partial.ts            # Saved movie model types
├── .env.example              # Example environment variable template
├── app.json                  # Expo project metadata and configuration
├── babel.config.js           # Babel compiler setup with NativeWind preset
├── metro.config.js           # Metro bundler configuration with NativeWind
├── package.json              # Project dependencies and script declarations
├── tailwind.config.js        # Custom color palettes and theme configuration
└── tsconfig.json             # TypeScript compiler rules and path aliases (@/*)
```

---

## 📱 Screens Overview

1. **Login & Signup (`/login`, `/signup`)**:
   - Secure authentication with email, password, and user profile data.
   - Form validation with alerts and loading indicators.
2. **Home Feed (`/ (tabs)/index`)**:
   - Logo header and quick-access search bar.
   - Trending Movies horizontal list (ranked #1 through #5 based on database search counts).
   - Latest Movies 3-column grid with poster, rating, and title.
3. **Search (`/ (tabs)/search`)**:
   - Real-time instant query input with debounced request triggering.
   - Automatically increments search count metrics in Appwrite to update trending rankings.
4. **Watchlist (`/ (tabs)/saved`)**:
   - Shows user's bookmarked movies retrieved from Appwrite.
   - Pull-to-refresh to fetch newly saved movies.
   - Empty state with quick navigation to discover titles.
5. **Movie Details (`/movies/[id]`)**:
   - Comprehensive film dossier (release year, runtime, star ratings, genres, budget, box office, production studios).
   - "Add to Watchlist" action button synced to user ID.
6. **Profile (`/ (tabs)/profile`)**:
   - Active user display with name and registered email address.
   - One-tap logout action.

---

## ⚙️ Prerequisites

Ensure you have the following installed on your local machine:

- **Node.js** (v18.x or later recommended) - [Download Node.js](https://nodejs.org/)
- **npm** or **yarn** / **pnpm**
- **Expo Go** app installed on your physical mobile device (Android / iOS) or:
  - **Android Studio** (for Android Emulator)
  - **Xcode** (for iOS Simulator, macOS only)
- Accounts for third-party services:
  - [The Movie Database (TMDB)](https://www.themoviedb.org/) for an API Read Access Token.
  - [Appwrite Cloud](https://cloud.appwrite.io/) for backend authentication and database collections.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Jayant-Datta/Cinematica.git
cd Cinematica
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file in the root directory by copying the `.env.example`:

```bash
cp .env.example .env
```

Open `.env` and fill in your TMDB and Appwrite credentials (see [Environment Variables Configuration](#-environment-variables-configuration)).

### 4. Start the Development Server

```bash
npx expo start
```

- Scan the QR code with **Expo Go** (Android) or the **Camera app** (iOS).
- Press `a` in the terminal to launch on an **Android Emulator**.
- Press `i` in the terminal to launch on an **iOS Simulator**.
- Press `w` to open in a web browser.

---

## 🔐 Environment Variables Configuration

The app relies on Expo's built-in environment variable support (`EXPO_PUBLIC_*`). Create a `.env` file with the following variables:

| Variable | Description |
|---|---|
| `EXPO_PUBLIC_MOVIE_API_KEY` | TMDB API Read Access Token (Bearer token or API Key) |
| `EXPO_PUBLIC_APPWRITE_PROJECT_ID` | Your Appwrite Cloud project ID |
| `EXPO_PUBLIC_APPWRITE_DATABASE_ID` | The Appwrite Database ID hosting your collections |
| `EXPO_PUBLIC_APPWRITE_COLLECTION_ID` | Collection ID for tracking search metrics (e.g., `metrics`) |
| `EXPO_PUBLIC_APPWRITE_COLECTION_ID` | Collection ID for user watchlist items (e.g., `saved_colection`) |

---

## ☁️ Appwrite Backend Setup

To enable the authentication and watchlist features, configure your Appwrite Cloud project as follows:

### 1. Platforms
Add a **Flutter / React Native (Android & iOS)** platform:
- Package Name / Bundle ID: `com.cinematica.movieapp`

### 2. Database & Collections

Create a Database and add two collections:

#### Collection 1: Metrics (`EXPO_PUBLIC_APPWRITE_COLLECTION_ID`)
Tracks search queries to compute trending movies.
- **Attributes**:
  - `searchTerm` (String, required, size: 255)
  - `movie_id` (Integer, required)
  - `title` (String, required, size: 255)
  - `count` (Integer, required, default: 1)
  - `poster_url` (String, required, size: 500)
- **Permissions**: Grant Read & Create/Update permissions to `Any` or `Users`.

#### Collection 2: Saved Movies (`EXPO_PUBLIC_APPWRITE_COLECTION_ID`)
Stores user watchlists.
- **Attributes**:
  - `userId` (String, required, size: 255)
  - `movieId` (Integer or String, required)
  - `title` (String, required, size: 255)
  - `posterUrl` (String, required, size: 500)
- **Permissions**: Grant Read, Create, and Delete permissions to `Users`.

---

## 📜 Available Scripts

In the project directory, you can run:

- `npm run start` or `npx expo start`: Launches the Expo development server with Metro bundler.
- `npm run android`: Starts the Expo app directly targeting an Android device/emulator.
- `npm run ios`: Starts the Expo app directly targeting an iOS simulator.
- `npm run web`: Runs the project in a web browser.
- `npm run lint`: Runs ESLint checks across your project files.
- `npm run test`: Executes test suites via Jest.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License - feel free to use it to learn and build your own applications!
