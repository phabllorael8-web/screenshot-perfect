REVOKE ALL ON FUNCTION public.assign_initial_admin() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.create_profile() FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO authenticated,service_role;