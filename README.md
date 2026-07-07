# MockIn AI - Full Stack AI Mock Interview App

MockIn AI is an AI-powered mock interview application designed to help developers practice technical and behavioral questions in an interactive environment. It generates custom interview questions based on job description, role, and years of experience, and provides real-time feedback with grading out of 10.

---

## Architecture

This project is built using the **PERN** stack:
- **Frontend**: React + Vite (Single Page Application)
- **Backend**: Node.js + Express
- **Database**: PostgreSQL (Neon Serverless + Drizzle ORM)
- **Authentication**: Clerk React
- **AI Core**: Gemini AI API

---

## Project Structure

```text
├── index.html            # Vite entry HTML
├── vite.config.js        # Vite config with dev API proxy
├── package.json          # Unified script and dependency manager
├── postcss.config.js     # PostCSS loader configuration
├── tailwind.config.js    # Tailwind scanner configuration
├── src/                  # React client codebase
│   ├── components/       # Reusable layout and Shadcn UI components
│   ├── pages/            # Page routing components
│   └── lib/              # Client utilities
└── server/               # Express backend codebase
    ├── server.js         # Backend Express entry point
    ├── db/               # PostgreSQL schema & connection setup
    └── utils/            # Generative AI (Gemini) configuration
```

---

## Getting Started

### 1. Install Dependencies

In the root directory of the project, run:
```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory. Add the following variables:

```env
# Clerk Authentication (Required on Frontend)
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

# Neon Database URL (Required on Backend)
DRIZZLE_DB_URL=your_postgresql_neon_connection_string

# Gemini API Key (Required on Backend)
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Database Migration (Optional)

To sync the schema with your PostgreSQL database:
```bash
npm run db:push
```

To open Drizzle Studio for database exploration:
```bash
npm run db:studio
```

### 4. Run the Project

To start both the React frontend dev server and the Express backend concurrently:
```bash
npm run dev
```

- **Frontend**: Runs on [http://localhost:3000](http://localhost:3000)
- **Backend**: Runs on [http://localhost:5001](http://localhost:5001)

### 5. Build for Production

To build the client bundle for production:
```bash
npm run build:client
```
