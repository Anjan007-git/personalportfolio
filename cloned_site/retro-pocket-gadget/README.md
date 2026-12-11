# Retro pocket gadget extraction

This folder contains the original interactive 3D contact pager. Its pager, cable, screen, and button artwork are generated with Three.js and canvas; there are no external model or image assets.

## Files and assets

- `PagerContactSection.tsx`, `PagerContactSection.css`, `Pager3DCanvas.tsx`
- `pager-config.ts` and `pagerOledCanvas.ts` for the original contact config and OLED-screen rendering
- `paperGrain.ts`, the extracted procedural grain utility
- `styles.css` and `fonts.css` for the section globals and Zeyada font
- `public/fonts/zeyada/` for the two local Zeyada font files

Update the personal contact details and social URLs in `pager-config.ts` before publishing this component in another site.

The extracted `PagerState` type includes the existing `"screen-startup"` state set by the component. The original type union omitted that state, which prevented a strict TypeScript check; this type-only correction does not change runtime behavior.

## Dependencies

Runtime packages: `react@^19.0.0`, `react-dom@^19.0.0`, and `three@^0.174.0`. The pager requires browser support for WebGL, canvas, `ResizeObserver`, and `IntersectionObserver`; it renders a direct-contact fallback if WebGL initialization fails.

For TypeScript, use `typescript`, `@types/react`, `@types/react-dom`, and `@types/three` compatible with your React and Three.js versions. This extraction does not require Tailwind, GSAP, external icon packages, or model loaders.

## Integrate into Next.js App Router

1. Copy the `.tsx`, `.ts`, `.d.ts`, and `.css` files into a folder such as `components/retro-pocket-gadget/`.
2. Copy this folder's `public/fonts/` contents into the Next project root's `public/fonts/`. Keep the `fonts/zeyada/...` paths unchanged; `fonts.css` requests them from `/fonts/zeyada/`.
3. Import the extracted styles and font definitions from the root layout:

   ```tsx
   // app/layout.tsx
   import "../components/retro-pocket-gadget/styles.css";
   import "../components/retro-pocket-gadget/fonts.css";
   ```

   `PagerContactSection.tsx` imports its own `PagerContactSection.css`.
4. Render it from a client component/page:

   ```tsx
   "use client";

   import { PagerContactSection } from "@/components/retro-pocket-gadget/PagerContactSection";

   export default function Page() {
     return <PagerContactSection />;
   }
   ```

   If your Next.js version disallows the component's global CSS import, move `import "./PagerContactSection.css"` from the TSX file into `app/layout.tsx` beside the two stylesheet imports.
5. Keep it mounted long enough for the visibility observer to start its standby animation. The **plug in cable** button or the device's 3D plug starts the simulated cable-insertion and screen boot sequence; it does not detect a physical USB connection.

For a standard React/Vite app, import the support styles once in the app entry point and render the component:

```tsx
// src/main.tsx
import { createRoot } from "react-dom/client";
import { PagerContactSection } from "./components/retro-pocket-gadget/PagerContactSection";
import "./components/retro-pocket-gadget/styles.css";
import "./components/retro-pocket-gadget/fonts.css";

createRoot(document.getElementById("root")!).render(<PagerContactSection />);
```

The component imports its own section CSS.
