import { Metadata } from "next";

// Test pages read data from the visitor's localStorage, so they have no
// content of their own for search engines.
export const metadata: Metadata = {
  title: "Test",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
