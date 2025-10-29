# HoneyDo - Household Task Manager for Couples

A mobile-first task management app designed for couples to collaboratively manage shared household responsibilities, track contribution balance, and celebrate completed tasks together.

## Features

### MVP (Current Version)

- **Dashboard**: Personalized home screen with task overview
- **Quick Win**: Smart recommendation of the easiest task to complete
- **Needs Attention**: Urgent and overdue tasks highlighted
- **Task Management**: Create, view, edit, and complete tasks
- **Categories**: Organized by Household, Health, Financial, and Family
- **Task Filtering**: Filter by status, category, and assignee
- **Insights**: View stats on task distribution and completion rates
- **Settings**: Manage profile and household settings

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data**: JSON-based mock data (ready for Supabase integration)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd honey-do-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
honey-do-app/
├── app/
│   ├── page.tsx                 # Home dashboard
│   ├── tasks/
│   │   ├── page.tsx            # All tasks list
│   │   ├── new/page.tsx        # Create new task
│   │   └── [id]/page.tsx       # Task detail (to be implemented)
│   ├── category/
│   │   └── [slug]/page.tsx     # Category filtered tasks
│   ├── insights/page.tsx        # Stats and insights
│   ├── settings/page.tsx        # User settings
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── lib/
│   ├── types.ts                # TypeScript type definitions
│   ├── data.ts                 # Mock data
│   └── utils.ts                # Utility functions
├── public/                      # Static assets
└── package.json
```

## Data Model

### User
- ID, display name, household ID, email

### Household
- ID, name, created date

### Task
- ID, household ID, title, category
- Assigned to (user ID or null for joint)
- Created by, completed by
- Status (pending/completed)
- Deadline, estimated time, notes
- Timestamps (created, updated, completed)

### Categories
- Household 🏠
- Health 🏥
- Financial 💰
- Family 👨‍👩‍👦

## Future Enhancements

### Phase 2
- Voice input for task creation
- Photo attachments
- Push notifications
- Recurring tasks
- Task templates
- More than 2 users per household

### Phase 3
- Native mobile apps (iOS/Android)
- AI-powered task suggestions
- Calendar integration
- Advanced gamification
- Social sharing

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding Supabase (Next Step)

1. Install Supabase client:
```bash
npm install @supabase/supabase-js
```

2. Create Supabase project at [supabase.com](https://supabase.com)

3. Set up environment variables:
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

4. Replace mock data in `lib/data.ts` with Supabase queries

## Deployment

### Deploy to Vercel

1. Push code to GitHub

2. Import project in Vercel dashboard

3. Configure environment variables (when Supabase is added)

4. Deploy!

The app will be live at `your-app.vercel.app`

## Design Philosophy

- **Mobile-First**: Optimized for 390px phone screens
- **Clean & Simple**: Minimal cognitive load
- **Celebratory**: Positive reinforcement for completions
- **Partnership-Focused**: Equal visibility for both partners

## Color Palette

- Primary Gradient: Purple (#667eea to #764ba2)
- Urgent/Danger: Red (#ff6b6b)
- Success: Green (#4caf50)
- Background: Light gray (#f8f9fa)
- Cards: White (#ffffff)

## Contributing

This is an MVP project. Contributions, issues, and feature requests are welcome!

## License

MIT

## Contact

Built with ❤️ for couples managing their homes together
