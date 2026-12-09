"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// The site is designed for a light theme; force it so components never
// render in a half-dark state from a stored or system preference.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" forcedTheme="light" enableSystem={false}>
      {children}
    </NextThemesProvider>
  );
}
