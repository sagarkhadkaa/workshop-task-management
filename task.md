Create a Basic Task Management App with React (Vite), Firebase, and Tailwind CSS v4 (Using @tailwindcss/vite Plugin)

You are an expert React and Firebase developer tasked with creating a basic task management app for a beginner workshop. The app should allow users to sign up, log in, log out, and manage personal tasks (create, read, update, delete). Use React (with hooks and functional components) via Vite for the frontend, Firebase Authentication (Email/Password) for user auth, and Firestore for storing tasks. Each task should have a title (string) and completed status (boolean). Use React Router for navigation between /login, /signup, and / (protected task list page). Style minimally with Tailwind CSS version 4, integrated using the @tailwindcss/vite plugin, focusing on functionality.

Provide a complete React app with all necessary code files, incorporating the specific Tailwind CSS v4 setup steps provided below, structured as follows:

Project Setup:

Create a React app with Vite: npm create vite@latest task-manager -- --template react and cd task-manager.

Install dependencies: npm install firebase react-router-dom.

Install Tailwind CSS v4 and Vite plugin: npm install -D tailwindcss @tailwindcss/vite.

Configure Tailwind CSS:

Run npx tailwindcss init -p to generate tailwind.config.js and postcss.config.js.

Update tailwind.config.js to include content: ['./src/**/*.{js,jsx}'].

Create src/style.css with @import "tailwindcss";.

Update vite.config.js to include the @tailwindcss/vite plugin.

Import style.css in src/main.jsx.

Explain: Vite is a modern build tool for faster development; Tailwind CSS v4 is integrated via the @tailwindcss/vite plugin for seamless styling.

Firebase Setup:

Initialize Firebase in src/firebase.js using modular syntax (firebase/firestore, firebase/auth).

Assume a Firebase project named "task-manager-app" with Email/Password auth enabled and Firestore in test mode (allow read, write: if true;).

Provide a placeholder Firebase config object; instruct to replace with actual config from Firebase console (found in Project Settings).

App Structure:

Files:

src/main.jsx: Wrap app in BrowserRouter for React Router and import style.css.

src/App.jsx: Define routes for /login, /signup, / (protected task list).

src/context/AuthContext.js: Create AuthContext with useAuth hook for auth state (signup, login, logout).

src/components/PrivateRoute.jsx: Protect task list page, redirect to /login if unauthenticated.

src/components/Login.jsx: Form for email/password login.

src/components/Signup.jsx: Form for email/password signup.

src/components/Tasks.jsx: Task list with form to add tasks, checkboxes to toggle completion, and delete buttons.

src/style.css: Tailwind CSS import (@import "tailwindcss";).

vite.config.js: Configure @tailwindcss/vite plugin.

tailwind.config.js: Tailwind configuration.

index.html: Include <link href="/src/style.css" rel="stylesheet"> in <head>.

Functionality:

Auth: Implement signup, login, logout using Firebase Auth. Use useContext for auth state management.

Tasks: Implement CRUD operations (add, fetch, update, delete) using Firestore and hooks (useState, useEffect).

UI: Simple form for adding tasks, list tasks with checkboxes and delete buttons.

Styling: Use Tailwind CSS v4 classes for minimal, clean styling (e.g., flexbox, basic spacing, buttons).

Routing: Use React Router (react-router-dom) to navigate between pages; protect task list with PrivateRoute.

Output:

Provide full code for each file listed above, including:

vite.config.js with @tailwindcss/vite plugin:

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
plugins: [
tailwindcss(),
],
})

src/style.css with @import "tailwindcss";.

tailwind.config.js with content: ['./src/**/*.{js,jsx}'].

Include comments explaining key logic (e.g., Firebase queries, hooks, routing, Tailwind setup).

Ensure code is beginner-friendly, using modern JS and JSX (no React.createElement).

Avoid <form> onSubmit due to sandbox restrictions; use button onClick for form handling.

Use className for JSX attributes.

Ensure compatibility with Vite’s file structure (e.g., .jsx extensions, src/main.jsx as entry point).

Running and Testing:

Include commands: npm install, npm run dev (Vite’s development server).

Provide brief testing instructions (e.g., test signup, login, task CRUD operations).

Note common issues (e.g., Firebase config errors, security rules, Tailwind not applying) and fixes (e.g., ensure Firestore rules allow read/write, verify tailwind.config.js content paths, check style.css import).

Notes:

Use modular Firebase SDK (e.g., import { getFirestore } from 'firebase/firestore').

Keep code simple, avoiding advanced concepts beyond hooks and basic routing.

Ensure all code is functional with no syntax errors.

Use Tailwind CSS v4 via @tailwindcss/vite plugin (installed as tailwindcss@next for alpha version).

Note that Tailwind CSS v4 is in alpha; if issues arise, suggest falling back to stable tailwindcss@latest.

Optionally, mention Firebase Hosting deployment briefly (e.g., npm install -g firebase-tools, firebase init hosting).
