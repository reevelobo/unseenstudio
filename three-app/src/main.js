// The site itself runs from the router app. `?scene=<name>` opens a single scene on its own for development
// (home, menu, world, butterflies, project&slug=…): see debug.js.
const params = new URLSearchParams(location.search);

if (params.has("scene")) {
  await import("./debug.js");
} else {
  const { App } = await import("./app/app.js");
  await new App().start();
}
