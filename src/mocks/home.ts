/** Counted from the homes and neighborhood guides on this site (src/data). */
export const homeStats = [
  { value: "48", label: "Homes Sold, Shown On This Site" },
  { value: "8", label: "Homes Leased, Shown On This Site" },
  { value: "9", label: "Los Angeles Neighborhoods" },
];

export const heroMedia = {
  poster:
    "https://res.cloudinary.com/luxuryp/videos/f_auto,q_auto/so_0,eo_0/oop4tlazzjtt9zqtkswf/los-angeles-skyline-sunset.jpg",
  webm:
    "https://res.cloudinary.com/luxuryp/videos/f_webm,vc_vp9,w_1920,c_limit/oop4tlazzjtt9zqtkswf/los-angeles-skyline-sunset.webm",
  mp4:
    "https://res.cloudinary.com/luxuryp/videos/f_mp4,vc_h264,w_1920,c_limit/oop4tlazzjtt9zqtkswf/los-angeles-skyline-sunset.mp4",
};

export const heroShowcase = {
  background:
    `${import.meta.env.BASE_URL}images/medved-hero-modern-dusk-04.jpg`,
  primary:
    `${import.meta.env.BASE_URL}images/medved-hero-dusk-01.jpg`,
  inset:
    `${import.meta.env.BASE_URL}images/medved-hero-inset-01.jpg`,
};

export const logos = {
  light:
    "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/ugeipelmnvjkxrr1lduu",
  dark:
    "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/gsgmf4zdff3nxfkbimmi",
};

export const featuredProperties = [
  {
    id: "stonecrest-lodge-in-studio-city",
    name: "The Viewcrest Lodge in Studio City",
    address: "12309 Viewcrest Rd, Studio City 91604",
    price: "$24,999,000",
    meta: "10,833 Sq.Ft.",
    tag: "For Sale",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/38325a37-405f-4dc5-86a0-f6b2c1bf0098",
  },
  {
    id: "luxury-lease-in-studio-citys-fryman-canyon",
    name: "Luxury Lease in Studio City's Fryman Canyon",
    address: "Address on request",
    price: "$25,000/mo",
    meta: "5,200 Sq.Ft.",
    tag: "For Lease",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/wxmey70nu55vaypbkgag",
  },
];

export const quickJumpCards = [
  {
    title: "Featured Properties",
    description: "Browse the homes we're representing right now, from the hills down to the valley.",
    cta: "Browse Listings",
    to: "/properties/sale",
    image:
      "https://res.cloudinary.com/luxuryp/images/w_1280,c_limit,f_auto,q_auto/coq5es8sqxjrmsvlpax0/modern-villa-deck",
  },
  {
    title: "Testimonials",
    description: "Hear from the buyers, sellers, and families we've worked with.",
    cta: "Read Reviews",
    to: "/testimonials",
    image:
      "https://res.cloudinary.com/luxuryp/images/f_auto,q_auto/lpdjd4dt2baoer8ekqna/groupskintchupcropll-6640",
  },
  {
    title: "Contact Us",
    description: "Tell us what you're looking for, and Karen and the team will take it from there.",
    cta: "Get In Touch",
    to: "/contact",
    image:
      "https://res.cloudinary.com/luxuryp/images/f_auto,q_auto/ts59ibngu0om2ebj0ee9/lpsocial_close-up_of_modern_luxurious_home_backyard_in_burbank__cb26eb30-50f8-4e1a-abeb-b61494bf4bda",
  },
];

