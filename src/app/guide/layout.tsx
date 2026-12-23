import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Návod",
  description:
    "Jak připravit textový soubor s otázkami a odpověďmi ve formátu aplikace VŠE Tester a nahrát ho do VŠE Tester V2.0.",
  openGraph: {
    title: "Návod - VŠE Tester V2.0",
    description:
      "Jak připravit textový soubor s otázkami a odpověďmi ve formátu aplikace VŠE Tester a nahrát ho do VŠE Tester V2.0.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow">
      {children}
    </main>
  );
}
