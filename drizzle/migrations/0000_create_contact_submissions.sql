CREATE TABLE public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (btrim(name) <> '' AND length(name) <= 100),
  email TEXT NOT NULL CHECK (btrim(email) <> '' AND length(email) <= 255),
  type TEXT NOT NULL CHECK (btrim(type) <> '' AND length(type) <= 60),
  message TEXT NOT NULL CHECK (length(message) >= 10 AND length(message) <= 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.contact_submissions TO anon;
GRANT ALL ON public.contact_submissions TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "contact_submissions_insert_only"
ON public.contact_submissions
FOR INSERT
TO anon
WITH CHECK (true);

CREATE INDEX contact_submissions_created_at_idx
ON public.contact_submissions (created_at DESC);