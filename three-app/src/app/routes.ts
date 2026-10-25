export type RouteName = "home" | "contact" | "world" | "projects" | "project";

export interface Route {
  name: RouteName;
  path: string;
  /** Only for `project` routes. */
  slug?: string;
}

/** Maps a URL path onto one of the site's views. */
export function parseRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return { name: "home", path: "/" };
  if (path === "/contact") return { name: "contact", path: "/contact/" };
  if (path === "/world") return { name: "world", path: "/world/" };
  if (path === "/projects" || /^\/projects\/page\/\d+$/.test(path)) return { name: "projects", path: "/projects/" };
  const project = /^\/projects\/([a-z0-9-]+)$/.exec(path);
  if (project) return { name: "project", slug: project[1], path: `/projects/${project[1]}/` };
  return { name: "home", path: "/" }; // unknown paths fall back to the front page
}

/** Home and contact are one 3D room seen from two ends of a camera path, so they share a scene. */
export type SceneKey = Exclude<RouteName, "contact">;

export const sceneKey = (route: Route): SceneKey => (route.name === "contact" ? "home" : route.name);

export const sameRoute = (a: Route, b: Route) => a.path === b.path;
