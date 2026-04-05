# Hult Prize — College Chapter Website

A full-stack **Next.js 15 + MongoDB** website for the Hult Prize College Chapter, styled in black & pink.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: MongoDB via Mongoose
- **Styling**: Tailwind CSS v4 + custom CSS variables
- **Auth**: JWT via `jose` (cookie-based sessions)
- **Fonts**: Playfair Display + DM Sans

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
Edit `.env.local`:
```
MONGODB_URI=mongodb://localhost:27017/hult-prize
SESSION_SECRET=change-this-to-a-random-secret
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-secure-password
```

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## Pages
| Route | Description |
|-------|-------------|
| `/` | Home — hero, stats, events preview, CTA |
| `/about` | About — mission, vision, what is Hult Prize |
| `/events` | Events — upcoming & past events |
| `/team` | Team — member cards with roles |
| `/blog` | Blog — published posts |
| `/contact` | Contact & join form |
| `/admin` | Admin dashboard (login required) |

## Admin Panel
Go to `/admin` and log in with the credentials from `.env.local`.

From the admin panel you can:
- **Add / delete events** with date, type, location
- **Add / delete team members** with role, bio, social links

## API Routes
| Method | Endpoint | Auth |
|--------|----------|------|
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Public |
| GET | `/api/events` | Public |
| POST | `/api/events` | Admin |
| PUT/DELETE | `/api/events/[id]` | Admin |
| GET | `/api/team` | Public |
| POST | `/api/team` | Admin |
| PUT/DELETE | `/api/team/[id]` | Admin |
| POST | `/api/contact` | Public |

## Deployment
Deploy easily on [Vercel](https://vercel.com) — set the environment variables in the Vercel dashboard.

For MongoDB in production, use [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier available).
