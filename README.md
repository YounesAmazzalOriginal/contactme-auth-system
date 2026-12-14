# ContactMe auth system

A simple user authentication system built with **Next.js**, **TypeScript**, and **PostgreSQL**.

## Features

- User registration (Signup)
- User login
- User logout
- Password hashing with bcrypt
- Authentication using HTTP-only cookies
- PostgreSQL database integration

## Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- PostgreSQL
- Node.js
- bcryptjs

## Project Structure

```text
contactme/
├── app/
│   ├── api/
│   │   └── auth/
│   │       ├── login/
│   │       │   └── route.ts
│   │       ├── signup/
│   │       │   └── route.ts
│   │       └── logout/
│   │           └── route.ts
│   ├── login/
│   │   └── page.tsx
│   ├── signup/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── Nav.tsx
├── lib/
│   └── db.ts
├── .env.local
└── package.json
```

## Installation

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd contactme
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the project root:

```env
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=contactme
DB_PORT=5432
```

5. Create the PostgreSQL database and the `users` table.

6. Start the development server:

```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000).

## What I Learned

- Next.js App Router
- React components and hooks
- TypeScript basics
- API routes and HTTP methods
- Connecting Next.js to PostgreSQL
- SQL queries using the `pg` package
- Password hashing and verification with bcrypt
- Cookies and basic authentication

---

**Author:** Younes Amazzal
