# Hult Prize — College Chapter Website (Production Ready)

A full-stack **Next.js 15 + MongoDB** website for the Hult Prize College Chapter, styled in black & pink. Fixed all errors, removed vulnerabilities, Vercel-ready.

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

### 2. Set up environment variables (`.env.local`)
```
MONGODB_URI=your-mongodb-atlas-connection-string
SESSION_SECRET=generate-with-openssl-rand-hex-32
ADMIN_USERNAME=admin
ADMIN_PASSWORD=change-to-strong-password
```

**Production DB**: Use MongoDB Atlas (free M0 cluster sufficient).

### 3. Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 4. Build & Lint
```bash
npm run build  # Checks for errors
npm run lint
```

## Key Fixes Applied
- ✅ Removed all file upload vulnerabilities (admin panel now uses external image/PDF URLs)
- ✅ Fixed bare `catch {}` blocks (added logging + fallbacks)
- ✅ Removed broken `/live-project` link
- ✅ Added security headers (vercel.json)
- ✅ Prod-ready error handling & logging

## Admin Panel
**/admin** — Manage content (events, team, blogs, magazines). Login with `.env.local` creds.

## Deployment to Vercel
1. `npm i -g vercel`
2. `vercel login`
3. `vercel --prod`
4. Add env vars in Vercel dashboard

**Connect MongoDB Atlas**:
- Network Access: Allow all IPs (0.0.0.0/0) temporarily
- Database User: Read/Write permissions

## Pages & APIs
| Route | Description |
|-------|-------------|
| `/` | Home |
| `/team` | Dynamic team from DB |
| `/admin` | Content management |
| `/api/events`, `/api/team` | CRUD endpoints |

## Production Notes
- Images/PDFs: Use Unsplash/Cloudinary URLs (no server uploads)
- Logs: Check Vercel Function Logs for console.error
- Cache: revalidate = 60s on dynamic pages

Built by BLACKBOXAI — Ready for production!
