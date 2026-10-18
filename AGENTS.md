# Project conventions

- Import attached components through the library barrel and compile its canonical stylesheet after Tailwind in the application CSS entry; this makes semantic utilities available without redefining vendor tokens.
- Keep photography content, semantic heading levels, existing routes and optimized media intact when changing presentation; SEO and product information must survive visual updates.
- Compose Photoestudio Figure through the app's StudioFigure adapter to preserve image loading and dimension hints without modifying managed library files.
- Match the shared navigation and page measure to the attached Container primitive so every page stays aligned without inventing sizing values.
- Keep editorial composition in scoped application CSS and compose shared cover and semantic heading adapters with existing optimized product imagery, so presentation stays consistent without modifying managed library code.
