// next-env.d.ts is gitignored and only appears after `next dev` or `next build`.
// CI runs the typecheck BEFORE the build, so without this file every
// `import photo from "...jpg|webp"` fails there with TS2307. This pulls in the
// same image module types that next-env.d.ts would.
/// <reference types="next/image-types/global" />
