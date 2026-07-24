// providers.tsx
"use client";

// NOTE: next-themes was removed. The site is always light-themed
// (forcedTheme="light", enableSystem={false} — no theme toggle exists
// in the UI), and next-themes@0.4.6's internal useEffect is incompatible
// with React 19's stricter effect-cleanup checks: it was throwing
// "TypeError: destroy is not a function" on every client-side navigation
// sitewide, since ThemeProvider wrapped the entire app. Since theming was
// never actually used, the simplest and safest fix is to drop the
// dependency entirely rather than pin to an unstable next-themes 1.0 beta.

export function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

// "use client";

// import { ThemeProvider } from "next-themes";
// import { useEffect, useState } from "react";

// export function Providers({ children }: { children: React.ReactNode }) {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) {
//     return <>{children}</>;
//   }

//   return (
//     <ThemeProvider attribute="class" forcedTheme="light">
//   {children}
// </ThemeProvider>
//   );
// }

