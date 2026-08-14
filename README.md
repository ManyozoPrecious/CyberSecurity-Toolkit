# CyberToolkit

A security/dev toolkit dashboard built with React + Tailwind CSS — sidebar
navigation, six fully working tools.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Project structure

```
cybertoolkit/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── index.css
│   ├── App.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── ToolCard.jsx
│   │   └── ToolLayout.jsx
│   ├── tools/
│   │   ├── PasswordChecker.jsx
│   │   ├── HashGenerator.jsx
│   │   ├── Base64Tool.jsx
│   │   ├── JWTDecoder.jsx
│   │   ├── JsonFormatter.jsx
│   │   └── SubnetCalculator.jsx
│   └── data/
│       └── tools.js
└── CyberToolkit-Learning-Guide.pdf
```

## What's working

All six tools are fully functional, no placeholders:

- **Password Strength** — live strength meter against 6 rules.
- **Hash Generator** — real SHA-1/256/384/512 via the Web Crypto API.
- **Base64** — encode/decode, Unicode-safe.
- **JWT Decoder** — decodes header + payload (does not verify signatures).
- **JSON Formatter** — validates and pretty-prints JSON.
- **IP / Subnet Calculator** — network, broadcast, mask, and host range for
  any IPv4 CIDR block.

Click any tool in the sidebar (or its card on the dashboard) to open it;
click "Dashboard" to come back.

See `CyberToolkit-Learning-Guide.pdf` for a full beginner's walkthrough of
every file and the React concepts behind them.
