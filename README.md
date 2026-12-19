# QR Studio

### Create. Scan. Simplify.

A modern QR code generator and scanner built with React. Create customized QR codes, scan existing codes using a camera or image, and download QR codes in SVG and PNG formats.

Available as a responsive web application and an Android application powered by Capacitor.

<p align="center">
  <a href="https://thiyagarasan6380-alt.github.io/QR-Code-Generator/">
    <img src="https://img.shields.io/badge/Live%20Website-Visit%20QR%20Studio-black?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Website"/>
  </a>
  <a href="https://github.com/thiyagarasan6380-alt/QR-Code-Generator">
    <img src="https://img.shields.io/badge/GitHub-Repository-333333?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
  </a>
</p>

---

## Application Preview

### Desktop Interface

|                                Home                                |                                 Scanner                                  |
| :----------------------------------------------------------------: | :----------------------------------------------------------------------: |
| <img src="screenshots/Home.png" alt="QR Studio Home" width="400"/> | <img src="screenshots/Scanner.png" alt="QR Studio Scanner" width="400"/> |

|                                  Settings                                  |                                   About Us                                   |
| :------------------------------------------------------------------------: | :--------------------------------------------------------------------------: |
| <img src="screenshots/Settings.png" alt="QR Studio Settings" width="400"/> | <img src="screenshots/About%20Us.png" alt="QR Studio About Us" width="400"/> |

### Mobile Interface

|                                  Mobile Home                                   |                                    Sample QR                                    |
| :----------------------------------------------------------------------------: | :-----------------------------------------------------------------------------: |
| <img src="screenshots/Mob-Home.jpeg" alt="QR Studio Mobile Home" width="300"/> | <img src="screenshots/Sample-Home.jpeg" alt="QR Studio Sample QR" width="300"/> |

---

## Features

### QR Code Generator

- Generate QR codes for URLs, text, Wi-Fi, email and phone numbers.
- Customize QR code foreground and background colors.
- Adjust QR code size.
- Configure error correction levels.
- Receive warnings for potentially difficult-to-scan color combinations.
- Download generated QR codes in SVG and PNG formats.

### QR Code Scanner

- Scan QR codes using the device camera.
- Switch between front and rear cameras.
- Upload images and screenshots to scan QR codes.
- Maintain a history of recent scans.

### Settings

- Dark, Light and System theme options.
- Customize default QR generation settings.
- Configure scanner preferences.
- Clear locally stored application data.

### Android Application

- Built using Capacitor.
- Native file sharing and download support.
- Camera integration.
- Offline support for local application features.

### About Us and Feedback

- Developer information and social media links.
- Feedback form with email integration.

---

## Technology Stack

| Technology           | Purpose                          |
| :------------------- | :------------------------------- |
| React                | User interface development       |
| Vite                 | Development and production build |
| Tailwind CSS         | Responsive styling               |
| Lucide React         | Interface icons                  |
| qrcode.react         | QR code generation               |
| html5-qrcode         | QR code scanning                 |
| Capacitor            | Android application integration  |
| Capacitor Filesystem | Native file handling             |
| Capacitor Share      | Native sharing functionality     |
| GitHub Actions       | Automated builds and deployment  |
| GitHub Pages         | Website hosting                  |

---

## Project Structure

```text
QR-Code-Generator/
│
├── .github/
│   └── workflows/
│       ├── deploy.yml
│       └── android-release.yml
│
├── android/
│
├── public/
│
├── screenshots/
│   ├── about.png
│   ├── home.png
│   ├── mob-home.jpeg
│   ├── sample-home.jpeg
│   ├── scanner.png
│   └── settings.png
│
├── src/
│   ├── Components/
│   │   ├── Sidebar.jsx
│   │   └── Navbar.jsx
│   │
│   ├── Pages/
│   │   ├── Home.jsx
│   │   ├── Scanner.jsx
│   │   ├── Settings.jsx
│   │   ├── AboutUs.jsx
│   │   └── Feedback.jsx
│   │
│   ├── settings.js
│   ├── App.jsx
│   └── main.jsx
│
├── capacitor.config.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Getting Started

Follow these instructions to run QR Studio locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the repository

```bash
git clone https://github.com/thiyagarasan6380-alt/QR-Code-Generator.git
```

### 2. Navigate to the project directory

```bash
cd QR-Code-Generator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Create a production build

```bash
npm run build
```

The production files will be generated inside the `dist/` directory.

---

## Android Application

QR Studio uses Capacitor to run the React application as a native Android application.

### Update Android application

After making changes to the React project, run:

```bash
npm run build
npx cap sync android
```

### Open Android Studio

```bash
npx cap open android
```

You can then run the application on an Android device or build an APK through Android Studio.

---

## Deployment and Automation

### Website Deployment

The website is hosted using GitHub Pages.

GitHub Actions automatically builds and deploys the production version whenever changes are pushed to the configured branch.

### Android APK Build

GitHub Actions automates the Android APK build process and publishes the generated APK through a GitHub Release.

---

## Data Storage

QR Studio does not require user registration or a backend database.

- Application settings are stored locally.
- Recent scan history is stored locally.
- Data is maintained within the browser or application environment.
- No user account is required.

---

## Current Limitations

- Settings and scan history are stored locally rather than synchronized between devices.
- Android debug APK builds use a debug signing key.
- Google Play distribution requires a properly signed release build.
- APK installation is supported on Android devices, not iOS devices.

---

## Developer

**T--Yagoo**

| Platform  | Profile                                                         |
| :-------- | :-------------------------------------------------------------- |
| GitHub    | [thiyagarasan6380-alt](https://github.com/thiyagarasan6380-alt) |
| LinkedIn  | [THIYAGARASAN](https://linkedin.com/in/THIYAGARASAN)            |
| Instagram | [@thiyagu_638](https://instagram.com/thiyagu_638)               |
| Email     | [Contact](mailto:thiyagarasan6380@gmail.com)                    |

---

## Acknowledgements

Built with React, Vite, Tailwind CSS and Capacitor.

---

<p align="center">
  <sub>QR Studio | Create. Scan. Simplify.</sub>
  <br/>
  <sub>Designed and developed by T--Yagoo</sub>
</p>
