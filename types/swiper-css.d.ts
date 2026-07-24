// swiper's package.json "exports" map its "./css*" subpaths straight to
// plain .css files with no "types" condition, so TypeScript's "bundler"
// module resolution can't find type declarations for these side-effect
// imports (e.g. `import "swiper/css"` in components/Testimonials/index.tsx).
// They're CSS-only, so an empty ambient module declaration is all that's
// needed to satisfy the type checker.
declare module "swiper/css";
declare module "swiper/css/pagination";
declare module "swiper/css/navigation";
declare module "swiper/css/autoplay";
declare module "swiper/css/effect-fade";
