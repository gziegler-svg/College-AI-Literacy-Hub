import { useBrowserLocation } from "wouter/use-browser-location";

/** Pages serves route directories with trailing slashes; Wouter matches without them. */
export function useStaticLocation(): ReturnType<typeof useBrowserLocation> {
  const [location, navigate] = useBrowserLocation();
  return [location.replace(/\/+$/, "") || "/", navigate];
}
