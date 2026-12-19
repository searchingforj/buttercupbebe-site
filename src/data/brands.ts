export type Brand = {
  slug: string;
  name: string;
  oneLiner: string;
  websiteUrl?: string;
  orderUrl?: string;
  orderAccessNote?: string;
  logoUrl?: string;
  sisterLogoUrl?: string;
  lookbookUrl?: string;
  lineSheetUrl?: string;
  images: string[];
  featured?: boolean;
  active?: boolean;
};

const imagesFor = (slug: string) => [
  `/brands/${slug}/1.webp`,
  `/brands/${slug}/2.webp`,
  `/brands/${slug}/3.webp`,
];

const websiteCardImagesFor = (slug: string, count: number) =>
  Array.from(
    { length: count },
    (_, index) => `/brands/${slug}/website-card-${String(index + 1).padStart(2, "0")}.webp`,
  );

const logoFor = (slug: string) => `/brand-logos/${slug}.png`;

export const brands: Brand[] = [
  {
    slug: "hug-me-first",
    name: "Hug Me First",
    oneLiner:
      "Soft Pima cotton baby clothing with timeless designs, delicate hand-smocking, and embroidered details, from cozy gowns and footies to sweet everyday rompers.",
    websiteUrl: "https://www.facebook.com/hugmefirstbabyclothes/about",
    logoUrl: logoFor("hug-me-first"),
    images: [
      "/brands/hug-me-first/smocked-bonnet-portrait.webp",
      "/brands/hug-me-first/blue-pima-romper.webp",
      "/brands/hug-me-first/pink-pima-romper.webp",
    ],
  },
  {
    slug: "peachie-prep",
    name: "Peachie Prep",
    oneLiner:
      "Preppy, sporty apparel for girls, pairing comfortable performance fabrics with playful, feminine prints and thoughtful details for the court, the field, and everyday adventures.",
    websiteUrl: "https://peachieprep.com/",
    logoUrl: logoFor("peachie-prep"),
    images: [
      "/brands/peachie-prep/pink-tennis-lifestyle.webp",
      "/brands/peachie-prep/floral-athletic-portrait.webp",
      "/brands/peachie-prep/pink-gingham.webp",
      "/brands/peachie-prep/gingham-gameday-lifestyle.webp",
    ],
  },
  {
    slug: "little-eight",
    name: "little eight",
    oneLiner:
      "Created by two moms of eight littles, little eight makes thoughtfully designed clothing for babies, girls, and boys, built around real life and family adventures. Better options, less to pack, and more to enjoy.",
    websiteUrl: "https://shoplittleeight.com/",
    orderUrl: "http://www.brandboom.com/app/a/907719CE266",
    logoUrl: "/brand-logos/little-eight.svg",
    images: [
      "/brands/little-eight/cowgirl-lifestyle.webp",
      "/brands/little-eight/girls-coastal-lifestyle.webp",
      "/brands/little-eight/baby-terry-romper.webp",
      "/brands/little-eight/boys-seaside-lifestyle.webp",
    ],
  },
  {
    slug: "beyond-creations",
    name: "Beyond Creations",
    oneLiner:
      "Classic children's accessories, from handcrafted hair bows and headbands to pacifier clips, boys' belts and suspenders, socks, tights, and gift sets for everyday wear and special occasions.",
    websiteUrl: "https://beyondcreations.com/",
    orderUrl: "http://www.brandboom.com/app/a/5DBEBD762E5",
    logoUrl: logoFor("beyond-creations"),
    images: [
      "/brands/beyond-creations/classic-bow-lifestyle.webp",
      "/brands/beyond-creations/garden-headband-lifestyle.webp",
      "/brands/beyond-creations/blue-headband-lifestyle.webp",
      "/brands/beyond-creations/white-hair-bow-lifestyle.webp",
      "/brands/beyond-creations/pink-headband-lifestyle.webp",
      "/brands/beyond-creations/two-tone-leather-belt.webp",
      "/brands/beyond-creations/floral-pacifier-clip.webp",
    ],
  },
  {
    slug: "three-little-ducks",
    name: "Three Little Ducks",
    oneLiner:
      "Classic children's clothing with playful prints and soft Pima cotton styles, from bubbles and play dresses to coordinating separates and lounge sets.",
    websiteUrl: "https://shopthreelittleducks.com/collections/all",
    orderUrl: "http://www.brandboom.com/threelittleduckswholesale/a/7867FF69158",
    logoUrl: logoFor("three-little-ducks-card"),
    images: [
      "/brands/three-little-ducks/beach-lifestyle.webp",
      "/brands/three-little-ducks/sibling-lifestyle.webp",
      "/brands/three-little-ducks/floral-bubble.webp",
      "/brands/three-little-ducks/duck-print-bubble.webp",
      "/brands/three-little-ducks/pawty-pups-play-dress.webp",
      "/brands/three-little-ducks/pawty-pups-lounge-set.webp",
    ],
  },
  {
    slug: "courtside-kids",
    name: "Courtside Kids",
    oneLiner:
      "Polished boys' activewear with performance fabrics and a classic sport aesthetic.",
    websiteUrl: "https://courtsidekids.com/",
    orderUrl: "https://app.next.nuorder.com/brand/67d05dde523d4e95d4e013d4",
    logoUrl: logoFor("courtside-kids"),
    images: [
      "/brands/courtside-kids/3.webp",
      ...websiteCardImagesFor("courtside-kids", 2),
      "/brands/courtside-kids/navy-set.webp",
      "/brands/courtside-kids/1.webp",
      "/brands/courtside-kids/2.webp",
    ],
    featured: true,
  },
  {
    slug: "little-paper-kids",
    name: "Little Paper Kids",
    oneLiner:
      "Classic children's apparel featuring vibrant colors, playful patterns, and everyday silhouettes.",
    websiteUrl: "https://www.littlepaperkids.com/",
    orderUrl: "https://www.brandboom.com/LittlePaperKids26/a/4E2FF88D4E2",
    logoUrl: logoFor("little-paper-kids"),
    images: [
      ...websiteCardImagesFor("little-paper-kids", 2),
      ...imagesFor("little-paper-kids"),
      "/brands/little-paper-kids/IMG_3916.jpg",
      "/brands/little-paper-kids/4.webp",
      "/brands/little-paper-kids/hero-user-croquet.webp",
      "/brands/little-paper-kids/5.webp",
    ],
    featured: true,
  },
  {
    slug: "yo-baby",
    name: "Yo Baby",
    oneLiner:
      "Bold, playful children's clothing known for standout prints and fashion-forward design.",
    websiteUrl: "https://www.yobabyonline.com/",
    orderUrl: "https://www.brandboom.com/app/a/E4A44625BD2",
    logoUrl: logoFor("yo-baby"),
    images: [
      ...websiteCardImagesFor("yo-baby", 2),
      "/brands/yo-baby/denim-look.webp",
      "/brands/yo-baby/blue-shirt.webp",
      ...imagesFor("yo-baby"),
    ],
    featured: true,
  },
  {
    slug: "velvet-fawn",
    name: "Velvet Fawn",
    oneLiner:
      "Outdoor-inspired children's apparel blending camo classics with everyday comfort.",
    websiteUrl: "https://velvetfawn.com/",
    orderUrl: "https://wholesale.velvetfawn.com/pages/16100-spring-summer-2027",
    logoUrl: logoFor("velvet-fawn"),
    images: [
      ...websiteCardImagesFor("velvet-fawn", 2),
      "/brands/velvet-fawn/camo-pullover.webp",
      ...imagesFor("velvet-fawn"),
    ],
    featured: true,
  },
  {
    slug: "bushel-and-a-peck",
    name: "Bushel & a Peck",
    oneLiner:
      "Timeless children's knits made from 100% Pima cotton with an elevated everyday feel.",
    orderUrl: "https://www.brandboom.com/Bushelandapeck/a/D285D8820E5",
    logoUrl: logoFor("bushel-and-a-peck"),
    images: [
      "/brands/bushel-and-a-peck/ss27-cover.webp",
      "/brands/bushel-and-a-peck/ss27-731a0191.webp",
      "/brands/bushel-and-a-peck/ss27-731a0270.webp",
      "/brands/bushel-and-a-peck/ss27-731a0515.webp",
      "/brands/bushel-and-a-peck/ss27-731a0934.webp",
      "/brands/bushel-and-a-peck/ss27-731a1007.webp",
      "/brands/bushel-and-a-peck/ss27-731a1310.webp",
      "/brands/bushel-and-a-peck/ss27-731a1283.webp",
      "/brands/bushel-and-a-peck/ss27-731a1610.webp",
      "/brands/bushel-and-a-peck/ss27-731a2240.webp",
      "/brands/bushel-and-a-peck/fw26-card-01.webp",
      "/brands/bushel-and-a-peck/fw26-card-02.webp",
      "/brands/bushel-and-a-peck/fw26-card-03.webp",
      "/brands/bushel-and-a-peck/fw26-card-04.webp",
      "/brands/bushel-and-a-peck/fw26-card-05.webp",
      ...imagesFor("bushel-and-a-peck"),
    ],
    featured: true,
  },
  {
    slug: "little-miss-zoe",
    name: "Little Miss Zoe",
    oneLiner:
      "Colorful, customizable children's jewelry and accessories handcrafted in the USA.",
    websiteUrl: "https://littlemisszoe.com/",
    orderUrl: "http://www.brandboom.com/littlemisszoe/a/FA23DC7624C",
    logoUrl: logoFor("little-miss-zoe"),
    images: [
      ...websiteCardImagesFor("little-miss-zoe", 2),
      "/brands/little-miss-zoe/bracelet-set.webp",
      "/brands/little-miss-zoe/1.webp",
      "/brands/little-miss-zoe/2.webp",
    ],
  },
  {
    slug: "little-labels-the-brand",
    name: "Little Labels / Toast + Jams",
    oneLiner:
      "Sister brands founded by two moms, pairing Little Labels' timeless children's style with Toast + Jams' soft bamboo sleepwear, classic Southern-inspired prints, and comfortable silhouettes.",
    websiteUrl: "https://littlelabelsthebrand.com/",
    orderUrl: "https://www.brandboom.com/ToastandJamsLLTB/a/20A9393FFA5",
    logoUrl: logoFor("little-labels-the-brand"),
    sisterLogoUrl: logoFor("toast-and-jams"),
    images: [
      ...imagesFor("little-labels-the-brand"),
      "/brands/little-labels-the-brand/printed-romper.webp",
    ],
  },
  {
    slug: "little-colette",
    name: "Little Colette",
    oneLiner:
      "Mom-founded children's clothing with timeless silhouettes, practical comfort, and machine-washable ease for polished everyday wear.",
    websiteUrl: "https://shoplittlecolette.com/",
    orderUrl: "https://www.brandboom.com/LittleColette/a/EE2D9A70B2D",
    logoUrl: logoFor("little-colette"),
    images: [
      ...imagesFor("little-colette"),
      "/brands/little-colette/mint-set.webp",
      "/brands/little-colette/navy-print.webp",
    ],
  },
  {
    slug: "city-beautiful",
    name: "City Beautiful",
    oneLiner:
      "Classic children's clothing with a modern feel, designed for everyday wear.",
    websiteUrl: "https://citybeautifulchildrensboutique.com/",
    orderUrl: "https://www.brandboom.com/app/a/38652D59303",
    logoUrl: logoFor("city-beautiful"),
    images: [
      ...websiteCardImagesFor("city-beautiful", 1),
      ...imagesFor("city-beautiful"),
    ],
  },
  {
    slug: "troupers",
    name: "Troupers",
    oneLiner:
      "Tailored boys' shorts designed to balance classic style with play-ready comfort.",
    websiteUrl: "https://www.shoptroupers.com/",
    orderUrl: "https://www.brandboom.com/troupers/a/6D22530487E",
    logoUrl: logoFor("troupers"),
    images: [
      ...websiteCardImagesFor("troupers", 2),
      "/brands/troupers/walking-portrait.webp",
      "/brands/troupers/1.webp",
      "/brands/troupers/3.webp",
    ],
  },
  {
    slug: "nella-june",
    name: "Nella June",
    oneLiner:
      "Whimsical children's apparel pairing playful prints with timeless silhouettes.",
    websiteUrl: "https://nellajune.com/",
    orderUrl: "https://www.brandboom.com/nellajune/a/9BC68B35480",
    logoUrl: logoFor("nella-june"),
    images: [
      ...websiteCardImagesFor("nella-june", 2),
      ...imagesFor("nella-june"),
      "/brands/nella-june/blue-sweatshirt.webp",
      "/brands/nella-june/purple-floral.webp",
      "/brands/nella-june/5.webp",
      "/brands/nella-june/6.webp",
      "/brands/nella-june/7.webp",
      "/brands/nella-june/8.webp",
    ],
  },
  {
    slug: "rumi-house",
    name: "Rumi House",
    oneLiner:
      "Timeless children's apparel pairing heirloom-inspired silhouettes with soft florals and thoughtful everyday details.",
    orderUrl: "https://www.brandboom.com/app/a/F173E395156",
    logoUrl: logoFor("rumi-house"),
    images: imagesFor("rumi-house"),
  },
  {
    slug: "the-original-flap-happy",
    name: "The Original Flap Happy",
    oneLiner:
      "UPF 50+ sun-protective hats, swimwear, and playwear for babies and kids.",
    websiteUrl: "https://www.flaphappy.com/",
    logoUrl: logoFor("the-original-flap-happy"),
    images: [
      ...websiteCardImagesFor("the-original-flap-happy", 2),
      ...imagesFor("the-original-flap-happy"),
    ],
  },
  {
    slug: "glitter-option",
    name: "Glitter Option",
    oneLiner:
      "Oversized coloring products and creative activities designed for shared moments.",
    websiteUrl: "https://theglitteroption.com/",
    orderUrl: "https://www.brandboom.com/app/a/0BB49A9DDE2",
    logoUrl: logoFor("glitter-option"),
    images: [
      "/brands/glitter-option/1.webp",
      ...websiteCardImagesFor("glitter-option", 1),
      "/brands/glitter-option/2.webp",
      "/brands/glitter-option/3.webp",
    ],
  },
  {
    slug: "dear-georgie",
    name: "Dear Georgie",
    oneLiner:
      "Coastal-inspired children's clothing with hand-created patterns and versatile silhouettes.",
    websiteUrl: "https://www.mydeargeorgie.com/",
    orderUrl: "http://www.brandboom.com/app/a/57B8B08A8D0",
    logoUrl: logoFor("dear-georgie"),
    images: [
      "/brands/dear-georgie/website-card-02.webp",
      "/brands/dear-georgie/print-detail.webp",
      "/brands/dear-georgie/green-set.webp",
      "/brands/dear-georgie/website-card-01.webp",
      ...imagesFor("dear-georgie"),
    ],
  },
  {
    slug: "larili",
    name: "LARILI",
    oneLiner:
      "Handcrafted children's apparel using traditional embroidery and vibrant artisan prints.",
    websiteUrl: "https://www.larili.com/",
    orderUrl: "https://www.brandboom.com/app/a/8F5F943ED4E",
    logoUrl: logoFor("larili"),
    images: [
      ...websiteCardImagesFor("larili", 2),
      ...imagesFor("larili"),
    ],
  },
  {
    slug: "american-jewel",
    name: "American Jewel",
    oneLiner:
      "Trendy, playful children's accessories including scented and light-up designs.",
    websiteUrl: "https://www.facebook.com/AmericanJewel/about",
    orderUrl: "https://www.brandboom.com/app/a/A860ABF0D59",
    logoUrl: logoFor("american-jewel"),
    images: imagesFor("american-jewel"),
  },
  {
    slug: "southern-proper-blanks",
    name: "Southern Proper Blanks",
    oneLiner:
      "Wholesale monogram blanks and baby essentials made for personalization.",
    websiteUrl: "https://www.southernproperblanks.com/",
    orderUrl: "http://www.brandboom.com/southernproperblanks/a/C18CF44BB3F",
    logoUrl: logoFor("southern-proper-blanks"),
    images: [
      ...websiteCardImagesFor("southern-proper-blanks", 2),
      ...imagesFor("southern-proper-blanks"),
      "/brands/southern-proper-blanks/spb3.webp",
      "/brands/southern-proper-blanks/spb4.webp",
      "/brands/southern-proper-blanks/spb5.webp",
    ],
  },
  {
    slug: "cape-point-co",
    name: "Cape Point Co.",
    oneLiner:
      "Coastal North Carolina children's line creating hand-smocked garments with fishing-inspired details, classic silhouettes, and thoughtful everyday charm.",
    websiteUrl: "https://www.instagram.com/capepointclothing/",
    orderUrl: "https://www.brandboom.com/app/a/3D269B4A451",
    logoUrl: logoFor("cape-point-co"),
    images: imagesFor("cape-point-co"),
  },
  {
    slug: "maddie-and-connor",
    name: "Maddie & Connor",
    oneLiner:
      "Classic children's clothing featuring hand-smocked and embroidered designs.",
    websiteUrl: "https://maddieandconnorco.com/",
    orderUrl: "https://www.brandboom.com/app/a/B3D7D6F49B0",
    logoUrl: logoFor("maddie-and-connor"),
    images: imagesFor("maddie-and-connor"),
    active: false,
  },
  {
    slug: "weisinger-bamboo",
    name: "Weisinger Bamboo",
    oneLiner:
      "Ultra-soft bamboo children's essentials designed for comfort and everyday wear.",
    websiteUrl: "https://www.weisingerbamboo.com/",
    orderUrl: "http://www.brandboom.com/weisingerbamboo/a/DF65CB4E375",
    logoUrl: logoFor("weisinger-bamboo"),
    images: [
      "/brands/weisinger-bamboo/wb1.webp",
      "/brands/weisinger-bamboo/wb2.webp",
      "/brands/weisinger-bamboo/wb3.webp",
      "/brands/weisinger-bamboo/wb4.webp",
    ],
  },
  {
    slug: "smockingbird",
    name: "Smockingbird",
    oneLiner:
      "Classic heirloom-inspired children's pieces with handcrafted detailing and elevated prints that balance timeless charm and everyday wearability.",
    orderUrl: "https://www.brandboom.com/smockingbirdbuttercup/a/F916F084324",
    logoUrl: logoFor("smockingbird"),
    images: [
      ...websiteCardImagesFor("smockingbird", 2),
      ...imagesFor("smockingbird"),
    ],
  },
  {
    slug: "lemon-loves-lime",
    name: "Lemon Loves Lime",
    oneLiner:
      "Bright, story-driven girls' apparel with boutique-friendly silhouettes and whimsical details that celebrate childhood joy and affectionate design.",
    orderUrl: "https://lemonloveslime.orderspace.com/login",
    logoUrl: logoFor("lemon-loves-lime"),
    images: imagesFor("lemon-loves-lime"),
  },
  {
    slug: "mishmoccs",
    name: "MishMoccs",
    oneLiner:
      "Handmade premium leather baby moccasins, Western boots, and children's footwear with soft, durable everyday comfort.",
    websiteUrl: "https://www.mishmoccs.com/",
    orderUrl: "https://www.brandboom.com/app/a/56C6514EBDE",
    logoUrl: logoFor("mishmoccs"),
    images: [
      "/brands/mishmoccs/1.webp",
      "/brands/mishmoccs/blue-skirt-boots.webp",
      "/brands/mishmoccs/2.webp",
      "/brands/mishmoccs/3.webp",
      "/brands/mishmoccs/4.webp",
      "/brands/mishmoccs/5.webp",
    ],
  },
  {
    slug: "zsazsa-and-lolli",
    name: "ZsaZsa & LoLLi",
    oneLiner:
      "Southern-style monogram blanks and classic baby boutique essentials.",
    websiteUrl: "https://zsazsa-lolli.com/",
    orderUrl: "https://www.brandboom.com/app/a/F674D5CC799",
    logoUrl: logoFor("zsazsa-and-lolli"),
    images: [
      ...imagesFor("zsazsa-and-lolli"),
      "/brands/zsazsa-and-lolli/monogram-blankets.webp",
      "/brands/zsazsa-and-lolli/ruffle-blankets.webp",
    ],
  },
];

export const visibleBrands = brands.filter((brand) => brand.active !== false);
