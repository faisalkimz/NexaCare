# Run this in Supabase SQL Editor
# Dashboard → SQL Editor → New query → paste → Run

```sql
-- ────────────────────────────────────────────────────────────────────────────
-- user_addresses table
-- ────────────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.user_addresses (
  id            uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  label         text NOT NULL DEFAULT 'Home',
  icon          text NOT NULL DEFAULT 'home-outline',
  name          text NOT NULL DEFAULT '',
  street        text NOT NULL DEFAULT '',
  city          text NOT NULL DEFAULT '',
  region        text NOT NULL DEFAULT '',
  country       text NOT NULL DEFAULT '',
  postal_code   text NOT NULL DEFAULT '',
  note          text NOT NULL DEFAULT '',
  latitude      double precision,
  longitude     double precision,
  is_selected   boolean NOT NULL DEFAULT false,
  created_at    timestamptz DEFAULT now() NOT NULL,
  updated_at    timestamptz DEFAULT now() NOT NULL
);

-- Index for fast user lookups
CREATE INDEX IF NOT EXISTS idx_user_addresses_user_id ON public.user_addresses(user_id);

-- ─── Row Level Security ───────────────────────────────────────────────────────
ALTER TABLE public.user_addresses ENABLE ROW LEVEL SECURITY;

-- Users can only see/manage their own addresses
CREATE POLICY "Users manage their own addresses"
  ON public.user_addresses
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Auto-update updated_at on changes ───────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_address_updated ON public.user_addresses;
CREATE TRIGGER on_address_updated
  BEFORE UPDATE ON public.user_addresses
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
```
