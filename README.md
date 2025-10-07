# MeTube 🎬

**MeTube** is a modern streaming platform built with a monorepo architecture, separating frontend and backend concerns. It leverages cutting-edge tools for performance, scalability, and developer experience.

## 🛠 Tech Stack

- **Frontend**: React (Vite) + TailwindCSS + shadcn/ui
- **Backend**: Hono (Bun runtime) + TRPC
- **Database**: PostgreSQL
- **Auth**: Better Auth
- **Other Tools**: BullMQ (Redis), Nodemailer, Drizzle ORM

## 📁 Project Structure

```
metube/
├── apps/
│ ├── api/                  # Contains the backend API built with the Hono framework running on the Bun runtime.
│ │ ├── .env.example        # Example environment variables for configuring the API.
│ │ ├── package.json
│ │ └── src/
│ │ └── main.ts             # Entry point for the API server.
│ │ └── drizzle/            # Contains database migration files (ignored in .gitignore).
│ └── web-admin/            # Contains the frontend admin dashboard built with React, Vite, and TailwindCSS.
│ ├── package.json
│ ├── README.md
│ ├── src/
│ │ ├── main.tsx            # Entry point for the React application.
│ │ ├── layouts/            # Contains reusable layout components like AuthLayout and AppLayout.
│ │ │ ├── AuthLayout.ts
│ │ │ └── AppLayout.ts
│ │ ├── modules/
│ │ │ └── auth/             # Handles authentication-related routes and pages.
│ │ │ ├── routes.ts         # Defines routes for authentication.
│ │ │ └── pages/            # Contains pages like Login, ForgotPassword, and ResetPassword.
│ │ │   ├── Login.tsx
│ │ │   ├── ForgotPassword.tsx
│ │ │   └── ResetPassword.tsx
│ │ ├── routeTree.gen.ts    # Auto-generated file for routing.
│ │ └── routes/
│ │   └── _root.ts          # Root-level routing configuration.
│ └── index.css             # Global CSS styles for the admin dashboard.
├── packages/
│ ├── ui/                   # Shared UI components used across the project.
│ ├── dto/                  # Data Transfer Objects for consistent data structures between the frontend and backend.
│ └── utils/                # Shared utility functions for common operations.
├── .gitignore
├── package.json
└── bunfig.toml (ignored in .gitignore)
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/metube.git
cd metube
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file inside `apps/api/`:

```env
# App settings
NODE_ENV=development
APP_PORT=8000
API_PREFIX=/api/v1
RATE_LIMIT=10
RATE_LIMIT_TTL=60

# PostgreSQL
DATABASE_URL=postgres://postgres:password@localhost:5432/metube

# JWT & Secrets
BETTER_AUTH_SECRET=sYX8d2wY2CXm6uIsHK0I9ZaUy021I6ex

# Mail (Gmail)
MAIL_SERVICE=gmail
MAIL_USER=your-email@gmail.com
MAIL_PASS=your-app-password
MAIL_FROM=your-email@gmail.com
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587

# Redis
REDIS_URL=redis://localhost:6379
```

### 4. Run the application

```bash
# Start API server
bun run api:dev

# Start admin dashboard
bun run admin:dev
```

## 📦 Available Scripts

| Command               | Description                     |
| --------------------- | ------------------------------- |
| `bun run api:dev`     | Run Hono API server (dev mode)  |
| `bun run admin:dev`   | Run React admin dashboard       |
| `bun run api:lint`    | Lint API code with ESLint       |
| `bun run api:format`  | Format API code using Prettier  |
| `bun run db:push`     | Push Drizzle schema to database |
| `bun run db:generate` | Generate Drizzle client         |
| `bun run db:studio`   | Launch Drizzle Studio           |
| `bun run db:pull`     | Pull schema from database       |
| `bun run db:seed`     | Seed the database               |
| `bun run api:test`    | Run API unit tests              |

## DBML with PostgreSQL Schema Management

This project demonstrates how to use DBML to manage and visualize PostgreSQL database schemas. It integrates several tools for managing SQL schemas and generating DBML diagrams.

### Tools Used

- **DBML CLI**: A tool to convert SQL schemas into DBML format for easier visualization.
- **PostgreSQL**: Database system used in this example.
- **dbdiagram.io**: An online tool for visualizing DBML schemas.

### Setup

#### Step 1: Install Dependencies

To install the required tools, run the following command to install the `@dbml/cli` globally:

```bash
    bun add -g @dbml/cli

### Step 2: Generate Full SQL Schema

    cat apps/api/drizzle/*.sql > full-schema.sql

### Step 3: Convert SQL to DBML

    sql2dbml --postgres full-schema.sql -o schema.dbml
```

## 📄 License

This project is licensed under the MIT License.
