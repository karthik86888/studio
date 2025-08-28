
# Arcadia - A Next.js Anime Social Platform

This is a Next.js starter project built in Firebase Studio, creating a social platform for anime fans called "Arcadia".

## Getting Started with VS Code

Here’s how to set up and run this project locally using Visual Studio Code.

### 1. Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18 or higher) installed on your computer. This will also install `npm` (Node Package Manager).

### 2. Project Setup

1.  **Install Dependencies**: Open the built-in terminal in VS Code and run the following command to install the necessary packages:
    ```bash
    npm install
    ```

2.  **Set Up Environment Variables**: This project uses Supabase for the database, authentication, and storage.
    *   Create a new file in the project's root directory called `.env.local`.
    *   Add your Supabase project credentials to this file. You can find these in your Supabase Dashboard under `Settings` > `API`.

    ```env
    # .env.local
    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
    ```

### 3. Running the Development Server

Once setup is complete, run the following command in the terminal to start the app:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

### 4. Recommended VS Code Extensions

For an enhanced development experience, consider installing these extensions:

*   **ESLint**: Integrates ESLint into VS Code to find and fix coding issues.
*   **Prettier - Code formatter**: An opinionated code formatter that ensures consistent style.
*   **Tailwind CSS IntelliSense**: Provides advanced features like autocomplete, syntax highlighting, and linting for Tailwind CSS.
