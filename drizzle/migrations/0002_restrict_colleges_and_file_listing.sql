DROP POLICY IF EXISTS "Public can view colleges" ON public.colleges;
CREATE POLICY "Admins can view colleges" ON public.colleges
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

DROP POLICY IF EXISTS "Public can view project images" ON storage.objects;
DROP POLICY IF EXISTS "Public can view blog images" ON storage.objects;
DROP POLICY IF EXISTS "Public can view gallery files" ON storage.objects;

CREATE POLICY "Admins can list project images" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'project-images' AND (select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Admins can list blog images" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'blog-images' AND (select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Admins can list gallery files" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'gallery' AND (select public.has_role((select auth.uid()), 'admin'::public.app_role)));