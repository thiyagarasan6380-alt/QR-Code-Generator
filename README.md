<div align="center">

<img src="assets/banner.svg" alt="QR Studio. Create. Scan. Simplify." width="100%"/>

<br/>

A modern QR code generator and scanner built with React. Create customized QR codes, scan existing codes using a camera or image, and download QR codes in SVG and PNG formats.

Available as a responsive web application and an Android application powered by Capacitor.

<br/>

<a href="https://thiyagarasan6380-alt.github.io/QR-Code-Generator/">
  <img src="https://img.shields.io/badge/Live%20Website-Visit%20QR%20Studio-D71E24?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Website"/>
</a>
<a href="https://github.com/thiyagarasan6380-alt/QR-Code-Generator">
  <img src="https://img.shields.io/badge/GitHub-Repository-0B0B0C?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository"/>
</a>

<br/><br/>

<img src="https://img.shields.io/badge/React-0B0B0C?style=flat-square&logo=react&logoColor=D71E24" alt="React"/>
<img src="https://img.shields.io/badge/Vite-0B0B0C?style=flat-square&logo=vite&logoColor=D71E24" alt="Vite"/>
<img src="https://img.shields.io/badge/Tailwind%20CSS-0B0B0C?style=flat-square&logo=tailwindcss&logoColor=D71E24" alt="Tailwind CSS"/>
<img src="https://img.shields.io/badge/Capacitor-0B0B0C?style=flat-square&logo=capacitor&logoColor=D71E24" alt="Capacitor"/>
<img src="https://img.shields.io/badge/GitHub%20Actions-0B0B0C?style=flat-square&logo=githubactions&logoColor=D71E24" alt="GitHub Actions"/>
<img src="https://img.shields.io/badge/GitHub%20Pages-0B0B0C?style=flat-square&logo=githubpages&logoColor=D71E24" alt="GitHub Pages"/>

<br/><br/>

