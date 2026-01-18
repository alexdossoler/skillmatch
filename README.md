# SkillMatch - Skill-to-Income Marketplace

Turn your skills into income. The marketplace that matches your unique skills to paid opportunities in real-time.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Clerk account (for authentication)

### Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your:
   - `DATABASE_URL` - PostgreSQL connection string
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - From Clerk dashboard
   - `CLERK_SECRET_KEY` - From Clerk dashboard

3. **Set up the database**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Database | PostgreSQL + Prisma ORM |
| Auth | Clerk |
| Styling | Tailwind CSS |
| UI Components | Radix UI + shadcn/ui |
| Icons | Lucide React |

## 📁 Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   │   ├── gigs/         # Gig CRUD endpoints
│   │   ├── skills/       # Skills endpoints
│   │   └── user/         # User endpoints
│   ├── dashboard/        # Protected dashboard pages
│   ├── gigs/             # Gig browsing & posting
│   ├── sign-in/          # Auth pages
│   ├── sign-up/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/
│   └── ui/               # Reusable UI components
├── lib/
│   ├── db.ts             # Prisma client
│   └── utils.ts          # Utility functions
└── middleware.ts         # Clerk auth middleware
prisma/
├── schema.prisma         # Database schema
└── seed.ts               # Seed data
```

## 🗄️ Database Schema

### Core Models

- **User** - User profiles with skills, ratings, earnings
- **Skill** - Categorized skills (50+ across 8 categories)
- **Gig** - Posted jobs with budget, location, status
- **Application** - User applications to gigs
- **Review** - Ratings and feedback
- **Message/Conversation** - In-app messaging

## 🔑 Key Features

### MVP Features (Implemented)
- [x] User authentication (Clerk)
- [x] Landing page with value props
- [x] Browse gigs with filters
- [x] Post new gigs
- [x] Gig detail pages
- [x] User dashboard
- [x] Skill categories (seeded)
- [x] Application system (API)
- [x] Responsive design

### Coming Soon
- [ ] Skill profile management
- [ ] Real-time messaging
- [ ] Stripe Connect payments
- [ ] Review system
- [ ] Search & advanced filters
- [ ] Email notifications
- [ ] Mobile app

## 🛠️ API Endpoints

### Gigs
- `GET /api/gigs` - List all open gigs
- `POST /api/gigs` - Create a new gig
- `GET /api/gigs/[id]` - Get gig details
- `PATCH /api/gigs/[id]` - Update a gig
- `DELETE /api/gigs/[id]` - Delete a gig
- `POST /api/gigs/[id]/apply` - Apply to a gig

### Skills
- `GET /api/skills` - Get all skill categories

### User
- `GET /api/user` - Get current user profile
- `PATCH /api/user` - Update user profile

## 🎨 Design System

Using shadcn/ui with custom primary color (purple). Components include:
- Button, Input, Textarea, Label
- Card, Badge, Avatar
- Select, Dialog, Dropdown

## 📝 License

MIT

---

Built with ❤️ for the billion-dollar app brainstorm.
