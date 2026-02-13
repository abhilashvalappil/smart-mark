# Supabase Database Setup for Smart Mark

## Required Table: bookmarks

You need to create a `bookmarks` table in your Supabase database. Follow these steps:

### 1. Go to Supabase SQL Editor

Navigate to your Supabase project dashboard → SQL Editor

### 2. Run this SQL script:

```sql
-- Create bookmarks table
CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON public.bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_created_at ON public.bookmarks(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Users can only see their own bookmarks
CREATE POLICY "Users can view their own bookmarks"
    ON public.bookmarks
    FOR SELECT
    USING (auth.uid() = user_id);

-- Users can insert their own bookmarks
CREATE POLICY "Users can insert their own bookmarks"
    ON public.bookmarks
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Users can update their own bookmarks
CREATE POLICY "Users can update their own bookmarks"
    ON public.bookmarks
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Users can delete their own bookmarks
CREATE POLICY "Users can delete their own bookmarks"
    ON public.bookmarks
    FOR DELETE
    USING (auth.uid() = user_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_bookmarks_updated_at
    BEFORE UPDATE ON public.bookmarks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
```

### 3. Enable Realtime (Important!)

After creating the table, you need to enable Realtime for the bookmarks table:

1. Go to **Database** → **Replication** in your Supabase dashboard
2. Find the `bookmarks` table in the list
3. Toggle **Enable Realtime** to ON

This enables instant synchronization across browser tabs!

### 4. Verify Setup

Run this query to verify the table was created correctly:

```sql
SELECT * FROM public.bookmarks LIMIT 1;
```

## OAuth Configuration

Make sure Google OAuth is properly configured in your Supabase project:

1. Go to **Authentication** → **Providers**
2. Enable **Google** provider
3. Add your Google OAuth credentials (Client ID and Client Secret)
4. Add authorized redirect URLs:
   - `http://localhost:3000/dashboard` (for development)
   - Your production URL (when deployed)

## Environment Variables

Ensure your `.env` file has the correct Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Testing the Setup

1. Start your development server: `npm run dev`
2. Navigate to `http://localhost:3000/login`
3. Sign in with Google
4. You should be redirected to the dashboard
5. Try adding, viewing, and deleting bookmarks
6. Open the app in multiple tabs to see real-time sync in action!

## Troubleshooting

### Bookmarks not appearing
- Check if RLS policies are correctly set up
- Verify the user is authenticated (check browser console)
- Check Supabase logs for any errors

### Realtime not working
- Ensure Realtime is enabled for the bookmarks table in Supabase dashboard
- Check browser console for WebSocket connection errors
- Verify your Supabase URL and anon key are correct

### Authentication issues
- Verify Google OAuth is properly configured
- Check that redirect URLs match your application URLs
- Ensure the Supabase anon key has the correct permissions
