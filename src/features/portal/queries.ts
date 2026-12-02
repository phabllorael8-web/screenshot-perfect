import { queryOptions } from "@tanstack/react-query";
import { getPortal } from "./portal.functions";
export const portalQuery = queryOptions({
  queryKey: ["portal"],
  queryFn: () => getPortal(),
  staleTime: 30000,
});
