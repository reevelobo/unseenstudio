// The site itself runs from the router app. `?scene=<name>` opens a single scene on its own for development
// (home, menu, world, butterflies, project&slug=…): see debug.ts.
export {};

const params = new URLSearchParams(location.search);

if (params.has("scene")) {
  await import("./debug");
} else {
  const { App } = await import("./app/app");
  await new App().start();
}
