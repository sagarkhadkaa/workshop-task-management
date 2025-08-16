# Task Management App

This is a basic task management application built with React, Vite, Firebase, and Tailwind CSS v4. The app allows users to sign up, log in, log out, and manage their personal tasks.

## Project Structure

```
task-management-app
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── .env.example
└── src
    ├── main.jsx
    ├── App.jsx
    ├── firebase.js
    ├── style.css
    ├── context
    │   └── AuthContext.js
    └── components
        ├── PrivateRoute.jsx
        ├── Login.jsx
        ├── Signup.jsx
        └── Tasks.jsx
```

## Setup Instructions

1. **Clone the repository** or download the project files.
2. **Navigate to the project directory**:
   ```bash
   cd task-management-app
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Configure Firebase**:
   - Create a Firebase project and enable Email/Password authentication.
   - Replace the placeholder values in `.env.example` with your Firebase configuration and rename it to `.env`.

5. **Run the development server**:
   ```bash
   npm run dev
   ```

## Usage

- Visit `/signup` to create a new account.
- Visit `/login` to log in to your account.
- Once logged in, you can manage your tasks on the main page.

## Features

- User authentication using Firebase.
- CRUD operations for tasks (Create, Read, Update, Delete).
- Protected routes to ensure only authenticated users can access the task list.

## Notes

- Ensure that Firestore rules allow read/write access during development.
- Tailwind CSS v4 is integrated for styling. If you encounter issues, verify the Tailwind configuration.

## Common Issues

- **Firebase config errors**: Double-check your `.env` file for correct Firebase configuration.
- **Tailwind not applying**: Ensure that the paths in `tailwind.config.js` are correct and that `style.css` is imported in `main.jsx`.

## Deployment

For deployment, consider using Firebase Hosting. You can install Firebase CLI and initialize hosting with the following commands:

```bash
npm install -g firebase-tools
firebase init hosting
```

Follow the prompts to set up hosting for your project.