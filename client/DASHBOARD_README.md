# Smart Mark Dashboard

A modern, responsive bookmark management dashboard built with Next.js 16, Tailwind CSS, and Supabase.

## ✨ Features

### 🎨 UI/UX
- **Clean, Modern Design**: Premium glassmorphism effects with soft shadows and rounded cards
- **Responsive Layout**: Optimized for mobile, tablet, and desktop
- **Smooth Animations**: Micro-interactions on hover, loading states, and transitions
- **Dark Theme**: Beautiful gradient backgrounds with ambient blur effects

### 🔐 Authentication
- **Google OAuth**: Secure login via Supabase Auth
- **Protected Routes**: Automatic redirect to login if not authenticated
- **User Profile**: Display user avatar, name, and email in navbar

### 📚 Bookmark Management
- **Add Bookmarks**: Form with URL and title fields
- **Real-time Validation**: Instant feedback on form errors
- **URL Validation**: Ensures valid URLs are entered
- **Delete Bookmarks**: Confirmation dialog before deletion
- **Bookmark Count**: Live count display

### ⚡ Real-time Features
- **Supabase Realtime**: Instant sync across browser tabs
- **Optimistic Updates**: Immediate UI feedback before server confirmation
- **Live Sync**: Changes appear instantly in all open tabs

### 🎯 User Experience
- **Loading Skeletons**: Smooth loading states while fetching data
- **Empty State**: Friendly message when no bookmarks exist
- **Relative Timestamps**: Human-readable time (e.g., "2 hours ago")
- **Domain Display**: Shows clean domain names from URLs
- **External Link Icons**: Visual indicators for external links

## 🏗️ Architecture

### Component Structure

```
client/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard page
│   ├── login/
│   │   └── page.tsx          # Login page
│   └── layout.tsx            # Root layout
├── components/
│   ├── Navbar.tsx            # Sticky navigation bar
│   ├── AddBookmarkForm.tsx   # Bookmark creation form
│   ├── BookmarkCard.tsx      # Individual bookmark display
│   ├── LoadingSkeleton.tsx   # Loading state component
│   └── EmptyState.tsx        # Empty state UI
├── lib/
│   ├── supabase.ts           # Server-side Supabase client
│   ├── supabase-browser.ts   # Client-side Supabase client
│   └── date-utils.ts         # Date formatting utilities
└── types/
    └── bookmark.ts           # TypeScript type definitions
```

### Key Technologies

- **Next.js 16**: App Router with Server Components
- **TypeScript**: Full type safety
- **Tailwind CSS 4**: Utility-first styling
- **Supabase**: Backend-as-a-Service
  - Authentication (Google OAuth)
  - PostgreSQL Database
  - Realtime subscriptions
  - Row Level Security (RLS)

## 🚀 Getting Started

### Prerequisites

1. Node.js 18+ installed
2. Supabase account and project created
3. Google OAuth credentials configured in Supabase

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env` file with:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Set up the database**:
   Follow the instructions in `DATABASE_SETUP.md` to create the bookmarks table and enable Realtime.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open the app**:
   Navigate to `http://localhost:3000/login`

## 📊 Database Schema

### bookmarks table

| Column      | Type         | Description                    |
|-------------|--------------|--------------------------------|
| id          | UUID         | Primary key                    |
| user_id     | UUID         | Foreign key to auth.users      |
| title       | TEXT         | Bookmark title                 |
| url         | TEXT         | Bookmark URL                   |
| created_at  | TIMESTAMPTZ  | Creation timestamp             |
| updated_at  | TIMESTAMPTZ  | Last update timestamp          |

### Security

- **Row Level Security (RLS)** enabled
- Users can only access their own bookmarks
- Policies enforce user isolation at the database level

## 🔄 Real-time Sync

The dashboard uses Supabase Realtime to sync bookmarks across tabs:

1. **Subscribe to changes**: Listens for INSERT, UPDATE, DELETE events
2. **Instant updates**: Changes appear immediately in all open tabs
3. **User-specific**: Only syncs bookmarks for the authenticated user

```typescript
const channel = supabase
  .channel("bookmarks-changes")
  .on("postgres_changes", {
    event: "*",
    schema: "public",
    table: "bookmarks",
    filter: `user_id=eq.${user.id}`,
  }, handleChange)
  .subscribe();
```

## 🎨 Design System

### Colors

- **Primary**: Indigo (500-600)
- **Secondary**: Purple (500-600)
- **Accent**: Cyan (400)
- **Background**: Slate (900-950)
- **Text**: White / Slate (300-500)

### Spacing

- **Container**: max-w-7xl with responsive padding
- **Cards**: p-5 to p-6
- **Gaps**: gap-4 for grids, gap-2/3 for inline elements

### Animations

- **Hover effects**: scale-[1.02], color transitions
- **Loading states**: spin, pulse
- **Micro-interactions**: shimmer, fade-in

## 🧪 Testing Real-time Sync

1. Open the dashboard in two browser tabs
2. Add a bookmark in one tab
3. Watch it appear instantly in the other tab
4. Delete a bookmark in one tab
5. See it disappear in the other tab

## 🔧 Customization

### Adding New Fields

1. Update the database schema
2. Modify `types/bookmark.ts`
3. Update `AddBookmarkForm.tsx` to include new fields
4. Update `BookmarkCard.tsx` to display new fields

### Styling

All components use Tailwind CSS. Modify classes directly in component files or extend the theme in `tailwind.config.ts`.

## 📝 Best Practices

1. **Type Safety**: All components use TypeScript interfaces
2. **Error Handling**: Try-catch blocks with user feedback
3. **Optimistic Updates**: Immediate UI feedback with rollback on error
4. **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
5. **Performance**: Lazy loading, memoization where needed
6. **Security**: RLS policies, input validation

## 🐛 Troubleshooting

### Bookmarks not loading
- Check browser console for errors
- Verify Supabase credentials in `.env`
- Ensure RLS policies are correctly set up

### Realtime not working
- Enable Realtime for the bookmarks table in Supabase dashboard
- Check WebSocket connection in browser DevTools

### Authentication issues
- Verify Google OAuth is configured in Supabase
- Check redirect URLs match your application URL

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)

## 🎯 Future Enhancements

- [ ] Search and filter bookmarks
- [ ] Categories/tags for organization
- [ ] Bookmark folders
- [ ] Import/export functionality
- [ ] Browser extension
- [ ] Bookmark previews/screenshots
- [ ] Sharing capabilities
- [ ] Dark/light theme toggle

## 📄 License

This project is part of the Smart Mark application.
