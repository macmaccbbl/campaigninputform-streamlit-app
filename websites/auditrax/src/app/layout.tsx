// The real root layout lives in app/[locale]/layout.tsx. This one only passes children through,
// so that app/page.tsx (the language redirect) and app/not-found.tsx can exist at the top level.
export default function RootLayout({children}: {children: React.ReactNode}) {
  return children;
}