export const neighborhoods: { name: string; slug: string; image: string; focus?: string }[] = [
  {
    name: "Hollywood Hills",
    slug: "hollywood-hills",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/tiak8jwyahk6wwdryqyv",
  },
  {
    name: "Lake Hollywood",
    slug: "lake-hollywood",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/ts59ibngu0om2ebj0ee9",
  },
  {
    name: "Studio City",
    slug: "studio-city",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/j9e8odpxvmcb9u5j4brm",
  },
  {
    name: "Sherman Oaks",
    slug: "sherman-oaks",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/j3mhhf7p501rd5asdjfr",
  },
  {
    name: "Valley Village",
    slug: "valley-village",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/rqy5ame0nij0vkcos1ji",
  },
  {
    name: "Toluca Lake",
    slug: "toluca-lake",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/obq14glac3urjesrxv3o",
  },
  {
    name: "Beachwood Canyon",
    slug: "beachwood-canyon",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/o7gd4id3wrlu5j4xkvzp",
  },
  {
    name: "Los Feliz",
    slug: "los-feliz",
    focus: "78% 50%",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/tvfjxeabw5g3i8neby8t",
  },
  {
    name: "Silver Lake",
    slug: "silver-lake",
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/vafkg7gvdfkqwhwv3yyz",
  },
];

export const sectionBackdrops = {
  about:
    `${import.meta.env.BASE_URL}images/medved-band-about-01.jpg`,
  testimonials:
    `${import.meta.env.BASE_URL}images/medved-band-testimonials-01.jpg`,
  newsletter:
    `${import.meta.env.BASE_URL}images/medved-band-newsletter-01.jpg`,
  stats:
    `${import.meta.env.BASE_URL}images/medved-band-stats-01.jpg`,
};

/** Captioned "Karen Medved" on the client's own website. */
export const aboutImage =
  "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1000/https://media-production.lp-cdn.com/media/omknmejiigj4ybcp4vhc";

export const buySellPanels = [
  {
    title: "Buying A Home?",
    description: "A Step-by-Step First Time Buyer's Guide",
    cta: "Learn More",
    to: "/buyers-guide",
    image:
      "https://res.cloudinary.com/luxuryp/images/w_1280,c_limit,f_auto,q_auto/t9yqchime5t7zwbtritm/step-2",
  },
  {
    title: "Selling A Home?",
    description: "A Step-by-Step First Time Seller's Guide",
    cta: "Learn More",
    to: "/sellers-guide",
    image:
      "https://res.cloudinary.com/luxuryp/images/w_1280,c_limit,f_auto,q_auto/nj1wdgz8cams5be1srbf/step-1-1-1",
  },
];

export const workWithUsImage =
  "https://res.cloudinary.com/luxuryp/videos/f_auto,q_auto/so_0,eo_0/oop4tlazzjtt9zqtkswf/los-angeles-skyline-sunset.jpg";

export const instagramTiles = [
  {
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/02d14789-f6c3-475a-91dd-dfb0a14e80dc",
    alt: "Los Angeles home",
  },
  {
    image:
      "https://res.cloudinary.com/luxuryp/images/w_1280,c_limit,f_auto,q_auto/coq5es8sqxjrmsvlpax0/modern-villa-deck",
    alt: "Modern villa deck",
  },
  {
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/38325a37-405f-4dc5-86a0-f6b2c1bf0098",
    alt: "The Viewcrest Lodge, Studio City",
  },
  {
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/wxmey70nu55vaypbkgag",
    alt: "Luxury lease in Fryman Canyon, Studio City",
  },
  {
    image:
      "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1280/https://media-production.lp-cdn.com/media/j9e8odpxvmcb9u5j4brm",
    alt: "Studio City",
  },
  {
    image:
      "https://res.cloudinary.com/luxuryp/images/f_auto,q_auto/ts59ibngu0om2ebj0ee9/lpsocial_close-up_of_modern_luxurious_home_backyard_in_burbank__cb26eb30-50f8-4e1a-abeb-b61494bf4bda",
    alt: "Modern home and backyard",
  },
];

export const compassLogo =
  "https://media-production.lp-cdn.com/media/4d52aecc-f947-4fe3-a276-b4c31fc45faa";

export const footerImage =
  "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85/https://media-production.lp-cdn.com/media/cvxsmv0ke5zqrkqvpfk0";
