# QuickNote

A modern, full-stack note-taking application built with Next.js 16, featuring user authentication, real-time updates, and a beautiful UI.

## 📸 Screenshots

![Landing Page](https://quicknote-chi.vercel.app/screenshots/screenshot-landing.png)

```carousel
![Landing Page](https://quicknote-chi.vercel.app/screenshots/screenshot-landing.png)
<!-- slide -->
![Sign In](https://quicknote-chi.vercel.app/screenshots/screenshot-signin.png)
<!-- slide -->
![Dashboard](https://quicknote-chi.vercel.app/screenshots/screenshot-dashboard.png)
<!-- slide -->
![Edit Note](https://quicknote-chi.vercel.app/screenshots/screenshot-edit.png)
<!-- slide -->
![Delete Confirmation](https://quicknote-chi.vercel.app/screenshots/screenshot-delete.png)
```

## ✨ Features

- **User Authentication** - Secure authentication powered by Clerk
- **Note Management** - Create, read, update, and delete notes
- **Rich Text Support** - Full markdown and rich text editing capabilities
- **Responsive Design** - Beautiful UI that works on all devices
- **Dark Mode** - Built-in theme switching with next-themes
- **Database Persistence** - PostgreSQL database with Prisma ORM
- **Type Safety** - Full TypeScript support throughout the application
- **Form Validation** - Robust form handling with React Hook Form and Zod

## 🚀 Tech Stack

### Frontend

- **Framework:** [Next.js 16](https://nextjs.org/) with App Router
- **UI Components:** [Radix UI](https://www.radix-ui.com/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Theme:** [next-themes](https://github.com/pacocoursey/next-themes)
- **Notifications:** [Sonner](https://sonner.emilkowal.ski/)

### Backend

- **Database:** PostgreSQL
- **ORM:** [Prisma](https://www.prisma.io/)
- **Authentication:** [Clerk](https://clerk.com/)
- **Validation:** [Zod](https://zod.dev/)
- **Forms:** [React Hook Form](https://react-hook-form.com/)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 20.x or higher
- npm, yarn, pnpm, or bun
- PostgreSQL database
- Clerk account for authentication

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd quicknote
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/quicknote"

   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   ```

4. **Set up the database**

   ```bash
   # Generate Prisma Client
   npx prisma generate

   # Run database migrations
   npx prisma db push

   # (Optional) Open Prisma Studio to view your data
   npx prisma studio
   ```

## 🚀 Getting Started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📁 Project Structure

```
quicknote/
├── app/                    # Next.js App Router
│   ├── (dashboard)/       # Dashboard routes
│   ├── actions/           # Server actions
│   ├── sign-in/          # Authentication pages
│   └── layout.tsx        # Root layout
├── components/            # React components
├── lib/                  # Utility functions
├── prisma/               # Database schema and migrations
│   └── schema.prisma     # Prisma schema
├── public/               # Static assets
└── package.json          # Dependencies
```

## 🗄️ Database Schema

The application uses two main models:

- **User** - Stores user information (synced with Clerk)
- **Note** - Stores note data with user relationships

See `prisma/schema.prisma` for the complete schema.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Deploy to Vercel

The easiest way to deploy QuickNote is using the [Vercel Platform](https://vercel.com):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository to Vercel
3. Configure your environment variables
4. Deploy!

Make sure to add all required environment variables in your Vercel project settings.

For more details, check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📝 License

This project is private and not licensed for public use.

## 🤝 Contributing

This is a personal project. If you'd like to contribute, please reach out to the repository owner.

---

Built with ❤️ using Next.js and modern web technologies.
