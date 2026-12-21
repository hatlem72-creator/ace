(() => {
  const POSTER_SIZES = [
    { key: "a4", label: "A4", dims: "21 × 29.7 cm", price: 24, ship: "Ships flat in a rigid mailer" },
    { key: "a3", label: "A3", dims: "29.7 × 42 cm", price: 36, ship: "Ships rolled in a heavy craft tube" },
    { key: "50x70", label: "50 × 70 cm", dims: "50 × 70 cm", price: 54, ship: "Ships rolled in a heavy craft tube" },
  ];

  // --- TAB 1: LINE ART ---
  const GROWNUP_LINE_ART = [
    {
      id: "gu-travel-ink-trilogy-bundle",
      title: "Travel Ink — Complete Trilogy Bundle (Books I–III)",
      level: "book",
      levelLabel: "Trilogy Bundle · 30 Plates",
      badgeClass: "badge-bundle",
      savingsBadge: "Save €14",
      meta: "3 A4 Books · 30 Plates · Instant PDF",
      price: "€34",
      compareAt: "€48",
      savingsText: "Save €14 (29% off)",
      img: "assets/travel-ink-trilogy-bundle.jpg?v=28",
      webp: "assets/travel-ink-trilogy-bundle.webp?v=28",
      placeholder: false,
      desc: "All three Travel Ink A4 printable books in one collector's set — 30 loose fountain-pen urban & coastal plates spanning Paris, Amsterdam, London, Rome, New York, and the Mediterranean. Each book arrives as a 13-page print-ready A4 PDF with a warm-linen watercolour cover, studio note, and 10 curated plates.",
      specs: [
        "Includes Book I, Book II & Book III (3 separate 13-page A4 PDFs, 300 DPI)",
        "30 hand-crafted mixed-city line-art plates — just €1.13 per plate (vs. €8 single sheets)",
        "Paris, London, Rome, New York, Amsterdam & Mediterranean scenes with candid street life",
        "Open paper surfaces built for watercolour washes, coloured pencils & fineliners",
      ],
    },
    {
      id: "gu-travel-ink-book-1",
      title: "Travel Ink — Book I",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/travel-ink-book-1.jpg?v=28",
      webp: "assets/travel-ink-book-1.webp?v=28",
      placeholder: false,
      desc: "Ten curated urban and coastal fountain-pen line-art plates in a 13-page print-ready A4 PDF: Blossom Corner Café, Montmartre Sidewalk Café, Jordaan Canal & Bicycles, Notting Hill Terrace, Trastevere Fountain Piazza, West Village Brownstone, Harbour Quay & Bicycle, Kensington Cobblestone Mews, Brooklyn Heights Promenade, and Venetian Canal Bridge.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 mixed-city plates across Paris, Amsterdam, London, Rome, New York & Venice (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte or cold-press watercolour paper",
      ],
    },
    {
      id: "gu-travel-ink-book-2",
      title: "Travel Ink — Book II",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/travel-ink-book-2.jpg?v=28",
      webp: "assets/travel-ink-book-2.webp?v=28",
      placeholder: false,
      desc: "Ten curated city and café fountain-pen line-art plates in a 13-page print-ready A4 PDF: Sunlit Courtyard Umbrella, Seine Bouquinistes & Notre-Dame, Canal-Side Flower Stall, The Corner Pub, Trattoria Alley & Vespa, Central Park Bow Bridge, Le Marais Patisserie, Brouwersgracht Houseboats, Soho Bookshop & Café, and SoHo Cast-Iron Corner.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 mixed-city plates across Paris, Amsterdam, London, Rome, New York & the Mediterranean (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte or cold-press watercolour paper",
      ],
    },
    {
      id: "gu-travel-ink-book-3",
      title: "Travel Ink — Book III",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/travel-ink-book-3.jpg?v=28",
      webp: "assets/travel-ink-book-3.webp?v=28",
      placeholder: false,
      desc: "Ten curated streetscape and courtyard fountain-pen line-art plates in a 13-page print-ready A4 PDF: Piazza Navona Sidewalk Café, Nine Streets Brown Café, Neal's Yard Courtyard, Montmartre Cobblestone Lane, Archway & Bell Tower, Lower East Side Fire Escapes, Roman Courtyard Arch & Cypress, Magere Brug & Amstel Quay, Village Bakery Corner, and Vineyard Pergola Terrace.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 mixed-city plates across Rome, Amsterdam, London, Paris, New York & Tuscany (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte or cold-press watercolour paper",
      ],
    },
    {
      id: "gu-classic-cars-book",
      title: "Classic Cars — Cafés & Brasseries",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/classic-cars-book.jpg?v=28",
      webp: "assets/classic-cars-book.webp?v=28",
      placeholder: false,
      desc: "Ten original loose fountain-pen plates of classic sports cars parked outside Parisian brasseries, Italian caffè alleys and cosy European cobblestone streets — Porsche, Ferrari, Jaguar, Mercedes-Benz, Alfa Romeo and Maserati, in a 13-page print-ready A4 PDF.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 original plates: Porsche 911 & 356, Ferrari 250 GT & Dino, Jaguar E-Type, Mercedes 300 SL & 280 SL, Alfa Romeo Spider & Giulia, Maserati 3500 GT (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte or cold-press watercolour paper",
      ],
    },
    {
      id: "gu-opuslento-snapshots-book",
      title: "Snapshots — 1980s Pop-Art Close-Ups",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/opuslento-snapshots-book.jpg?v=28",
      webp: "assets/opuslento-snapshots-book.webp?v=28",
      placeholder: false,
      desc: "Ten bold 1980s pop-art close-up comic panels built for acrylic paint pens, in a 13-page print-ready A4 PDF: Convertible Flirt, Rooftop Cocktails, Midnight Phone Call, Shower Glam, Midnight Driving, Walkman & Vinyl, Neon Diner Booth, Poolside Aviators, Vanity Mirror Lipstick, and Neon Rain Kiss.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 bold-line pop-art comic close-ups with big open shapes for opaque acrylic markers (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte paper",
      ],
    },
    {
      id: "gu-opuslento-close-ups-book",
      title: "Close-Ups — Noir & Masked Heroines",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/opuslento-close-ups-book.jpg?v=28",
      webp: "assets/opuslento-close-ups-book.webp?v=28",
      placeholder: false,
      desc: "Ten classic 1970s/1980s hand-inked noir and masked-heroine close-up comic panels in a 13-page print-ready A4 PDF: Phone Noir, Smoke & Glare, Midnight Chase, Whisper Noir, Rooftop Rain, Cocktail Glint, Rearview Tension, Vinyl Late Night, Trenchcoat Turn, and Midnight Kiss Noir.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 brush-and-pen inked comic plates with spotted blacks and crisp hatching (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte paper",
      ],
    },
    {
      id: "gu-opuslento-pulp-book",
      title: "Pulp — Mid-Action Comic Plates",
      level: "book",
      levelLabel: "A4 Book · 10 Plates",
      badgeClass: "badge-book",
      meta: "Grown-Up A4 Book · 13-Page PDF",
      price: "€16",
      img: "assets/opuslento-pulp-book.jpg?v=28",
      webp: "assets/opuslento-pulp-book.webp?v=28",
      placeholder: false,
      desc: "Ten explosive mid-action hand-inked pulp comic panels in a 13-page print-ready A4 PDF: Hoverbike Ambush, Rooftop Clash, Street Drift Escape, Jungle Beast Strike, Train Roof Fight, Warehouse Breakout, Cliff Jump Bike, Monster Claw Lunge, Speedboat Explosion, and Helicopter Grapnel.",
      specs: [
        "13-page instant 300 DPI A4 printable PDF (cover, studio note & 10 plates)",
        "10 dynamic pulp-action plates with punchy English sound effects (€1.60/plate)",
        "Print at home on 200 gsm uncoated matte paper",
      ],
    },
    {
      id: "gu-ink-01-blossom-cafe",
      title: "Blossom Corner Café",
      level: "medium",
      levelLabel: "Medium",
      price: "€8",
      img: "assets/ink-01-blossom-cafe.jpg?v=28",
      webp: "assets/ink-01-blossom-cafe.webp?v=28",
      placeholder: false,
      desc: "Loose fountain-pen urban sketch of a sunlit European corner café under trailing spring blossoms, with open stone walls and cobbled paving ready for soft watercolour washes or coloured pencils.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 01", "Open white surfaces built for watercolour washes, pencils & fineliners"],
    },
    {
      id: "gu-ink-02-archway-alley",
      title: "Archway & Bell Tower",
      level: "detailed",
      levelLabel: "Detailed",
      price: "€8",
      img: "assets/ink-02-archway-alley.jpg?v=28",
      webp: "assets/ink-02-archway-alley.webp?v=28",
      placeholder: false,
      desc: "Expressive ink study looking down a cobbled old-town lane through a weathered stone archway toward a sunlit bell tower, wrought-iron balconies, and tall wooden doors.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 02", "Rich architectural texture for layered coloured pencils & wash"],
    },
    {
      id: "gu-ink-03-courtyard-umbrella",
      title: "Sunlit Courtyard Umbrella",
      level: "medium",
      levelLabel: "Medium",
      price: "€8",
      img: "assets/ink-03-courtyard-umbrella.jpg?v=28",
      webp: "assets/ink-03-courtyard-umbrella.webp?v=28",
      placeholder: false,
      desc: "Quiet café courtyard beneath a wide canvas umbrella, flanked by shuttered stone facades, terracotta planters, and airy sketched cobbles that fade into clean sketchbook margins.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 03", "Balanced open planes for relaxed watercolour or pencil sessions"],
    },
    {
      id: "gu-ink-04-terracotta-steps",
      title: "Terracotta Steps & Lattice Door",
      level: "medium",
      levelLabel: "Medium",
      price: "€8",
      img: "assets/ink-04-terracotta-steps.jpg?v=28",
      webp: "assets/ink-04-terracotta-steps.webp?v=28",
      placeholder: false,
      desc: "Worn Mediterranean stone steps rising to a recessed lattice doorway beneath tiled eaves and a trailing vine — generous open plaster walls made for warm ochre and terracotta washes.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 04", "Print on 200 gsm uncoated matte or cold-press watercolour paper"],
    },
    {
      id: "gu-ink-05-harbour-bicycle",
      title: "Harbour Quay & Bicycle",
      level: "detailed",
      levelLabel: "Detailed",
      price: "€8",
      img: "assets/ink-05-harbour-bicycle.jpg?v=28",
      webp: "assets/ink-05-harbour-bicycle.webp?v=28",
      placeholder: false,
      desc: "Original Mediterranean harbourside study: a shuttered townhouse draped in bougainvillea, a wicker-basket bicycle by the door, stone quay steps, a moored wooden skiff, and the old sea wall across the bay.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 05", "Fine water ripples & masonry ready for glazing with pencils or wash"],
    },
    {
      id: "gu-ink-06-venetian-bridge",
      title: "Venetian Canal Bridge",
      level: "detailed",
      levelLabel: "Detailed",
      price: "€8",
      img: "assets/ink-06-venetian-bridge.jpg?v=28",
      webp: "assets/ink-06-venetian-bridge.webp?v=28",
      placeholder: false,
      desc: "Arched stone footbridge over a quiet Venetian canal flanked by weathered shuttered palazzi, wrought-iron flower balconies, striped mooring poles, and a moored gondola on gently rippled water.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 06", "Layered architectural perspective for multi-evening focus"],
    },
    {
      id: "gu-ink-07-village-bakery",
      title: "Village Bakery Corner",
      level: "medium",
      levelLabel: "Medium",
      price: "€8",
      img: "assets/ink-07-village-bakery.jpg?v=28",
      webp: "assets/ink-07-village-bakery.webp?v=28",
      placeholder: false,
      desc: "Sunlit Provençal stone boulangerie with a striped canvas awning, arched window full of woven bread baskets, a weathered bench, and a potted olive tree along a cobbled village lane.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 07", "Crisp hand-lettered fascia & open stonework for soft washes"],
    },
    {
      id: "gu-ink-08-old-town-bookshop",
      title: "Old Town Bookshop",
      level: "medium",
      levelLabel: "Medium",
      price: "€8",
      img: "assets/ink-08-old-town-bookshop.jpg?v=28",
      webp: "assets/ink-08-old-town-bookshop.webp?v=28",
      placeholder: false,
      desc: "Narrow European streetfront bookshop with a multi-paned bay window, outdoor wooden book crates stacked with paperbacks, a wrought-iron lantern, potted geraniums, and a blank signboard ready to personalise.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 08", "Open lime-washed facade ideal for subtle coloured-pencil shading"],
    },
    {
      id: "gu-ink-09-vineyard-pergola",
      title: "Vineyard Pergola Terrace",
      level: "detailed",
      levelLabel: "Detailed",
      price: "€8",
      img: "assets/ink-09-vineyard-pergola.jpg?v=28",
      webp: "assets/ink-09-vineyard-pergola.webp?v=28",
      placeholder: false,
      desc: "Peaceful Tuscan stone terrace beneath a timber pergola draped with grapevines, a wrought-iron table set with a wine carafe and two glasses, and terracotta pots overlooking rolling cypress hills.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 09", "Botanical foliage & distant hills built for gentle watercolour glazes"],
    },
    {
      id: "gu-ink-10-lighthouse-path",
      title: "Coastal Lighthouse Path",
      level: "medium",
      levelLabel: "Medium",
      price: "€8",
      img: "assets/ink-10-lighthouse-path.jpg?v=28",
      webp: "assets/ink-10-lighthouse-path.webp?v=28",
      placeholder: false,
      desc: "Winding Mediterranean stone footpath bordered by a dry-stone wall, wild coastal herbs, and a gnarled olive tree climbing toward a whitewashed headland lighthouse and a calm bay with a distant sailboat.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Hand-crafted loose fountain-pen line work — Travel Ink Series 10", "Expansive open sky & sea ripples for airy watercolour or pencils"],
    },
    {
      id: "gu-velvet-bold",
      title: "The Velvet Parlour — Bold & Easy",
      level: "bold",
      levelLabel: "Bold & Easy",
      price: "€6",
      img: "assets/crew1-bold-line.jpg?v=28",
      webp: "assets/crew1-bold-line.webp?v=28",
      placeholder: false,
      desc: "Chunky, welcoming outlines of a cosy evening parlour — built for a single relaxed hour with acrylic paint pens or soft-core pencils.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Thick, forgiving lines for matte acrylic pens", "Includes colour-mood reference guide"],
    },
    {
      id: "gu-velvet-medium",
      title: "The Velvet Parlour — Medium",
      level: "medium",
      levelLabel: "Medium",
      price: "€7",
      img: "assets/crew1-medium-line.jpg?v=28",
      webp: "assets/crew1-medium-line.webp?v=28",
      placeholder: false,
      desc: "Balanced botanical details, woven textiles, and warm lamp glow. Ideal for a quiet weekend at the kitchen table.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Balanced line weight for pencils & fine-tip acrylics", "Beginner-friendly with room for shading"],
    },
    {
      id: "gu-velvet-detailed",
      title: "The Velvet Parlour — Detailed",
      level: "detailed",
      levelLabel: "Detailed",
      price: "€8",
      img: "assets/crew1-detailed-line.jpg?v=28",
      webp: "assets/crew1-detailed-line.webp?v=28",
      placeholder: false,
      desc: "Intricate wallpaper patterns, leafy silhouettes, and tiny studio objects to get happily lost in across several evenings.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Fine crisp lines for 0.7 mm detail pens & pencils", "Frame-worthy composition once completed"],
    },
    {
      id: "gu-rooftop-medium",
      title: "Midnight Rooftop",
      level: "medium",
      levelLabel: "Medium",
      price: "€7",
      img: "assets/crew2-line.jpg?v=28",
      webp: "assets/crew2-line.webp?v=28",
      placeholder: false,
      desc: "String lights, potted figs, and late-summer city silhouettes. Looks striking in deep indigo, terracotta, and warm ochre.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Medium detail — 2 to 4 calm sessions", "Pairs beautifully with matte acrylic pens"],
    },
    {
      id: "gu-greenhouse-detailed",
      title: "Sunday Greenhouse",
      level: "detailed",
      levelLabel: "Detailed",
      price: "€8",
      img: "assets/crew3-line.jpg?v=28",
      webp: "assets/crew3-line.webp?v=28",
      placeholder: false,
      desc: "Glasshouse shelves packed with terracotta pots, ferns, and trailing vines — our flagship slow-craft study.",
      specs: ["Instant 300 DPI printable PDF (A4, A3 & A2)", "Rich botanical detail for deep focus", "Print on 200 gsm uncoated matte paper"],
    },
  ];

  const KIDS_LINE_ART = [
    {
      id: "kids-gang-1",
      title: "The Beautiful Friendship Gang (Book 1)",
      badge: "Ages 3–8 · 23 Pages",
      price: "€9",
      img: "assets/gang-book1.jpg?v=20",
      webp: "assets/gang-book1.webp?v=20",
      placeholder: false,
      desc: "Meet Puff-Puff, Lulu & Quacky, Wobbles, Binky, Squish, Bloop-Bloop, Boing-Boing, and Toasty! Includes a 'Meet the Gang' portrait page plus 10 funny read-aloud stories paired with 10 cosy black line-art scenes.",
      specs: ["23-page printable A4 storybook-colouring book (PDF)", "Acrylic-marker front & back covers + Meet the Gang page", "10 funny read-aloud stories + 10 chunky line-art scenes"],
    },
    {
      id: "kids-gang-2",
      title: "Helping Around the House (Book 2)",
      badge: "Ages 3–8 · 23 Pages",
      price: "€9",
      img: "assets/gang-book2.jpg?v=20",
      webp: "assets/gang-book2.webp?v=20",
      placeholder: false,
      desc: "The gang tackles everyday chores in the silliest ways — washing the car, doing dishes, changing bed sheets, vacuuming, and tidying toys, each with a playful read-aloud story before the colouring page.",
      specs: ["23-page printable A4 storybook-colouring book (PDF)", "Same beloved 8 characters from Book 1", "Clean, bold outlines made for crayons & chunky markers"],
    },
    {
      id: "kids-gang-3",
      title: "Summer Adventures (Book 3)",
      badge: "Ages 3–8 · 23 Pages",
      price: "€9",
      img: "assets/gang-book3.jpg?v=20",
      webp: "assets/gang-book3.webp?v=20",
      placeholder: false,
      desc: "Beach sandcastles, giant ice cream cones, climbing trees, flying among the clouds, school day giggles, and catching fireflies — 10 sunny stories and matching colouring pages.",
      specs: ["23-page printable A4 storybook-colouring book (PDF)", "Includes Meet the Gang + 10 summer read-aloud stories", "Instant home print on standard or heavy A4 paper"],
    },
    {
      id: "kids-gang-4",
      title: "Rainy Day Baking (Book 4)",
      badge: "Coming Soon · Placeholder",
      price: "€9",
      placeholder: true,
      motif: "kids",
      accent: "#c95b3c",
      desc: "Placeholder slot for Book 4 in The Beautiful Friendship Gang series — cosy rainy-day kitchen mishaps, pancake towers, and pillow forts.",
      specs: ["Placeholder example — upcoming Kids 3–8 release", "23-page printable A4 storybook-colouring format", "10 short read-aloud stories + 10 colouring scenes"],
    },
    {
      id: "kids-gang-5",
      title: "Autumn Forest Camp (Book 5)",
      badge: "Coming Soon · Placeholder",
      price: "€9",
      placeholder: true,
      motif: "kids",
      accent: "#1e4d45",
      desc: "Placeholder slot for Book 5 in The Beautiful Friendship Gang series — acorn hunting, marshmallow roasting, and mossy treehouses.",
      specs: ["Placeholder example — upcoming Kids 3–8 release", "23-page printable A4 storybook-colouring format", "10 short read-aloud stories + 10 colouring scenes"],
    },
    {
      id: "kids-gang-6",
      title: "Winter Snow Fort (Book 6)",
      badge: "Coming Soon · Placeholder",
      price: "€9",
      placeholder: true,
      motif: "kids",
      accent: "#3d5a6c",
      desc: "Placeholder slot for Book 6 in The Beautiful Friendship Gang series — wobbling on sledges, hot cocoa mugs, and silly snowmen.",
      specs: ["Placeholder example — upcoming Kids 3–8 release", "23-page printable A4 storybook-colouring format", "10 short read-aloud stories + 10 colouring scenes"],
    },
  ];

  // --- TAB 2: POSTERS (20 across 4 categories) ---
  const POSTERS = [
    // Category 1: Cats (34 real Born and Breed posters)
    {
      id: "poster-plovdiv",
      title: "Born and Breed — Plovdiv",
      category: "Cats",
      placeholder: false,
      img: "assets/poster-plovdiv.jpg?v=20",
      webp: "assets/poster-plovdiv.webp?v=20",
      desc: "Three tartan-scarf cats standing proud in front of Plovdiv's Roman amphitheatre and Old Town hills under a warm terracotta sun. Printed on archival 200 gsm uncoated matte paper.",
    },
    { id: "poster-tromso", title: "Born and Breed — Tromsø", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-tromso.jpg?v=20", webp: "assets/poster-tromso.webp?v=20", desc: "Born and Breed — Tromsø: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-moskva", title: "Born and Breed — Moskva", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-moskva.jpg?v=20", webp: "assets/poster-moskva.webp?v=20", desc: "Born and Breed — Moskva: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-tallinn", title: "Born and Breed — Tallinn", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-tallinn.jpg?v=20", webp: "assets/poster-tallinn.webp?v=20", desc: "Born and Breed — Tallinn: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-new-york", title: "Born and Breed — New York", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-new-york.jpg?v=20", webp: "assets/poster-new-york.webp?v=20", desc: "Born and Breed — New York: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-london", title: "Born and Breed — London", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-london.jpg?v=20", webp: "assets/poster-london.webp?v=20", desc: "Born and Breed — London: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-wroclaw", title: "Born and Breed — Wrocław", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-wroclaw.jpg?v=20", webp: "assets/poster-wroclaw.webp?v=20", desc: "Born and Breed — Wrocław: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-stockholm", title: "Born and Breed — Stockholm", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-stockholm.jpg?v=20", webp: "assets/poster-stockholm.webp?v=20", desc: "Born and Breed — Stockholm: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-copenhagen", title: "Born and Breed — Copenhagen", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-copenhagen.jpg?v=20", webp: "assets/poster-copenhagen.webp?v=20", desc: "Born and Breed — Copenhagen: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-oslo", title: "Born and Breed — Oslo", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-oslo.jpg?v=20", webp: "assets/poster-oslo.webp?v=20", desc: "Born and Breed — Oslo: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-rome", title: "Born and Breed — Rome", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-rome.jpg?v=20", webp: "assets/poster-rome.webp?v=20", desc: "Born and Breed — Rome: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-berlin", title: "Born and Breed — Berlin", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-berlin.jpg?v=20", webp: "assets/poster-berlin.webp?v=20", desc: "Born and Breed — Berlin: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-beijing", title: "Born and Breed — Beijing", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-beijing.jpg?v=20", webp: "assets/poster-beijing.webp?v=20", desc: "Born and Breed — Beijing: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-madrid", title: "Born and Breed — Madrid", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-madrid.jpg?v=20", webp: "assets/poster-madrid.webp?v=20", desc: "Born and Breed — Madrid: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-paris", title: "Born and Breed — Paris", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-paris.jpg?v=20", webp: "assets/poster-paris.webp?v=20", desc: "Born and Breed — Paris: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-gent", title: "Born and Breed — Gent", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-gent.jpg?v=20", webp: "assets/poster-gent.webp?v=20", desc: "Born and Breed — Gent: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-warszawa", title: "Born and Breed — Warszawa", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-warszawa.jpg?v=20", webp: "assets/poster-warszawa.webp?v=20", desc: "Born and Breed — Warszawa: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-hamburg", title: "Born and Breed — Hamburg", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-hamburg.jpg?v=20", webp: "assets/poster-hamburg.webp?v=20", desc: "Born and Breed — Hamburg: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-baghdad", title: "Born and Breed — Baghdad", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-baghdad.jpg?v=20", webp: "assets/poster-baghdad.webp?v=20", desc: "Born and Breed — Baghdad: proud city cats in tartan scarves, a bold collectible print on archival 200 gsm matte paper in A4, A3, and 50 × 70 cm." },
    { id: "poster-cats-the-family", title: "Born and Breed — The Family — Cat Empire", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-the-family.jpg?v=20", webp: "assets/poster-cats-the-family.webp?v=20", desc: "Three dignified cats in burgundy paisley scarves against a crimson circle — Loyalty, Pride, Territory, Legacy." },
    { id: "poster-cats-wall-street", title: "Born and Breed — Wall Street Crew", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-wall-street.jpg?v=20", webp: "assets/poster-cats-wall-street.webp?v=20", desc: "Three sharp cats — led by a black cat in a pinstripe waistcoat and paisley scarf — against a navy Manhattan skyline." },
    { id: "poster-cats-street-legends", title: "Born and Breed — Street Legends", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-street-legends.jpg?v=20", webp: "assets/poster-cats-street-legends.webp?v=20", desc: "Three stoic street cats framed by a warm ochre-gold sun — Respect the Streets, Honor the Code." },
    { id: "poster-cats-valletta", title: "Born and Breed — Valletta", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-valletta.jpg?v=20", webp: "assets/poster-cats-valletta.webp?v=20", desc: "Three Maltese-cross scarfed cats standing proud before Valletta's golden limestone bastions and Baroque dome." },
    { id: "poster-cats-luxembourg", title: "Born and Breed — Luxembourg", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-luxembourg.jpg?v=20", webp: "assets/poster-cats-luxembourg.webp?v=20", desc: "Three composed cats in forest-green and striped scarves framed by Luxembourg's historic castles and spires." },
    { id: "poster-cats-bergen", title: "Born and Breed — Bergen", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-bergen.jpg?v=20", webp: "assets/poster-cats-bergen.webp?v=20", desc: "Three flat-capped cats in striped scarves standing by Bergen's wooden wharf houses and fjord mountains." },
    { id: "poster-cats-reykjavik", title: "Born and Breed — Reykjavik", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-reykjavik.jpg?v=20", webp: "assets/poster-cats-reykjavik.webp?v=20", desc: "Three cats in Nordic knit scarves against a glacier-blue circle with Hallgrímskirkja and Icelandic peaks." },
    { id: "poster-cats-ljubljana", title: "Born and Breed — Ljubljana", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-ljubljana.jpg?v=20", webp: "assets/poster-cats-ljubljana.webp?v=20", desc: "Three cats in forest-green castle-crest and patterned scarves framed by Ljubljana Castle and the Triple Bridge." },
    { id: "poster-cats-porto", title: "Born and Breed — Porto", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-porto.jpg?v=20", webp: "assets/poster-cats-porto.webp?v=20", desc: "Three cats in Porto crest scarves against a golden circle with Ribeira and the Dom Luís I Bridge." },
    { id: "poster-cats-star-cats", title: "Star Cats — Galactic Pride", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-star-cats.jpg?v=20", webp: "assets/poster-cats-star-cats.webp?v=20", desc: "Three cosmic cats framed by a starry midnight sky and rising rocket — Leaders, Hunters, Legends." },
    { id: "poster-cats-miami", title: "Born and Breed — Miami", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-miami.jpg?v=20", webp: "assets/poster-cats-miami.webp?v=20", desc: "Three coastal cats in star-spangled bandanas before Miami's palm-lined sunset skyline." },
    { id: "poster-cats-chicago", title: "Born and Breed — Chicago", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-chicago.jpg?v=20", webp: "assets/poster-cats-chicago.webp?v=20", desc: "Three starry-scarfed cats standing bold before Chicago's midnight skyline and Willis Tower." },
    { id: "poster-cats-los-angeles", title: "Born and Breed — Los Angeles", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-los-angeles.jpg?v=20", webp: "assets/poster-cats-los-angeles.webp?v=20", desc: "Three crowned-scarf cats set against a golden Los Angeles skyline, palms, and the Hollywood sign." },
    { id: "poster-cats-cat-explorers", title: "Cat Explorers — Wild Pride", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-cat-explorers.jpg?v=20", webp: "assets/poster-cats-cat-explorers.webp?v=20", desc: "Three wilderness cats by a mountain waterfall and stream — Born Curious, Led by Instinct, Bound by Pride." },
    { id: "poster-cats-moon", title: "Lunar Cats Conquering — Moon", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-moon.jpg?v=20", webp: "assets/poster-cats-moon.webp?v=20", desc: "Three retro Apollo-era astronaut cats planting their burnt-orange paw-print pennant on the cratered lunar surface beneath a rising Earth." },
    { id: "poster-cats-nijkerk", title: "Born and Breed — Nijkerk", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-nijkerk.jpg?v=20", webp: "assets/poster-cats-nijkerk.webp?v=20", desc: "Born and Breed — Nijkerk: an orange-and-white tabby in a navy knit scarf holding Dutch Gouda and a stroopwafel before Nijkerk's church tower on archival 200 gsm uncoated matte paper." },
    { id: "poster-cats-amersfoort", title: "Born and Breed — Amersfoort", category: "Cats", palette: ["#1c1b1a","#c95b3c","#f4ecdf"], code: "CAT", img: "assets/poster-cats-amersfoort.jpg?v=20", webp: "assets/poster-cats-amersfoort.webp?v=20", desc: "Born and Breed — Amersfoort: a flat-capped tuxedo cat in a mustard scarf holding a stroopwafel and red tulip before Amersfoort's medieval watergate on archival 200 gsm uncoated matte paper." },

    // Category 2: Botanical & Calm (5)
    { id: "poster-olive", title: "Olive Branch Study No. 4", category: "Botanical & Calm", placeholder: true, palette: ["#4d6b57", "#d9c9ad", "#faf5ec"], code: "BC-01", desc: "Placeholder example in Botanical & Calm — soft sage olive boughs on warm cream 200 gsm stock." },
    { id: "poster-monstera", title: "Sunlit Monstera Terracotta", category: "Botanical & Calm", placeholder: true, palette: ["#1e4d45", "#c95b3c", "#f6eee2"], code: "BC-02", desc: "Placeholder example in Botanical & Calm — bold botanical leaves cast against warm terracotta light." },
    { id: "poster-fig", title: "Wild Fig & Ceramic Vase", category: "Botanical & Calm", placeholder: true, palette: ["#5e4b56", "#6b8268", "#f7f1e6"], code: "BC-03", desc: "Placeholder example in Botanical & Calm — hand-thrown stoneware and late-summer figs." },
    { id: "poster-fern", title: "Nordic Fern Pressing", category: "Botanical & Calm", placeholder: true, palette: ["#2d5548", "#a8987d", "#f9f4ea"], code: "BC-04", desc: "Placeholder example in Botanical & Calm — archival herbarium fern silhouette on uncoated matte paper." },
    { id: "poster-citrus", title: "Mediterranean Citrus", category: "Botanical & Calm", placeholder: true, palette: ["#d69a2d", "#2c5a4a", "#faf4e8"], code: "BC-05", desc: "Placeholder example in Botanical & Calm — sunlit lemons and deep forest foliage." },

    // Category 3: Architecture & Interiors (5)
    { id: "poster-reading", title: "The Reading Corner", category: "Architecture & Interiors", placeholder: true, palette: ["#8c5a3c", "#2d4c46", "#f5ede0"], code: "AI-01", desc: "Placeholder example in Architecture & Interiors — warm timber shelves, armchair, and afternoon sun." },
    { id: "poster-courtyard", title: "Mid-Century Courtyard", category: "Architecture & Interiors", placeholder: true, palette: ["#c46a47", "#48636d", "#f6efe4"], code: "AI-02", desc: "Placeholder example in Architecture & Interiors — geometric breeze blocks and desert shadows." },
    { id: "poster-archway", title: "Archway at Golden Hour", category: "Architecture & Interiors", placeholder: true, palette: ["#c97a40", "#7d4f38", "#f8f1e5"], code: "AI-03", desc: "Placeholder example in Architecture & Interiors — plaster arches glowing in late afternoon light." },
    { id: "poster-spiral", title: "Spiral Staircase Study", category: "Architecture & Interiors", placeholder: true, palette: ["#2c3539", "#b59a7a", "#f5eee3"], code: "AI-04", desc: "Placeholder example in Architecture & Interiors — rhythmic architectural geometry in warm ink." },
    { id: "poster-atelier", title: "Atelier Table Still Life", category: "Architecture & Interiors", placeholder: true, palette: ["#3a5a52", "#c87654", "#f8f2e8"], code: "AI-05", desc: "Placeholder example in Architecture & Interiors — sketchbooks, brass lamp, and ceramic mugs." },

    // Category 4: Graphic & Abstract (5)
    { id: "poster-jazz", title: "Midnight Jazz Trio", category: "Graphic & Abstract", placeholder: true, palette: ["#253342", "#d99b38", "#f5eee2"], code: "GC-01", desc: "Placeholder example in Graphic & Abstract — bold mid-century club poster styling." },
    { id: "poster-vinyl", title: "Slow Sunday Vinyl", category: "Graphic & Abstract", placeholder: true, palette: ["#c95b3c", "#1f2b29", "#f6efe3"], code: "GC-02", desc: "Placeholder example in Graphic & Abstract — warm turntable and record sleeve graphic print." },
    { id: "poster-espresso", title: "The Espresso Club", category: "Graphic & Abstract", placeholder: true, palette: ["#593827", "#d49b4b", "#f7f0e4"], code: "GC-03", desc: "Placeholder example in Graphic & Abstract — vintage Italian cafe typography and moka pot." },
    { id: "poster-lighthouse", title: "Coastal Lighthouse Print", category: "Graphic & Abstract", placeholder: true, palette: ["#2d4e5c", "#c95b3c", "#f6efe4"], code: "GC-04", desc: "Placeholder example in Graphic & Abstract — crisp North Sea headland in bold flat colour." },
  ];

  // --- TAB 3: SUPPLIES (5 essentials Amazon-curated products) ---
  const SUPPLIES = [
    {
      id: "supply-acrylic-pens",
      title: "Matte Acrylic Paint Pens — 24-Colour Set",
      tag: "Studio Favourite",
      price: "~€28 on Amazon",
      img: "assets/supplies-acrylic-pens.jpg?v=20",
      webp: "assets/supplies-acrylic-pens.webp?v=20",
      amazonUrl: "https://www.amazon.com/s?k=matte+acrylic+paint+pens+24+set&tag=opuslento-placeholder",
      why: "Opaque, velvety matte coverage that lays flat on 200 gsm uncoated paper with zero bleed-through. The exact look in our interactive slider.",
    },
    {
      id: "supply-detail-pens",
      title: "Fine-Tip Acrylic Markers — 0.7 mm (12-Pack)",
      tag: "For Detailed Pages",
      price: "~€18 on Amazon",
      icon: "nib",
      accent: "#1e4d45",
      amazonUrl: "https://www.amazon.com/s?k=extra+fine+0.7mm+acrylic+paint+pens&tag=opuslento-placeholder",
      why: "Needle-fine 0.7 mm tips for crisp leaves, tiny patterns, and Detailed-level line art without smudging black outlines.",
    },
    {
      id: "supply-coloured-pencils",
      title: "Soft-Core Coloured Pencils — 36-Tin",
      tag: "Soft Shading",
      price: "~€32 on Amazon",
      icon: "pencil",
      accent: "#c95b3c",
      amazonUrl: "https://www.amazon.com/s?k=soft+core+colored+pencils+36+tin&tag=opuslento-placeholder",
      why: "Rich, buttery wax-oil cores that blend smoothly on uncoated matte stock for gentle gradients and calm evening shading.",
    },
    {
      id: "supply-paper-a4",
      title: "Heavyweight 200 gsm Matte A4 Paper (50 Sheets)",
      tag: "Home Printing",
      price: "~€16 on Amazon",
      icon: "paper",
      accent: "#6e563c",
      amazonUrl: "https://www.amazon.com/s?k=200gsm+matte+uncoated+a4+paper&tag=opuslento-placeholder",
      why: "Our exact studio paper weight for printing downloadable Opuslento PDFs at home without warping or marker bleed.",
    },
    {
      id: "supply-backing",
      title: "Protective Backing Sheet (A4/A3)",
      tag: "Clean Edges",
      price: "~€12 on Amazon",
      icon: "paper",
      accent: "#3d5a6c",
      amazonUrl: "https://www.amazon.com/s?k=a3+protective+backing+board+sheet+colouring&tag=opuslento-placeholder",
      why: "Slides under your page so pens never bleed onto the table and edges stay crisp.",
    },
  ];

  // --- Helper: Placeholder SVG artwork ---
  function makePosterPlaceholderSvg(p) {
    const [c1, c2, c3] = p.palette;
    return `
      <div class="ph-poster-art" style="--ph-bg:${c3};--ph-a:${c1};--ph-b:${c2}">
        <svg viewBox="0 0 300 420" width="300" height="420" aria-hidden="true">
          <rect width="300" height="420" fill="${c3}"/>
          <rect x="20" y="20" width="260" height="380" fill="none" stroke="${c1}" stroke-opacity="0.22" stroke-width="1.5"/>
          <circle cx="150" cy="175" r="76" fill="${c2}" fill-opacity="0.22"/>
          <path d="M58 310 Q150 220 242 310 L242 346 L58 346 Z" fill="${c1}" fill-opacity="0.82"/>
          <circle cx="150" cy="162" r="34" fill="${c2}" fill-opacity="0.88"/>
          <line x1="90" y1="74" x2="210" y2="74" stroke="${c1}" stroke-opacity="0.4" stroke-width="1.5"/>
          <text x="150" y="64" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" letter-spacing="2.2" fill="${c1}" fill-opacity="0.7">${p.category.toUpperCase()}</text>
          <text x="150" y="384" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="15" fill="${c1}" fill-opacity="0.85">${p.title}</text>
        </svg>
      </div>
    `;
  }

  function makeLinePlaceholderSvg(item) {
    const c = item.accent || "#1e4d45";
    return `
      <div class="ph-line-art">
        <svg viewBox="0 0 300 380" width="300" height="380" aria-hidden="true">
          <rect width="300" height="380" fill="#fffdf9"/>
          <rect x="22" y="22" width="256" height="336" rx="6" fill="none" stroke="#1c1b1a" stroke-opacity="0.22" stroke-width="1.5" stroke-dasharray="5 5"/>
          <circle cx="150" cy="168" r="62" fill="none" stroke="${c}" stroke-width="2.2"/>
          <path d="M105 225 C120 175, 180 175, 195 225" fill="none" stroke="#1c1b1a" stroke-width="2"/>
          <path d="M150 106 L150 230 M115 150 Q150 130 185 150" fill="none" stroke="${c}" stroke-opacity="0.55" stroke-width="1.6"/>
          <text x="150" y="286" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" letter-spacing="2" fill="#726c64">LINE ART PLACEHOLDER</text>
          <text x="150" y="310" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="13" fill="#1c1b1a">${item.levelLabel || "Kids Ages 3–8"}</text>
        </svg>
      </div>
    `;
  }

  function makeSupplyIconSvg(s) {
    const c = s.accent || "#1e4d45";
    const shapes = {
      nib: `<path d="M90 155 L155 90 L175 110 L110 175 L82 182 Z" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/><circle cx="136" cy="130" r="6" fill="${c}"/><line x1="65" y1="195" x2="215" y2="195" stroke="${c}" stroke-opacity="0.3" stroke-width="2" stroke-dasharray="4 4"/>`,
      pencil: `<g stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"><rect x="76" y="75" width="18" height="105" rx="3" fill="${c}" fill-opacity="0.14"/><rect x="112" y="65" width="18" height="115" rx="3" fill="#e9b949" fill-opacity="0.28"/><rect x="148" y="72" width="18" height="108" rx="3" fill="#1e4d45" fill-opacity="0.18"/><rect x="184" y="80" width="18" height="100" rx="3" fill="#c95b3c" fill-opacity="0.2"/></g>`,
      paper: `<rect x="88" y="58" width="104" height="134" rx="5" fill="#fffdf9" stroke="${c}" stroke-width="2.5"/><rect x="98" y="68" width="104" height="134" rx="5" fill="#faf6ef" stroke="${c}" stroke-width="2.5"/><text x="150" y="142" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="22" fill="${c}">200 gsm</text>`,
      frame: `<rect x="88" y="56" width="104" height="12" rx="3" fill="${c}"/><rect x="94" y="68" width="92" height="114" fill="#fffdf9" stroke="${c}" stroke-opacity="0.35" stroke-width="2"/><rect x="88" y="182" width="104" height="12" rx="3" fill="${c}"/><path d="M120 56 L140 38 L160 56" fill="none" stroke="${c}" stroke-width="2"/>`,
      roll: `<rect x="66" y="86" width="148" height="86" rx="10" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="2.5"/><line x1="96" y1="86" x2="96" y2="172" stroke="${c}" stroke-opacity="0.4" stroke-width="2"/><line x1="126" y1="86" x2="126" y2="172" stroke="${c}" stroke-opacity="0.4" stroke-width="2"/><line x1="156" y1="86" x2="156" y2="172" stroke="${c}" stroke-opacity="0.4" stroke-width="2"/><line x1="186" y1="86" x2="186" y2="172" stroke="${c}" stroke-opacity="0.4" stroke-width="2"/>`,
      kids: `<g stroke-width="2.5"><rect x="78" y="76" width="24" height="106" rx="6" fill="#c95b3c" fill-opacity="0.25" stroke="#c95b3c"/><rect x="114" y="68" width="24" height="114" rx="6" fill="#e9b949" fill-opacity="0.32" stroke="#b98614"/><rect x="150" y="74" width="24" height="108" rx="6" fill="#1e4d45" fill-opacity="0.22" stroke="#1e4d45"/><rect x="186" y="82" width="24" height="100" rx="6" fill="#3d5a6c" fill-opacity="0.22" stroke="#3d5a6c"/></g>`,
    };
    return `
      <div class="supply-graphic-box">
        <svg viewBox="0 0 280 230" width="280" height="230" aria-hidden="true">
          <rect width="280" height="230" fill="#f5efe4"/>
          ${shapes[s.icon] || shapes.nib}
        </svg>
      </div>
    `;
  }

  // --- DOM refs ---
  const tabBtns = document.querySelectorAll("[data-shop-tab]");
  const panels = {
    "line-art": document.getElementById("panel-line-art"),
    posters: document.getElementById("panel-posters"),
    supplies: document.getElementById("panel-supplies"),
  };

  const grownupGrid = document.getElementById("grownup-grid");
  const kidsGrid = document.getElementById("kids-grid");
  const postersGrid = document.getElementById("posters-grid");
  const suppliesGrid = document.getElementById("supplies-grid");

  const grownupSection = document.getElementById("line-art-grownup-section");
  const kidsSection = document.getElementById("line-art-kids-section");
  const diffGroup = document.getElementById("difficulty-filter-group");

  let activeTab = "line-art";
  let audienceFilter = "grown-up";
  let levelFilter = "all";
  let posterCatFilter = "all";

  // --- Render Line Art ---
  function renderLineArt() {
    if (!grownupGrid || !kidsGrid) return;

    const showGrownup = audienceFilter === "grown-up";
    const showKids = audienceFilter === "kids";
    grownupSection.hidden = !showGrownup;
    kidsSection.hidden = !showKids;
    diffGroup.hidden = !showGrownup;

    const filteredGU = GROWNUP_LINE_ART.filter((item) => levelFilter === "all" || item.level === levelFilter);
    grownupGrid.innerHTML = filteredGU.map((item) => {
      const levelClass = item.badgeClass || (item.level === "bold" ? "badge-bold" : item.level === "medium" ? "badge-medium" : "badge-detailed");
      const media = item.img
        ? `<picture><source srcset="${item.webp}" type="image/webp" /><img src="${item.img}" alt="${item.title}" loading="lazy" /></picture>`
        : makeLinePlaceholderSvg(item);
      const secondBadge = item.savingsBadge
        ? `<span class="cat-badge badge-savings">${item.savingsBadge}</span>`
        : item.placeholder
        ? '<span class="cat-badge badge-ph">Placeholder</span>'
        : '';
      const priceHtml = item.compareAt
        ? `${item.price} <s class="cat-price-compare">${item.compareAt}</s>`
        : item.price;
      return `
        <article class="cat-card" data-open-type="line-gu" data-open-id="${item.id}" tabindex="0" role="button" aria-label="View ${item.title}">
          <div class="cat-card-media">
            ${media}
            <span class="cat-badge ${levelClass}">${item.levelLabel}</span>
            ${secondBadge}
          </div>
          <div class="cat-card-body">
            <h3>${item.title}</h3>
            <p class="cat-card-meta">${item.meta || "Grown-Up &middot; Instant PDF"}</p>
            <div class="cat-card-foot">
              <span class="cat-price">${priceHtml}</span>
              <span class="cat-action">Details &rarr;</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    kidsGrid.innerHTML = KIDS_LINE_ART.map((item) => {
      const media = item.img
        ? `<picture><source srcset="${item.webp}" type="image/webp" /><img src="${item.img}" alt="${item.title} cover" loading="lazy" /></picture>`
        : makeLinePlaceholderSvg(item);
      return `
        <article class="cat-card" data-open-type="line-kids" data-open-id="${item.id}" tabindex="0" role="button" aria-label="View ${item.title}">
          <div class="cat-card-media">
            ${media}
            <span class="cat-badge ${item.placeholder ? 'badge-ph' : 'badge-kids'}">${item.badge}</span>
          </div>
          <div class="cat-card-body">
            <h3>${item.title}</h3>
            <p class="cat-card-meta">Kids Ages 3&ndash;8 &middot; 23-Page Storybook PDF</p>
            <div class="cat-card-foot">
              <span class="cat-price">${item.price}</span>
              <span class="cat-action">Details &rarr;</span>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // --- Render Posters (20 across 4 categories) ---
  function renderPosters() {
    if (!postersGrid) return;
    const filtered = POSTERS.filter((p) => posterCatFilter === "all" || p.category === posterCatFilter);
    postersGrid.innerHTML = filtered.map((p) => {
      const media = p.img
        ? `<picture><source srcset="${p.webp}" type="image/webp" /><img src="${p.img}" alt="${p.title} poster print" loading="lazy" /></picture>`
        : makePosterPlaceholderSvg(p);
      return `
        <article class="poster-tile" data-open-type="poster" data-open-id="${p.id}" tabindex="0" role="button" aria-label="${p.title} poster. View size options and details">
          ${media}
        </article>
      `;
    }).join("");
  }

  // --- Render Supplies (5 essentials) ---
  function renderSupplies() {
    if (!suppliesGrid) return;
    suppliesGrid.innerHTML = SUPPLIES.map((s) => {
      const media = s.img
        ? `<picture><source srcset="${s.webp}" type="image/webp" /><img src="${s.img}" alt="${s.title}" loading="lazy" /></picture>`
        : makeSupplyIconSvg(s);
      return `
        <article class="cat-card supply-item-card" id="${s.id}">
          <div class="cat-card-media supply-card-media">
            ${media}
            <span class="cat-badge badge-live">${s.tag}</span>
          </div>
          <div class="cat-card-body">
            <h3>${s.title}</h3>
            <p class="supply-why">${s.why}</p>
            <div class="supply-card-foot">
              <span class="cat-price">${s.price}</span>
              <a href="${s.amazonUrl}" target="_blank" rel="noopener noreferrer sponsored" class="btn btn-primary btn-sm">View on Amazon &rarr;</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // --- Tab switching & URL sync ---
  function setTab(tab, updateUrl = true) {
    if (!panels[tab]) tab = "line-art";
    activeTab = tab;
    tabBtns.forEach((btn) => {
      const on = btn.dataset.shopTab === tab;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    Object.entries(panels).forEach(([key, el]) => {
      if (el) el.hidden = key !== tab;
    });
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", tab);
      window.history.replaceState({}, "", url.toString());
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.dataset.shopTab, true));
  });

  // Audience & Difficulty filters
  document.querySelectorAll("[data-audience]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audienceFilter = btn.dataset.audience;
      document.querySelectorAll("[data-audience]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderLineArt();
    });
  });

  document.querySelectorAll("[data-level]").forEach((btn) => {
    btn.addEventListener("click", () => {
      levelFilter = btn.dataset.level;
      document.querySelectorAll("[data-level]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderLineArt();
    });
  });

  // Poster category filters
  document.querySelectorAll("[data-poster-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      posterCatFilter = btn.dataset.posterCat;
      document.querySelectorAll("[data-poster-cat]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPosters();
    });
  });

  // --- Product Detail Modal ---
  const modal = document.getElementById("product-modal");
  const pmClose = document.getElementById("pm-close");
  const pmMedia = document.getElementById("pm-media");
  const pmBadges = document.getElementById("pm-badges");
  const pmTitle = document.getElementById("pm-title");
  const pmPrice = document.getElementById("pm-price");
  const pmDesc = document.getElementById("pm-desc");
  const pmSizes = document.getElementById("pm-sizes");
  const pmSpecs = document.getElementById("pm-specs");
  const pmActions = document.getElementById("pm-actions");
  const pmColouredWith = document.getElementById("pm-coloured-with");

  let lastTrigger = null;

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger) lastTrigger.focus();
  }

  function openModal(type, id, trigger) {
    if (!modal) return;
    lastTrigger = trigger || null;

    if (type === "poster") {
      const p = POSTERS.find((x) => x.id === id);
      if (!p) return;
      pmMedia.innerHTML = p.img
        ? `<picture><source srcset="${p.webp}" type="image/webp" /><img src="${p.img}" alt="${p.title}" /></picture>`
        : makePosterPlaceholderSvg(p);
      pmBadges.innerHTML = `<span class="cat-badge ${p.placeholder ? 'badge-ph' : 'badge-live'}">${p.placeholder ? 'Example Placeholder' : 'Live Example'}</span><span class="cat-badge badge-medium">${p.category}</span>`;
      pmTitle.textContent = p.title;
      pmDesc.textContent = p.desc;

      let selectedSize = POSTER_SIZES[1]; // default A3
      const renderSizes = () => {
        pmPrice.textContent = `€${selectedSize.price}`;
        pmSizes.hidden = false;
        pmSizes.innerHTML = `
          <p class="pm-sizes-label">Select poster size (200 gsm matte):</p>
          <div class="pm-size-btns">
            ${POSTER_SIZES.map((sz) => `
              <button type="button" class="pm-size-btn ${sz.key === selectedSize.key ? 'is-active' : ''}" data-sz="${sz.key}">
                <strong>${sz.label}</strong>
                <span>${sz.dims} &middot; €${sz.price}</span>
              </button>
            `).join("")}
          </div>
          <p class="pm-ship-note">${selectedSize.ship}</p>
        `;
        pmActions.innerHTML = `<button type="button" class="btn btn-primary btn-lg btn-full" id="pm-demo-cta">Add ${p.title} (${selectedSize.label}) — Preview Only</button><p class="pm-checkout-note">Checkout opens when the store launches.</p>`;
        pmSizes.querySelectorAll("[data-sz]").forEach((b) => {
          b.addEventListener("click", () => {
            selectedSize = POSTER_SIZES.find((s) => s.key === b.dataset.sz) || POSTER_SIZES[1];
            renderSizes();
          });
        });
      };
      renderSizes();

      pmSpecs.innerHTML = [
        "Archival 200 gsm warm-white uncoated matte paper",
        "Fits standard European A4, A3 & 50 × 70 cm frames",
        "Printed to order with rich matte pigment inks",
      ].map((s) => `<li>${s}</li>`).join("");
      pmColouredWith.hidden = false;
    } else {
      const list = type === "line-gu" ? GROWNUP_LINE_ART : KIDS_LINE_ART;
      const item = list.find((x) => x.id === id);
      if (!item) return;

      pmMedia.innerHTML = item.img
        ? `<picture><source srcset="${item.webp}" type="image/webp" /><img src="${item.img}" alt="${item.title}" /></picture>`
        : makeLinePlaceholderSvg(item);
      pmBadges.innerHTML = `<span class="cat-badge ${item.badgeClass || (item.placeholder ? 'badge-ph' : 'badge-live')}">${item.levelLabel || item.badge}</span>${item.savingsText ? `<span class="cat-badge badge-savings">${item.savingsText}</span>` : ''}`;
      pmTitle.textContent = item.title;
      pmPrice.innerHTML = item.compareAt
        ? `${item.price} <s class="pm-price-compare">${item.compareAt}</s> <span class="pm-price-save">${item.savingsText || ''}</span>`
        : item.price;
      pmDesc.textContent = item.desc;
      pmSizes.hidden = true;
      pmSpecs.innerHTML = item.specs.map((s) => `<li>${s}</li>`).join("");
      pmActions.innerHTML = `<button type="button" class="btn btn-primary btn-lg btn-full" id="pm-demo-cta">Instant PDF Download — Preview Only</button><p class="pm-checkout-note">Digital checkout opens when the store launches.</p>`;
      pmColouredWith.hidden = false;
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (pmClose) pmClose.focus();
  }

  // Delegate card clicks & keyboard Enter/Space
  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-type]");
    if (card) {
      openModal(card.dataset.openType, card.dataset.openId, card);
      return;
    }
    const jump = e.target.closest(".pm-supply-jump");
    if (jump) {
      e.preventDefault();
      closeModal();
      setTab("supplies", true);
      const target = document.getElementById(jump.dataset.jumpSupply);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
      return;
    }
    if ((e.key === "Enter" || e.key === " ") && document.activeElement?.matches("[data-open-type]")) {
      e.preventDefault();
      const card = document.activeElement;
      openModal(card.dataset.openType, card.dataset.openId, card);
    }
  });

  if (pmClose) pmClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // --- Initial render & URL param routing ---
  const initParams = new URLSearchParams(window.location.search);
  const initialLevel = initParams.get("level");
  if (initialLevel && document.querySelector(`[data-level="${initialLevel}"]`)) {
    levelFilter = initialLevel;
    document.querySelectorAll("[data-level]").forEach((b) => b.classList.toggle("is-active", b.dataset.level === initialLevel));
  }
  renderLineArt();
  renderPosters();
  renderSupplies();

  const params = new URLSearchParams(window.location.search);
  const hashTab = window.location.hash.replace("#", "");
  const initialTab = params.get("tab") || (panels[hashTab] ? hashTab : "line-art");
  setTab(initialTab, false);

  if (window.location.hash && document.getElementById(hashTab) && !panels[hashTab]) {
    setTimeout(() => {
      const el = document.getElementById(hashTab);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
  }
})();
