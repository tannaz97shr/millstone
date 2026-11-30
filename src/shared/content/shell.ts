// Copy for the app shell: brand, metadata and error boundaries.

export const shellContent = {
  brandName: "Millstone",
  metadata: {
    title: "Millstone",
    adminTitle: "Millstone admin",
    description: "Order ahead from Millstone and pick up at the counter.",
  },
  // Social preview image (src/app/opengraph-image.tsx).
  previewImage: {
    alt: "Millstone bakery: order ahead and pick up at the counter in Northcote, Fitzroy or Brunswick.",
    eyebrow: "Bakery · Melbourne",
    headline: "Order ahead,\npick up at the counter.",
    body: "Bread, pastries and savouries, ready when you arrive.",
    branches: ["Northcote", "Fitzroy", "Brunswick"],
  },
  error: {
    title: "This page didn't load",
    body: "Try again. If it still won't load, call your branch and we'll sort your order out.",
    retry: "Try again",
  },
  notFound: {
    title: "We couldn't find that page",
    body: "The link may be old, or the branch may have moved. Start again from our branches.",
    home: "See our branches",
  },
} as const;
