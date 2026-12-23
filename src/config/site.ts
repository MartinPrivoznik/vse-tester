export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "VŠE Tester V2.0",
  description:
    "Procvičování testových otázek z textových souborů (.txt) ve formátu aplikace VŠE Tester.",
  longDescription:
    "Webová aplikace pro procvičování testových otázek. Test se nahrává jako textový soubor (.txt) ve formátu aplikace VŠE Tester. Nahrané testy a průběh procvičování se ukládají ve vašem prohlížeči.",
  keywords: [
    "VŠE Tester",
    "tester",
    "testové otázky",
    "procvičování otázek",
    "příprava na zkoušku",
    "txt",
  ],
  author: {
    name: "Martin Přívozník",
    url: "https://privoznik.dev",
  },
  creator: "Martin Přívozník",
  publisher: "Martin Přívozník",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vse-tester.vercel.app",
  locale: "cs_CZ",
  type: "website",
  navItems: [
    {
      label: "Domů",
      href: "/",
    },
    {
      label: "Návod",
      href: "/guide",
    },
  ],
  navMenuItems: [
    {
      label: "Domů",
      href: "/",
    },
    {
      label: "Návod",
      href: "/guide",
    },
  ],
  links: {
    github: "https://github.com/MartinPrivoznik/vse-tester",
  },
};
