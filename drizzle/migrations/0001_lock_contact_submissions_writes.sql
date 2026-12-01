DROP POLICY IF EXISTS "contact_submissions_insert_only" ON public.contact_submissions;

REVOKE INSERT ON public.contact_submissions FROM anon;
REVOKE ALL ON public.contact_submissions FROM anon;

GRANT ALL ON public.contact_submissions TO service_role;

COMMENT ON TABLE public.contact_submissions IS 'Inquiries from the contact form. Written only by server code; no read or write access for visitors.';