# QR Studio

A QR code generator web app built with React, Vite and Tailwind CSS. Create QR codes for links, text, email, phone, SMS and Wi-Fi, customize the colors and size, and download them as PNG or SVG. Everything runs in the browser, so nothing you type is sent to a server.

## Features

- **QR types:** Website URL, Plain text, Email, Phone call, SMS, Wi-Fi
- **Customization:** foreground and background colors (color picker or hex code), size of 128, 256, 512 or 1024 px
- **Downloads:** PNG and SVG at the selected size
- **Live preview:** the QR code updates as you type
- **Contrast warning:** warns when the colors are too close for a QR code to scan reliably
- **Sidebar navigation:** Home, QR Generator, QR Scanner, Preferences, Appearance, Settings, Information, About Us, Feedback
- **Responsive:** the sidebar becomes a slide-in menu on phones
- **Keyboard friendly:** see [Keyboard shortcuts](#keyboard-shortcuts)

> QR Scanner, Preferences, Appearance, Settings, Information, About Us and Feedback currently show a "coming soon" page.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React](https://react.dev) | UI |
| [Vite](https://vite.dev) | Dev server and build |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [React Router](https://reactrouter.com) | Pages and navigation |
| [qrcode](https://www.npmjs.com/package/qrcode) | QR code generation (PNG and SVG) |

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open http://localhost:5173.

If you are setting the project up from scratch, install the packages it uses:

```bash
npm install react-router-dom qrcode tailwindcss @tailwindcss/vite
```

Tailwind v4 also needs two small setup steps:

1. In `vite.config.js`, add the Tailwind plugin:

   ```js
   import tailwindcss from '@tailwindcss/vite'

   export default defineConfig({
     plugins: [react(), tailwindcss()],
   })
   ```

2. Put this line at the top of `src/index.css`:

   ```css
   @import "tailwindcss";
   ```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code for problems |

## Project structure

```
src/
├── config/
│   └── ui.js               Colors and style classes shared by the pages
├── Components/             Reusable components (reserved for splitting Home.jsx)
│   ├── Navbar.jsx
│   ├── QRGenerator.jsx
│   ├── QRPreview.jsx
│   └── QRTypeSelector.jsx
├── Pages/
│   ├── Home.jsx            The QR generator screen
│   ├── Sidebar.jsx         Sidebar: navigation, keyboard shortcuts, mobile menu
│   └── PlaceholderPage.jsx "Coming soon" page for unfinished sections
├── App.jsx                 Routes and page layout
├── main.jsx                App entry point
└── index.css               Tailwind import
```

## Customizing

The code is organized so each kind of change is made in one place.

### Change colors or styles

Edit `src/config/ui.js`. It holds the class strings used by `Home.jsx` and `PlaceholderPage.jsx`. For example, to switch the accent color from blue to violet, replace `blue-500` and `blue-400` with `violet-500` and `violet-400`.

`Sidebar.jsx` is self-contained, so its colors are in the `ui` object at the top of that file.

### Add, rename or reorder sidebar pages

Edit the `NAV_GROUPS` list at the top of `src/Pages/Sidebar.jsx`. The sidebar links, the browser tab title and the number-key shortcuts all follow that list. Then add a matching `<Route>` in `src/App.jsx`.

### Add a QR type

Open `src/Pages/Home.jsx` and add one entry to the `QR_TYPES` list. Each entry defines:

- `id` and `label`: what appears in the type list
- `fields`: the input fields to show (`text`, `url`, `email`, `tel`, `textarea` or `select`)
- `build`: a function that turns the field values into the text stored in the QR code

Nothing else needs to change.

### Change sizes or default colors

In `src/Pages/Home.jsx`, edit `SIZES` (the size choices) and `DEFAULTS` (starting colors and size).

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Tab` / `Shift+Tab` | Move between buttons, links and fields. The first stop is "Skip to content". |
| `↑` / `↓` | Move between sidebar links (when a sidebar link has focus) |
| `Home` / `End` | Jump to the first or last sidebar link |
| `←` / `→` or `↑` / `↓` | Change the selection in a group of options (QR type, size) |
| `H` / `Shift+H` | Jump to the next or previous heading on the page |
| `1` to `9` | Go to the page with that number in the sidebar |
| `Esc` | Close the mobile menu |

The single-key shortcuts (`H` and `1` to `9`) are ignored while you are typing in a text field.

## Accessibility

- Every control can be reached and used with the keyboard, and shows a visible focus ring.
- Groups of options use native radio buttons, so screen readers announce them correctly.
- Form fields have labels, and the preview has a text description of its content.
- The sidebar is a labeled navigation region, and the current page is marked for assistive technology.
- Each page puts its content in a `<main>` element, which the "Skip to content" link and the `H` shortcut rely on.

## Tips for scannable QR codes

- Keep a strong contrast between the two colors, with the darker color as the foreground. The app warns you when the contrast is low.
- Use a plain light background. Very light foregrounds on dark backgrounds do not scan on every phone.
- Download at 512 px or larger for printing, or use SVG, which stays sharp at any size.
- Test the final code with a phone before you print it.

## Roadmap

- QR Scanner (camera and image upload)
- Preferences (default colors and size)
- Appearance (light and dark theme, accent color)
- Settings, Information, About Us and Feedback pages
- Split `Home.jsx` into the reusable components in `src/Components/`

## License

Add your license here.