**[Preview](#application-preview)** &nbsp;·&nbsp; **[Features](#features)** &nbsp;·&nbsp; **[Stack](#technology-stack)** &nbsp;·&nbsp; **[Structure](#project-structure)** &nbsp;·&nbsp; **[Get started](#getting-started)** &nbsp;·&nbsp; **[Android](#android-application)** &nbsp;·&nbsp; **[Deploy](#deployment-and-automation)** &nbsp;·&nbsp; **[Data](#data-storage)** &nbsp;·&nbsp; **[Developer](#developer)**

</div>

<img src="assets/divider.svg" width="100%" alt=""/>

## Application Preview

### Desktop Interface

<div align="center">

|                                Home                                |                                 Scanner                                  |
| :----------------------------------------------------------------: | :----------------------------------------------------------------------: |
| <img src="screenshots/Home.png" alt="QR Studio Home" width="400"/> | <img src="screenshots/Scanner.png" alt="QR Studio Scanner" width="400"/> |

|                                  Settings                                  |                                   About Us                                   |
| :------------------------------------------------------------------------: | :--------------------------------------------------------------------------: |
| <img src="screenshots/Settings.png" alt="QR Studio Settings" width="400"/> | <img src="screenshots/About%20Us.png" alt="QR Studio About Us" width="400"/> |

</div>

### Mobile Interface

<div align="center">

|                                  Mobile Home                                   |                                    Sample QR                                    |
| :----------------------------------------------------------------------------: | :-----------------------------------------------------------------------------: |
| <img src="screenshots/Mob-Home.jpeg" alt="QR Studio Mobile Home" width="300"/> | <img src="screenshots/Sample-Home.jpeg" alt="QR Studio Sample QR" width="300"/> |

</div>

<img src="assets/divider.svg" width="100%" alt=""/>

## Features

Open a section to see what is inside it.

<details open>
<summary><b>QR Code Generator</b></summary>

<br/>

- Generate QR codes for URLs, text, Wi-Fi, email and phone numbers.
- Customize QR code foreground and background colors.
- Adjust QR code size.
- Configure error correction levels.
- Receive warnings for potentially difficult-to-scan color combinations.
- Download generated QR codes in SVG and PNG formats.

</details>

<details>
<summary><b>QR Code Scanner</b></summary>

<br/>

- Scan QR codes using the device camera.
- Switch between front and rear cameras.
- Upload images and screenshots to scan QR codes.
- Maintain a history of recent scans.

</details>

<details>
<summary><b>Settings</b></summary>

<br/>

- Dark, Light and System theme options.
- Customize default QR generation settings.
- Configure scanner preferences.
- Clear locally stored application data.

</details>

<details>
<summary><b>Android Application</b></summary>

<br/>

- Built using Capacitor.
- Native file sharing and download support.
- Camera integration.
- Offline support for local application features.

</details>

<details>
<summary><b>About Us and Feedback</b></summary>

<br/>

- Developer information and social media links.
- Feedback form with email integration.

</details>

<img src="assets/divider.svg" width="100%" alt=""/>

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

<img src="assets/divider.svg" width="100%" alt=""/>

## Project Structure

<details open>
<summary><b>Show the file tree</b></summary>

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

</details>

<img src="assets/divider.svg" width="100%" alt=""/>

## Getting Started

Follow these instructions to run QR Studio locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Steps

<details open>
<summary><b>1. Clone the repository</b></summary>

```bash
git clone https://github.com/thiyagarasan6380-alt/QR-Code-Generator.git
```

</details>

<details>
<summary><b>2. Navigate to the project directory</b></summary>

```bash
cd QR-Code-Generator
```

</details>

<details>
<summary><b>3. Install dependencies</b></summary>

```bash
npm install
```

</details>

<details>
<summary><b>4. Start the development server</b></summary>

```bash
npm run dev
```

Open the local URL displayed in your terminal.

</details>

<details>
<summary><b>5. Create a production build</b></summary>

```bash
npm run build
```

The production files will be generated inside the `dist/` directory.

</details>

<img src="assets/divider.svg" width="100%" alt=""/>

## Android Application

QR Studio uses Capacitor to run the React application as a native Android application.

<div align="center">
<img src="assets/flow-android.svg" width="100%" alt="Build, sync, open Android Studio, then run on a device or build an APK"/>
</div>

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

<img src="assets/divider.svg" width="100%" alt=""/>

## Deployment and Automation

### Website Deployment

The website is hosted using GitHub Pages.

GitHub Actions automatically builds and deploys the production version whenever changes are pushed to the configured branch.

<div align="center">
<img src="assets/flow-website.svg" width="100%" alt="Push to the branch, GitHub Actions runs, production files are built, GitHub Pages goes live"/>
</div>

### Android APK Build

GitHub Actions automates the Android APK build process and publishes the generated APK through a GitHub Release.

<div align="center">
<img src="assets/flow-apk.svg" width="100%" alt="GitHub Actions builds the Android APK and publishes it through a GitHub Release"/>
</div>

<img src="assets/divider.svg" width="100%" alt=""/>

## Data Storage

QR Studio does not require user registration or a backend database.

<div align="center">
<img src="assets/local-only.svg" width="100%" alt="Settings and scan history stay on the device. There is no backend database."/>
</div>

- Application settings are stored locally.
- Recent scan history is stored locally.
- Data is maintained within the browser or application environment.
- No user account is required.

<img src="assets/divider.svg" width="100%" alt=""/>

## Current Limitations

<details>
<summary><b>Show the four current limitations</b></summary>

<br/>

- Settings and scan history are stored locally rather than synchronized between devices.
- Android debug APK builds use a debug signing key.
- Google Play distribution requires a properly signed release build.
- APK installation is supported on Android devices, not iOS devices.

</details>

<img src="assets/divider.svg" width="100%" alt=""/>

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

<br/>

<p align="center">
  <img src="assets/divider.svg" width="60%" alt=""/>
  <br/>
  <sub>QR Studio | Create. Scan. Simplify.</sub>
  <br/>
  <sub>Designed and developed by T--Yagoo</sub>
</p>
