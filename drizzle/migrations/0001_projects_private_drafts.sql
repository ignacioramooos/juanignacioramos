ALTER TABLE public.projects ADD COLUMN published boolean NOT NULL DEFAULT true;
ALTER TABLE public.projects ALTER COLUMN published SET DEFAULT false;

DROP POLICY IF EXISTS "Public can view projects" ON public.projects;

CREATE POLICY "Visitors can view published projects" ON public.projects
  FOR SELECT TO anon
  USING (published = true);

CREATE POLICY "Signed-in users view published, admins view all" ON public.projects
  FOR SELECT TO authenticated
  USING (published = true OR (select public.has_role((select auth.uid()), 'admin'::public.app_role)));