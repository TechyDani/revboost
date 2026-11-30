export type Project = {
  slug: string; title: string; headline: string; description: string; categories: string[];
  image: string; thumbnail?: string; imageWidth?: number; imageHeight?: number; alt: string;
  gallery: { id?: string; image: string; alt: string; caption: string }[];
  brief: string; approach: string; delivered: string[]; related: string;
  source?: string; credit?: string; accent?: string; approval: 'pending' | 'approved'; theme: string;
  document?: { file: string; pages: number; size: string };
};

// Client websites and original social artwork supplied for the RevBoost portfolio.
export const projects: Project[] = [
  {
    "slug": "bannucci-llc",
    "title": "Bannucci LLC",
    "headline": "Global supply. Clearly presented.",
    "description": "A client website presenting food and hospitality packaging, product navigation and quotation enquiries.",
    "brief": "Present Bannucci’s packaging offer and give buyers clear routes to its products, catalogue and quote request.",
    "approach": "Warehouse photography, deep green accents and a large product-focused headline introduce the business. Product navigation, catalogue access and quote calls to action keep key visitor tasks visible.",
    "delivered": [
      "Website design and development",
      "Product and company navigation",
      "Catalogue and quotation entry points"
    ],
    "accent": "#d6e4d9",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/bannucci-llc.webp",
    "thumbnail": "websites/bannucci-llc-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 918,
    "alt": "Bannucci LLC client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "pro-consulting",
    "title": "Pro Consulting",
    "headline": "Two services. One clear starting point.",
    "description": "A consulting website introducing study-abroad and immigration services with distinct paths for each audience.",
    "brief": "Introduce the consulting business and help visitors choose between study-abroad support and immigration services.",
    "approach": "A bright pink and navy identity gives the homepage a clear visual hierarchy. Separate service cards and consultation calls to action make the two main visitor journeys easy to recognise.",
    "delivered": [
      "Website design and development",
      "Study-abroad and immigration service presentation",
      "Consultation calls to action"
    ],
    "accent": "#f5dbe7",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/pro-consulting.webp",
    "thumbnail": "websites/pro-consulting-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 915,
    "alt": "Pro Consulting client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "hm-diagnostics-clinics",
    "title": "HM Diagnostics & Clinics",
    "headline": "Healthcare information, within reach.",
    "description": "A healthcare website bringing clinic information, services, doctors and appointment navigation into one place.",
    "brief": "Give patients a clear introduction to the clinic and visible paths to healthcare services, doctors and appointment information.",
    "approach": "Blue and white branding, prominent contact information and a straightforward navigation structure put practical clinic information close to the visitor’s first interaction.",
    "delivered": [
      "Website design and development",
      "Clinic, department and doctor navigation",
      "Appointment and contact entry points"
    ],
    "accent": "#dce6f0",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/hm-diagnostics-clinics.webp",
    "thumbnail": "websites/hm-diagnostics-clinics-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 917,
    "alt": "HM Diagnostics & Clinics client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "al-akhtar-marketing",
    "title": "Al-Akhtar Marketing",
    "headline": "A local property business, clearly introduced.",
    "description": "A real-estate website introducing property consultation and projects in Islamabad and Rawalpindi.",
    "brief": "Introduce the property business, highlight its local focus and provide clear routes to project information and contact.",
    "approach": "A video-led introduction, gold accents and a strong opening statement establish the business. Project navigation and contact calls to action connect the introduction to further exploration.",
    "delivered": [
      "Website design and development",
      "Video-led homepage presentation",
      "Property project and contact navigation"
    ],
    "accent": "#eee2b8",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/al-akhtar-marketing.webp",
    "thumbnail": "websites/al-akhtar-marketing-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 914,
    "alt": "Al-Akhtar Marketing client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "hawks-merchants",
    "title": "Hawks Merchants",
    "headline": "A confident introduction to quality and trade.",
    "description": "A business website combining product navigation, company information and a clear introduction to its offer.",
    "brief": "Introduce Hawks Merchants and provide clear access to products, company information and enquiries.",
    "approach": "A restrained navy and burgundy palette frames the company’s introduction. Quality, industry expertise and pricing messages appear alongside a straightforward product and contact navigation.",
    "delivered": [
      "Website design and development",
      "Product and company navigation",
      "Brand introduction and enquiry entry points"
    ],
    "accent": "#dbddec",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/hawks-merchants.webp",
    "thumbnail": "websites/hawks-merchants-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 913,
    "alt": "Hawks Merchants client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "jaffer-group",
    "title": "Jaffer Group of Companies",
    "headline": "A diverse group. One corporate presence.",
    "description": "A corporate website presenting the group’s businesses, company information and organisational resources.",
    "brief": "Bring the group’s businesses and corporate information together through a clear public-facing website.",
    "approach": "Large industrial imagery introduces the organisation. Navigation groups its businesses, corporate functions, policies, news, careers and contact information into visible destinations.",
    "delivered": [
      "Website design and development",
      "Corporate homepage presentation",
      "Business and company information navigation"
    ],
    "accent": "#f0dcdd",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/jaffer-group.webp",
    "thumbnail": "websites/jaffer-group-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 913,
    "alt": "Jaffer Group of Companies client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "east-west-corporation",
    "title": "East West Corporation",
    "headline": "A clear introduction to a broad business.",
    "description": "A corporate website introducing the company and connecting visitors to its business divisions and contact information.",
    "brief": "Introduce East West Corporation and make its business divisions, company information and contact routes easy to find.",
    "approach": "A full-width opening image and a large company headline establish the business. A compact navigation leads visitors toward business divisions, company information and contact.",
    "delivered": [
      "Website design and development",
      "Corporate homepage presentation",
      "Business-division and contact navigation"
    ],
    "accent": "#dde5e8",
    "categories": [
      "Web & Digital"
    ],
    "image": "websites/east-west-corporation.webp",
    "thumbnail": "websites/east-west-corporation-preview.webp",
    "imageWidth": 1800,
    "imageHeight": 914,
    "alt": "East West Corporation client website homepage",
    "gallery": [],
    "related": "website-development",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "website"
  },
  {
    "slug": "social-media-design",
    "title": "Social & Campaign Design",
    "headline": "Different brands. Distinct visual voices.",
    "description": "Social posts, promotional artwork, menus and campaign layouts across fashion, food, healthcare, travel and property.",
    "categories": [
      "Social Media",
      "Marketing",
      "Print & Catalog"
    ],
    "image": "posts/zar-mahal-pashmina.webp",
    "thumbnail": "posts/zar-mahal-pashmina-preview.webp",
    "imageWidth": 1080,
    "imageHeight": 1080,
    "alt": "Sayebaan — zar mahal pashmina",
    "gallery": [
      {
        "id": "my-cure-centre",
        "image": "posts/my-cure-centre.webp",
        "alt": "My Cure Centre — luxury nail-care creative",
        "caption": "My Cure Centre — Luxury nail-care creative."
      },
      {
        "id": "instyle-dental-expert",
        "image": "posts/instyle-dental-expert.webp",
        "alt": "Instyle Dental — meet the expert",
        "caption": "Instyle Dental — Meet the expert."
      },
      {
        "id": "bannucci-tissue",
        "image": "posts/bannucci-tissue.webp",
        "alt": "Bannucci — tissue product campaign",
        "caption": "Bannucci — Tissue product campaign."
      },
      {
        "id": "zar-mahal-pashmina",
        "image": "posts/zar-mahal-pashmina.webp",
        "alt": "Sayebaan — zar mahal pashmina",
        "caption": "Sayebaan — Zar Mahal Pashmina."
      },
      {
        "id": "decentia-umrah",
        "image": "posts/decentia-umrah.webp",
        "alt": "Decentia International — umrah travel creative",
        "caption": "Decentia International — Umrah travel creative."
      },
      {
        "id": "digiaura-independence-day",
        "image": "posts/digiaura-independence-day.webp",
        "alt": "DigiAura 360 — independence day creative",
        "caption": "DigiAura 360 — Independence Day creative."
      },
      {
        "id": "bold-houseware-swiss",
        "image": "posts/bold-houseware-swiss.webp",
        "alt": "Bold Houseware — swiss product campaign",
        "caption": "Bold Houseware — Swiss product campaign."
      },
      {
        "id": "timeout-cafe-arena",
        "image": "posts/timeout-cafe-arena.webp",
        "alt": "Timeout Cafe & Arena — sports and food promotion",
        "caption": "Timeout Cafe & Arena — Sports and food promotion."
      },
      {
        "id": "12th-ayubia",
        "image": "posts/12th-ayubia.webp",
        "alt": "12th Ayubia — property campaign",
        "caption": "12th Ayubia — Property campaign."
      },
      {
        "id": "chinova-institute",
        "image": "posts/chinova-institute.webp",
        "alt": "Chinova Institute — chinese-language course flyer",
        "caption": "Chinova Institute — Chinese-language course flyer."
      },
      {
        "id": "crunchies-eid",
        "image": "posts/crunchies-eid.webp",
        "alt": "Crunchies — eid campaign",
        "caption": "Crunchies — Eid campaign."
      },
      {
        "id": "sales-automation",
        "image": "posts/sales-automation.webp",
        "alt": "Sales Automation — smarter selling creative",
        "caption": "Sales Automation — Smarter selling creative."
      },
      {
        "id": "food-deal-03",
        "image": "posts/food-deal-03.webp",
        "alt": "Food Campaign — meal-deal creative",
        "caption": "Food Campaign — Meal-deal creative."
      },
      {
        "id": "zoho-dessert-menu",
        "image": "posts/zoho-dessert-menu.webp",
        "alt": "ZOHO — dessert menu design",
        "caption": "ZOHO — Dessert menu design."
      },
      {
        "id": "astigue-polo-shirts",
        "image": "posts/astigue-polo-shirts.webp",
        "alt": "Astigue — polo shirt campaign",
        "caption": "Astigue — Polo shirt campaign."
      },
      {
        "id": "denteligen-growth",
        "image": "posts/denteligen-growth.webp",
        "alt": "Denteligen — dental-practice carousel creative",
        "caption": "Denteligen — Dental-practice carousel creative."
      },
      {
        "id": "barakah-al-madinah",
        "image": "posts/barakah-al-madinah.webp",
        "alt": "Barakah Al Madinah — ramadan travel creative",
        "caption": "Barakah Al Madinah — Ramadan travel creative."
      },
      {
        "id": "bebos-khussa",
        "image": "posts/bebos-khussa.webp",
        "alt": "Bebo’s — khussa footwear campaign",
        "caption": "Bebo’s — Khussa footwear campaign."
      }
    ],
    "brief": "Present social and campaign design work across different brands, formats and audiences.",
    "approach": "A collection of original artwork exploring typography, product presentation and campaign messaging. Each piece follows its own brand and format, from a social post to a detailed menu.",
    "delivered": [
      "Social media artwork",
      "Product and promotional campaigns",
      "Menu and flyer layouts"
    ],
    "related": "social-media-marketing",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "social",
    "accent": "#ece2db"
  },
  {
    "slug": "bannucci-catalog",
    "title": "Bannucci Product Catalog",
    "headline": "A product range, brought together in print.",
    "description": "The original Bannucci Product Catalog 2026 cover and a selected product spread.",
    "categories": [
      "Print & Catalog"
    ],
    "image": "bannucci-catalog.webp",
    "thumbnail": "catalogs/bannucci-preview.webp",
    "imageWidth": 990,
    "imageHeight": 1400,
    "alt": "Bannucci Product Catalog 2026 cover",
    "gallery": [
      {
        "id": "catalogue-spread",
        "image": "bannucci-spread.webp",
        "alt": "Bannucci catalogue product spread",
        "caption": "A selected product spread from the original Bannucci catalogue."
      }
    ],
    "brief": "Bring a product range together through a catalogue cover and product-page layout.",
    "approach": "The supplied cover and selected spread show the catalogue’s typography, product presentation and page structure.",
    "delivered": [
      "Catalogue cover design",
      "Selected product spread"
    ],
    "related": "branding",
    "credit": "Danyal Khan",
    "source": "https://danyal-portfolio-nine.vercel.app/work",
    "approval": "approved",
    "theme": "catalog",
    "accent": "#ece4d7"
  },
  {
    "slug": "taj-al-hayat-catalog",
    "title": "Taj Al-Hayat Footwear Catalog",
    "headline": "Comfort, presented in every detail.",
    "description": "A 26-page footwear catalog pairing product photography with collection introductions, material details and product specifications.",
    "categories": ["Print & Catalog"],
    "image": "catalogs/taj-al-hayat-cover.webp",
    "thumbnail": "catalogs/taj-al-hayat-preview.webp",
    "imageWidth": 1272,
    "imageHeight": 1800,
    "alt": "Taj Al-Hayat 2026 New Arrivals Catalogue cover with footwear on burgundy and white",
    "gallery": [
      { "image": "catalogs/taj-al-hayat-page-4.webp", "alt": "Taj Al-Hayat Exos footwear collection introduction", "caption": "Collection introduction — technology, comfort and style in motion." },
      { "image": "catalogs/taj-al-hayat-page-11.webp", "alt": "Taj Al-Hayat Active Line footwear construction and comfort details", "caption": "An illustrated construction page explains the Active Line's materials and comfort features." },
      { "image": "catalogs/taj-al-hayat-page-22.webp", "alt": "Taj Al-Hayat women's Comfort Line footwear product page", "caption": "The Comfort Line, presented through individual product views and material details." }
    ],
    "brief": "Bring the footwear collection together in a catalog that balances product detail with a distinct visual identity.",
    "approach": "Burgundy collection pages introduce the range, while white product layouts give footwear photography and specifications room to breathe. Consistent typography and detail panels connect the catalog from cover to product page.",
    "delivered": ["2026 New Arrivals catalog cover", "Collection and product-page layouts", "26-page digital catalog"],
    "document": { "file": "catalogs/taj-al-hayat-catalog.pdf", "pages": 26, "size": "17 MB" },
    "related": "branding",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "catalog",
    "accent": "#eadcdb"
  },
  {
    "slug": "pioneer-catalog",
    "title": "Pioneer Houseware Catalog",
    "headline": "Everyday products. A cohesive collection.",
    "description": "A 50-page plastic houseware catalog presenting storage, serving and household products through colourful product photography and clear page layouts.",
    "categories": ["Print & Catalog"],
    "image": "catalogs/pioneer-cover.webp",
    "thumbnail": "catalogs/pioneer-preview.webp",
    "imageWidth": 1273,
    "imageHeight": 1800,
    "alt": "Pioneer Plastic Houseware catalog cover with teal geometric branding",
    "gallery": [
      { "image": "catalogs/pioneer-page-8.webp", "alt": "Pioneer multi-purpose storage box catalog page", "caption": "Multi-purpose storage, with product variations and colour options clearly presented." },
      { "image": "catalogs/pioneer-page-22.webp", "alt": "Pioneer Flower Jug 2 catalog page", "caption": "Lifestyle product photography and bold typography introduce the Flower Jug range." },
      { "image": "catalogs/pioneer-page-43.webp", "alt": "Pioneer fancy plastic tray catalog page", "caption": "A consistent teal identity connects the serving and houseware collections." }
    ],
    "brief": "Present a broad houseware range as one recognisable collection, with clear product names, sizes and variations.",
    "approach": "Teal geometric branding frames product-led pages. Large headings, kitchen settings and visible colour and size information give each product a clear place within the wider collection.",
    "delivered": ["Houseware catalog cover", "Product and collection-page layouts", "50-page digital catalog"],
    "document": { "file": "catalogs/pioneer-catalog.pdf", "pages": 50, "size": "34 MB" },
    "related": "branding",
    "credit": "RevBoost",
    "approval": "approved",
    "theme": "catalog",
    "accent": "#deeeeb"
  },
  {
    "slug": "brand-kit",
    "title": "Brand Kit",
    "headline": "A visual identity brought together.",
    "description": "A brand kit exploring visual identity and brand communication, shown across a selection of finished pieces.",
    "categories": [
      "Branding"
    ],
    "image": "brand-kit.webp",
    "alt": "Choti Cheezein brand guidelines cover with orange and purple identity",
    "gallery": [
      {
        "image": "brand-kit.webp",
        "alt": "Original Choti Cheezein brand guidelines cover",
        "caption": "The original cover introduces the identity and its brand guidelines."
      },
      {
        "image": "brand-kit-detail.webp",
        "alt": "A detail from the original Brand Kit presentation",
        "caption": "An original detail showing the visual identity in use."
      }
    ],
    "brief": "Show how the identity holds together across the applications documented in the original project.",
    "approach": "This collection brings the identity assets together so they can be viewed as a system. The original artwork shows how typography, colour and the brand mark work together.",
    "delivered": [
      "A published brand kit",
      "Selected identity assets, credited to Danyal Khan in the original case"
    ],
    "related": "branding",
    "source": "https://danyal-portfolio-nine.vercel.app/work/brand-kit",
    "approval": "pending",
    "theme": "brand"
  },
  {
    "slug": "fast-food-creatives",
    "title": "Fast Food Creatives & Animation",
    "headline": "Fast food creative, in motion.",
    "description": "A collection of fast food campaign artwork and animation, shown through selected original stills.",
    "categories": [
      "Creative & Motion",
      "Marketing"
    ],
    "image": "fast-food.webp",
    "alt": "Original fast food promotional creative from Danyal Khan’s portfolio",
    "gallery": [
      {
        "image": "fast-food.webp",
        "alt": "Original fast food campaign artwork",
        "caption": "Original campaign artwork — food and offer take centre stage."
      },
      {
        "image": "fast-food-detail.webp",
        "alt": "A second original fast food campaign creative",
        "caption": "A complementary creative from the published collection."
      }
    ],
    "brief": "Present static and animated creative in a way that keeps the food and offer visibly clear. The original portfolio presents the work as a creative collection.",
    "approach": "See how the food, offer and visual hierarchy come together across the original campaign artwork.",
    "delivered": [
      "Selected original campaign artwork",
      "Animation pieces documented in the source portfolio; playback available at the original project"
    ],
    "related": "social-media-marketing",
    "source": "https://danyal-portfolio-nine.vercel.app/work/fast-food-creatives",
    "approval": "pending",
    "theme": "food"
  }
];

export const portfolioPreview = process.env.NEXT_PUBLIC_PORTFOLIO_PREVIEW !== 'false';
export const visibleProjects = projects.filter(project => project.approval === 'approved' || portfolioPreview);
