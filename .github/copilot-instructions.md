# Copilot Instructions for EDL Add-on Project

- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Customize the Project (EDL shader integration, example page)
- [x] Install Required Extensions and Loaders (style-loader, raw-loader, css-loader, @babel/preset-env)
- [x] Compile the Project (ensure three-loader is built and linked)
- [x] Create and Run Task (npm start for dev server)
- [x] Launch the Project (http://localhost:5000)
- [x] Ensure Documentation is Complete (README, example usage)

## Project State

- EDL (Eye-Dome Lighting) add-on for three-loader, with example integration and demo page.
- Uses Webpack, Babel, TSLint, and TypeScript.
- Example in `example/` folder, entry point is `main.ts`.
- Requires local three-loader build (see package.json dependency).
- All required loaders and presets should be installed as devDependencies.
- To develop or test, run `npm install`, ensure three-loader is built, then `npm start`.

## Best Practices

- Keep code modular and well-documented.
- Use TypeScript for all new code.
- Keep example and demo up to date with main features.
- Update README and these instructions as the project evolves.
