# Enterprise Production-Grade Portfolio

Welcome to the modernized, high-performance, enterprise-grade static portfolio repository for **Sudalai Muthu A** (Fullstack Engineer & Security Analyst).

This project has been re-architected from a single monolithic file into a decoupled, highly performant, and secure structure. By extracting styles, scripts, and media files, and introducing a local Tailwind build system, the application bundle has been optimized by over **100x** (moving from a massive 3.5MB runtime browser Tailwind CDN down to a tree-shaken, minified **27.1 KB** CSS package).

---

## 🎯 Architecture Highlights

1. **Separation of Concerns (SoC):** Distinct files for structure (`index.html`), style definitions (`src/css/input.css`), and functional scripts (`src/js/**/*.js`).
2. **Native ES6 JavaScript Modules:** No high-overhead JS bundler required. Code is logically decoupled into independent modules loaded natively by browsers via `<script type="module">`.
3. **No-Inline Security Hardening (CSP):** Completely eliminated inline `<script>` tags, `<style>` definitions, and inline event handlers (like `onclick="..."` and `onerror="..."`). This ensures full compliance with strict Content Security Policies (CSP) to block Cross-Site Scripting (XSS) pathways.
4. **Local CSS Tree-Shaking:** Automatically scans HTML markup and script contents to build a lightweight, optimized CSS bundle, ensuring lightning-fast load times.
5. **Robust Developer Tooling:** Configured Prettier standards, clear package lifecycle scripts, and Git exclusions.

---

## 📂 Directory Layout

```
Portfolio/
├── assets/
│   └── images/
│       └── profile.jpg          # Static media assets folder
├── src/
│   ├── css/
│   │   └── input.css            # Base Tailwind imports and custom classes
│   └── js/
│       ├── modules/
│       │   ├── avatar.js        # Fallback profile image visual handler
│       │   ├── mobile-menu.js   # Mobile responsive nav menu toggle
│       │   ├── skills.js        # Skills tabs filtering matrix
│       │   ├── terminal.js      # Retro security shell simulation
│       │   ├── modal.js         # Technical project card popups
│       │   └── contact.js       # Form processing & mathematical challenge
│       └── main.js              # Entry Orchestrator
├── dist/                        # Compiled production builds (Git-ignored)
│   └── css/
│       └── main.css             # Minified, compiled, tree-shaken Tailwind CSS
├── .gitignore                   # Version control file exclusions
├── .prettierrc                  # Style and formatting standard rules
├── index.html                   # Sanitized layout template (points to dist/ & src/)
├── package.json                 # Lifecycle scripts and local dev dependencies
├── tailwind.config.js           # Static Tailwind CSS compiler specifications
└── README.md                    # System architectural documentation
```

---

## 🚀 Getting Started

### Prerequisites
You need [Node.js](https://nodejs.org/) installed locally (v18+ recommended).

### 1. Installation
Clone this repository and run the following command to download developer dependencies:
```bash
npm install
```

### 2. Live Development Mode
To start the live development server which automatically watches files, builds CSS, and reloads your browser in real-time, run:
```bash
npm run dev
```

### 3. Production Build
To compile a minified, fully tree-shaken production-grade stylesheet inside `dist/css/main.css`, run:
```bash
npm run build:css
```

---

## 💻 Technical Subsystem Details
*   **Entry orchestrator (`src/js/main.js`):** Coordinates initialization events on `DOMContentLoaded`.
*   **Terminal simulation (`src/js/modules/terminal.js`):** Simulates an SSH command shell supporting query commands (`help`, `status`, `skills`, `projects`, `experience`, `certify`, `clear`).
*   **Anti-Spam Verification (`src/js/modules/contact.js`):** Blocks automated bots using dynamic math addition challenges. Exposes custom Clipboard helper.

---

## 🛡️ Coding Guidelines
1. **Keep it Inline-Free:** Never add direct inline `onclick`, `onkeydown`, or `<script>` tags inside `index.html`. Add clean event handlers in the corresponding JS module under `src/js/modules/` instead.
2. **Enforce Formatting:** Run a formatter before committing to maintain codebase consistency:
   ```json
   {
     "semi": true,
     "singleQuote": false,
     "tabWidth": 2,
     "printWidth": 100
   }
   ```
"# Portfolio" 
