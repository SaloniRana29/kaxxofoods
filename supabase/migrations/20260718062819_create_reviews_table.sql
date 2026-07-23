/*
# Create reviews table for KAXXO product reviews

1. New Tables
- `reviews`
  - `id` (uuid, primary key)
  - `product_id` (text, not null) — references product slug (e.g. "coriander-powder")
  - `name` (text, not null) — reviewer display name
  - `city` (text, nullable) — reviewer city
  - `rating` (int, not null, 1-5) — star rating
  - `comment` (text, not null) — review text
  - `approved` (boolean, default true) — whether the review is visible on the site
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `reviews`.
- SELECT: public (anon + authenticated) can read approved reviews so visitors see them.
- INSERT: public (anon + authenticated) can submit reviews (no sign-in required).
- UPDATE/DELETE: restricted to authenticated (admin moderation use).
3. Indexes
- Index on `product_id` for fast product lookups.
- Index on `approved` for filtering visible reviews.
*/

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id text NOT NULL,
  name text NOT NULL,
  city text,
  rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  approved boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_approved_reviews" ON reviews;
CREATE POLICY "public_read_approved_reviews" ON reviews
  FOR SELECT TO anon, authenticated
  USING (approved = true);

DROP POLICY IF EXISTS "public_insert_reviews" ON reviews;
CREATE POLICY "public_insert_reviews" ON reviews
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_update_reviews" ON reviews;
CREATE POLICY "authenticated_update_reviews" ON reviews
  FOR UPDATE TO authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "authenticated_delete_reviews" ON reviews;
CREATE POLICY "authenticated_delete_reviews" ON reviews
  FOR DELETE TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_reviews_product_id ON reviews (product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_approved ON reviews (approved);
