export interface MockProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  mrp: number;
  category: string;
  brand: string;
  images: string[];
  rating: number;
  stock: number;
  specs: Record<string, string>;
}

export const mockProducts: MockProduct[] = [
  // --- ELECTRONICS ---
  {
    id: "prod-elec-1",
    name: "AeroSound X1 Noise Cancelling Headphones",
    description: "Experience premium sound with our industry-leading active noise cancellation. Features a 40-hour battery life, quick charge, and comfortable memory foam ear cups for long listening sessions.",
    price: 8999,
    mrp: 14999,
    category: "electronics",
    brand: "AeroSound",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.6,
    stock: 25,
    specs: {
      "Type": "Over-Ear",
      "Connectivity": "Bluetooth 5.2, 3.5mm Aux",
      "Battery Life": "Up to 40 Hours (ANC On)",
      "Charging": "USB-C Fast Charging (10 min = 5 hours)",
      "Water Resistance": "IPX4 Sweat Resistant",
      "Warranty": "1 Year Brand Warranty"
    }
  },
  {
    id: "prod-elec-2",
    name: "VividBook Pro 15.6\" Laptop",
    description: "Powerful computing for professionals and creators. Features the latest Gen Intel Core i7 processor, 16GB high-speed DDR4 RAM, and a superfast 512GB NVMe SSD paired with a stunning Full HD IPS display.",
    price: 64999,
    mrp: 79999,
    category: "electronics",
    brand: "Vivid",
    images: [
      "https://images.unsplash.com/photo-1496181130204-755241544e35?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.8,
    stock: 12,
    specs: {
      "Processor": "Intel Core i7-12700H (12th Gen)",
      "RAM": "16GB DDR4 (Dual Channel)",
      "Storage": "512GB PCIe Gen4 NVMe M.2 SSD",
      "Graphics": "Intel Iris Xe Graphics",
      "Display": "15.6 inch Full HD (1920x1080) IPS, 300 nits",
      "Operating System": "Windows 11 Home",
      "Weight": "1.65 kg"
    }
  },
  {
    id: "prod-elec-3",
    name: "PulseFit Smartwatch 2.0",
    description: "Track your fitness goals, heart rate, sleep quality, and receive real-time notifications. Features a large 1.8-inch AMOLED curved display with 10 days of battery backup and multiple sports modes.",
    price: 3499,
    mrp: 6999,
    category: "electronics",
    brand: "PulseFit",
    images: [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.2,
    stock: 50,
    specs: {
      "Display": "1.8 inch Curved AMOLED (Always-on)",
      "Battery Life": "Up to 10 Days typical usage",
      "Sensors": "Heart Rate, SpO2, Accelerometer, Sleep tracker",
      "Waterproofing": "IP68 dust & water resistant",
      "Sports Modes": "100+ tracking profiles",
      "Compatibility": "Android 6.0+ / iOS 9.0+"
    }
  },
  {
    id: "prod-elec-4",
    name: "NexPhone 13 Ultra",
    description: "Flagship mobile experience. Incredible triple-lens camera system with 108MP main sensor, 120Hz refresh rate Super Retina OLED screen, and all-day power with hypercharge support.",
    price: 54999,
    mrp: 59999,
    category: "electronics",
    brand: "NexOS",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.7,
    stock: 18,
    specs: {
      "Display": "6.7 inch AMOLED, 120Hz Refresh Rate",
      "Processor": "Snapdragon 8 Gen 2 Octa-Core",
      "Rear Camera": "108MP + 12MP + 12MP Triple Setup",
      "Front Camera": "32MP Selfie Camera",
      "RAM": "12GB LPDDR5",
      "Storage": "256GB UFS 4.0",
      "Battery": "5000 mAh with 68W Charging"
    }
  },
  {
    id: "prod-elec-5",
    name: "SoundBlock Portable Wireless Speaker",
    description: "Compact size, gigantic sound. This portable Bluetooth speaker delivers heavy bass, crisp mids, and 360-degree audio coverage. Built to withstand splashes and dust, ideal for outdoor gatherings.",
    price: 2499,
    mrp: 4999,
    category: "electronics",
    brand: "AeroSound",
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.4,
    stock: 45,
    specs: {
      "Output Power": "20W RMS Audio Output",
      "Connectivity": "Bluetooth 5.0, AUX, MicroSD Slot",
      "Battery": "3000 mAh (Up to 12 Hours play time)",
      "Waterproofing": "IPX7 Waterproof",
      "Weight": "450g",
      "Pairing": "TWS Dual-Speaker Link Support"
    }
  },

  // --- FASHION ---
  {
    id: "prod-fash-1",
    name: "Classic Denim Slim Fit Jeans",
    description: "Timeless style meets modern comfort. Crafted from premium stretch denim that moves with you. Features a mid-rise fit, five-pocket styling, and durable double stitching.",
    price: 1899,
    mrp: 2999,
    category: "fashion",
    brand: "RoughWear",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.1,
    stock: 80,
    specs: {
      "Material": "98% Cotton, 2% Elastane",
      "FitType": "Slim Fit",
      "Rise": "Mid-Rise",
      "Stretch": "Slight Stretch for Comfort",
      "Closure": "Button and Zipper Fly",
      "Care Instructions": "Machine wash cold inside out"
    }
  },
  {
    id: "prod-fash-2",
    name: "Retro Urban Sneakers",
    description: "Add a sporty, retro edge to your daily wear. Features a cushiony rubber sole, synthetic leather panels, and breathable mesh lining for all-day comfort and athletic appeal.",
    price: 2499,
    mrp: 4999,
    category: "fashion",
    brand: "RoughWear",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.3,
    stock: 40,
    specs: {
      "Type": "Casual Sneakers",
      "Sole Material": "Non-slip Rubber Sole",
      "Upper Material": "Faux Leather & Mesh",
      "Fastening": "Lace-up",
      "Insole": "Cushioned EVA Foam",
      "Fit": "True to Size"
    }
  },
  {
    id: "prod-fash-3",
    name: "Organic Cotton Regular Crewneck T-Shirt (Pack of 3)",
    description: "Essential trio of basic solid tees. Made from 100% organic cotton, breathable, super soft, and pre-shrunk. Includes classic colors: Black, Navy, and Heather Gray.",
    price: 999,
    mrp: 1999,
    category: "fashion",
    brand: "UrbanBase",
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.5,
    stock: 120,
    specs: {
      "Material": "100% Certified Organic Cotton",
      "Fit": "Regular Fit",
      "Neckline": "Crew Neck",
      "Sleeve": "Short Sleeve",
      "Pack Quantity": "3 T-Shirts",
      "Colors Included": "Black, Navy Blue, Grey"
    }
  },
  {
    id: "prod-fash-4",
    name: "Waterproof Winter Windbreaker Jacket",
    description: "Stay warm and dry. Engineered with a wind-blocking shell and water-repellent coating. Features an adjustable drawstring hood, secure zippered pockets, and elastic cuffs.",
    price: 3299,
    mrp: 5999,
    category: "fashion",
    brand: "RoughWear",
    images: [
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.6,
    stock: 30,
    specs: {
      "Outer Shell": "100% Polyester with DWR (Durable Water Repellent) coating",
      "Lining": "Breathable Mesh Lining",
      "Hood": "Adjustable Drawstring Hood (Detachable)",
      "Pockets": "2 Zipper Hand Pockets, 1 Inside Pocket",
      "Season": "Winter / Monsoon",
      "Weight": "550g"
    }
  },
  {
    id: "prod-fash-5",
    name: "Classic Leather Men's Wallet",
    description: "Sleek and slim bi-fold wallet made from premium full-grain genuine leather. Features RFID blocking technology to safeguard your personal credentials and cards.",
    price: 799,
    mrp: 1499,
    category: "fashion",
    brand: "UrbanBase",
    images: [
      "https://images.unsplash.com/photo-1627124765135-56f33a124031?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1588444839799-eaa434d8b9ad?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.4,
    stock: 90,
    specs: {
      "Material": "100% Genuine Full-Grain Leather",
      "Type": "Bi-fold Wallet",
      "Card Slots": "6 Standard Card Slots, 2 Slip Pockets",
      "Bill Section": "2 Currency Compartments",
      "Security": "RFID Blocking Protection Enabled",
      "Dimensions": "11 cm x 9 cm"
    }
  },

  // --- HOME & KITCHEN ---
  {
    id: "prod-home-1",
    name: "ProBlend 1000W Mixer Grinder & Blender",
    description: "Blends even the toughest ingredients into silky smoothies and fine spices. Comes with three heavy-duty stainless steel jars and high-speed multi-utility stainless steel blades.",
    price: 4599,
    mrp: 7999,
    category: "home",
    brand: "CookMaster",
    images: [
      "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.3,
    stock: 20,
    specs: {
      "Wattage": "1000 Watts",
      "Motor Speed": "22,000 RPM (No load)",
      "Jar Material": "Grade 304 Stainless Steel",
      "Body Material": "Shockproof ABS Plastic",
      "Speed Control": "3 Speeds + Pulse Function",
      "Jars Included": "Wet Jar (1.5L), Dry Jar (1.0L), Chutney Jar (0.4L)"
    }
  },
  {
    id: "prod-home-2",
    name: "AromaPress Espresso Coffee Maker",
    description: "Indulge in rich, barista-style espressos and cappuccinos in the comfort of your kitchen. Features a 15-bar Italian pressure pump and an integrated steam wand for perfect milk froth.",
    price: 7999,
    mrp: 12999,
    category: "home",
    brand: "CookMaster",
    images: [
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.5,
    stock: 15,
    specs: {
      "Pressure": "15 Bar Italian Pump Pressure",
      "Water Tank Capacity": "1.2 Litres (Removable)",
      "Wattage": "850W Power Consumption",
      "Controls": "Manual Espresso & Froth dials",
      "Cup Warmer": "Yes, top-plate heating",
      "Accessories": "Portafilter, Measuring Scoop/Tamper"
    }
  },
  {
    id: "prod-home-3",
    name: "Modern Geometric Ceramic Table Lamp",
    description: "Brighten up your study or bedside table with this sleek, minimalist ceramic table lamp. Comes with an elegant fabric shade that diffuses light warm and evenly.",
    price: 1499,
    mrp: 2499,
    category: "home",
    brand: "DecoSpace",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.2,
    stock: 35,
    specs: {
      "Base Material": "Glazed Textured Ceramic",
      "Shade Material": "Premium Linen Fabric",
      "Bulb Holder": "E27 Thread (Bulb not included)",
      "Cord Length": "1.5 Meters with Inline Switch",
      "Dimensions": "Height: 40 cm, Shade Diameter: 22 cm",
      "Style": "Modern Minimalist"
    }
  },
  {
    id: "prod-home-4",
    name: "Ergonomic Memory Foam Sleep Pillow",
    description: "Designed scientifically to support your neck, head, and shoulders, preventing morning stiffness. Conforms closely to your posture and keeps shape through years of use.",
    price: 1299,
    mrp: 2499,
    category: "home",
    brand: "DecoSpace",
    images: [
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.4,
    stock: 60,
    specs: {
      "Material": "100% High-Density Slow Rebound Memory Foam",
      "Cover": "Hypoallergenic Bamboo Fabric Cover (Washable)",
      "Firmness": "Medium Support",
      "Dimensions": "60 cm x 40 cm x 11 cm",
      "Certifications": "CertiPUR-US Certified Foam"
    }
  },
  {
    id: "prod-home-5",
    name: "Non-Stick Ceramic Cookware Set (3 Pieces)",
    description: "Eco-friendly, toxin-free cooking. Includes a frying pan, kadhai with lid, and a flat tawa. Requires minimal oil due to its dual-layer food-grade non-stick coating.",
    price: 2999,
    mrp: 4999,
    category: "home",
    brand: "CookMaster",
    images: [
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.3,
    stock: 22,
    specs: {
      "Coating": "PFOA & PTFE-free Ceramic Coating",
      "Base Type": "Induction and Gas Compatible Base",
      "Handle": "Cool-Touch Bakelite Handles",
      "Lid": "Tempered Glass Lid with Steam Vent",
      "Thickness": "3.2 mm Heavy Duty Gauge"
    }
  },

  // --- GROCERY ---
  {
    id: "prod-groc-1",
    name: "Premium Royal Basmati Rice (5kg Bag)",
    description: "Naturally aged long-grain basmati rice. Known for its distinct sweet aroma, fluffy texture, and slender grains that double in length when cooked. Perfect for Biryani and Pulao.",
    price: 749,
    mrp: 990,
    category: "grocery",
    brand: "FarmPure",
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.6,
    stock: 150,
    specs: {
      "Weight": "5 kg",
      "Grain Length": "Avg. 8.35 mm",
      "Aging": "Aged for 12-24 Months",
      "Diet Type": "Vegetarian, Gluten-Free",
      "Shelf Life": "24 Months"
    }
  },
  {
    id: "prod-groc-2",
    name: "Cold Pressed Virgin Olive Oil (1 Litre)",
    description: "100% natural, single-source extraction from Spanish olives. Unrefined olive oil packed with antioxidants and healthy monounsaturated fats. Ideal for salads, dressings, and light sautéing.",
    price: 899,
    mrp: 1299,
    category: "grocery",
    brand: "FarmPure",
    images: [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.5,
    stock: 80,
    specs: {
      "Volume": "1 Litre",
      "Extraction": "Cold-Pressed & Extra Virgin",
      "Source": "Olives harvested in Spain",
      "Packaging": "Dark Glass Bottle (Preserves nutrients)",
      "Acidity Level": "Less than 0.8%"
    }
  },
  {
    id: "prod-groc-3",
    name: "Organic Darjeeling Whole Leaf Black Tea",
    description: "Sourced directly from certified estates in Darjeeling. Mild, muscatel flavour notes with a rich golden liquor color. A refreshing tea to kickstart your day.",
    price: 349,
    mrp: 499,
    category: "grocery",
    brand: "HerbalSip",
    images: [
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.2,
    stock: 110,
    specs: {
      "Weight": "250g Loose Leaf",
      "Type": "Single Estate Black Tea",
      "Flavour Profile": "Mellow and Floral (Muscatel)",
      "Grade": "FTGFOP1 (Fine Tippy Golden Flowery Orange Pekoe 1)",
      "Origin": "Darjeeling, India"
    }
  },
  {
    id: "prod-groc-4",
    name: "Raw Himalayan Multi-Flower Honey",
    description: "Pure, unfiltered, and unpasteurized organic honey gathered from high-altitude wild blossoms. Retains natural enzymes, pollen, and therapeutic compounds.",
    price: 299,
    mrp: 399,
    category: "grocery",
    brand: "HerbalSip",
    images: [
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.4,
    stock: 95,
    specs: {
      "Weight": "500g",
      "Type": "Raw, Unpasteurized & 100% Pure",
      "Origin": "Himalayan Foothills",
      "Packaging": "Shatterproof Jar",
      "Crystallization": "Natural property of raw honey (soak in warm water to liquefy)"
    }
  },
  {
    id: "prod-groc-5",
    name: "Gourmet Dark Chocolate Bar (75% Cocoa)",
    description: "Rich, velvety dark chocolate crafted from fine single-origin cocoa beans. Handcrafted with subtle hints of sea salt and almonds for a perfect balance of bittersweet flavor.",
    price: 199,
    mrp: 250,
    category: "grocery",
    brand: "FarmPure",
    images: [
      "https://images.unsplash.com/photo-1606312440539-76884b6d2a12?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1548907040-4d42b52115ca?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.7,
    stock: 200,
    specs: {
      "Weight": "80g",
      "Cocoa Percentage": "75% Cocoa Solid content",
      "Ingredients": "Cocoa Mass, Organic Sugar, Sea Salt, Roasted Almonds",
      "Allergens": "Contains nuts. Dairy-free / Vegan friendly",
      "Origin": "Single Estate, South India"
    }
  },

  // --- BEAUTY & PERSONAL CARE ---
  {
    id: "prod-beau-1",
    name: "Hydrating Aloe Vera & Green Tea Face Wash",
    description: "Gently washes away dirt and pollutants without stripping vital oils. Packed with natural aloe extracts and cooling green tea antioxidants to soothe sensitive skin.",
    price: 299,
    mrp: 499,
    category: "beauty",
    brand: "GlowNature",
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.2,
    stock: 120,
    specs: {
      "Volume": "150 ml",
      "Skin Type": "Suitable for All Skin Types",
      "Key Ingredients": "Aloe Vera Juice, Organic Green Tea, Cucumber extract",
      "Chemical Policy": "Paraben-free, Sulphate-free, Cruelty-free",
      "Form": "Gel Face Wash"
    }
  },
  {
    id: "prod-beau-2",
    name: "Vitamin C Radiance Face Serum",
    description: "Brighten dark spots and hyperpigmentation with this ultra-lightweight Vitamin C serum. Absorbs instantly to provide intense hydration, boosting collagen production.",
    price: 499,
    mrp: 899,
    category: "beauty",
    brand: "GlowNature",
    images: [
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.4,
    stock: 85,
    specs: {
      "Volume": "30 ml",
      "Active Concentration": "15% Stable Vitamin C (Ethyl Ascorbic Acid)",
      "Benefits": "Anti-ageing, Skin Brightening, Spot Reduction",
      "Usage": "Apply 3-4 drops during Morning and Evening skincare routine",
      "Fragrance": "Fragrance-free formula"
    }
  },
  {
    id: "prod-beau-3",
    name: "Intense Nourishing Hair Oil (Argan & Onion)",
    description: "Revitalize weak, breaking hair. This nutrient-rich oil combines Moroccan Argan oil with cold-pressed Red Onion extracts to promote healthy growth and control hair fall.",
    price: 399,
    mrp: 699,
    category: "beauty",
    brand: "SilkSilk",
    images: [
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.1,
    stock: 90,
    specs: {
      "Volume": "200 ml",
      "Key Ingredients": "Argan Oil, Red Onion Extract, Coconut & Castor Oil",
      "Scent": "Natural pleasant herbal fragrance (no onion odour)",
      "Target": "Dry hair, Hair fall control, Split-end repair",
      "Form": "Lightweight Non-sticky Hair Oil"
    }
  },
  {
    id: "prod-beau-4",
    name: "Eau De Parfum - Ocean Breeze For Men",
    description: "A fresh aquatic fragrance that lasts all day. Exudes base notes of cedarwood and amber wood, mid notes of sea salt, and top notes of fresh citrus and lavender.",
    price: 1299,
    mrp: 1999,
    category: "beauty",
    brand: "SilkSilk",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.3,
    stock: 45,
    specs: {
      "Volume": "100 ml",
      "Type": "Eau De Parfum (EDP)",
      "Concentration": "15-20% Perfume oil content",
      "Longevity": "Up to 8-12 Hours",
      "Fragrance Family": "Fresh Aquatic & Woody"
    }
  },
  {
    id: "prod-beau-5",
    name: "Ultra Shield Matte Sunscreen SPF 50",
    description: "Broad-spectrum protection against UVA and UVB rays. A non-greasy, water-resistant formula that leaves a seamless matte finish without leaving any white cast.",
    price: 349,
    mrp: 599,
    category: "beauty",
    brand: "GlowNature",
    images: [
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.5,
    stock: 140,
    specs: {
      "Weight": "50g",
      "SPF": "SPF 50 with PA+++ Protection",
      "Finish": "Ultra-matte & dry touch",
      "Water Resistance": "Sweat & Water resistant for 80 mins",
      "Filters": "Hybrid Sunscreen (Physical & Chemical filters)"
    }
  },

  // --- SPORTS & FITNESS ---
  {
    id: "prod-spor-1",
    name: "High-Density Anti-Slip Yoga Mat",
    description: "Extra thick 6mm yoga mat protects knees and elbows during intensive flows. Double-sided non-slip surface grips the floor tightly. Comes with a carrying strap.",
    price: 999,
    mrp: 1999,
    category: "sports",
    brand: "FlexiFit",
    images: [
      "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.5,
    stock: 55,
    specs: {
      "Thickness": "6 mm High-Density cushioning",
      "Material": "Eco-Friendly TPE (Biodegradable & PVC-free)",
      "Dimensions": "183 cm x 61 cm (72\" x 24\")",
      "Weight": "850g",
      "Included": "Free Elastic Carry Strap"
    }
  },
  {
    id: "prod-spor-2",
    name: "Adjustable Hex Dumbbell Set (10kg Total)",
    description: "Perfect for home strength training. Includes solid iron plate weights with rubber hex coatings to avoid floor damage. Features chrome-plated handles with textured cross grips.",
    price: 1999,
    mrp: 3999,
    category: "sports",
    brand: "FlexiFit",
    images: [
      "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.4,
    stock: 20,
    specs: {
      "Total Weight": "10 kg Set (5kg x 2 Dumbbells)",
      "Material": "Solid Cast Iron inner with Premium Rubber coating",
      "Handle Style": "Ergonomic Knurled Steel Grip",
      "Shape": "Anti-roll Hexagonal Design",
      "Target Workout": "Biceps curl, shoulder press, lunges"
    }
  },
  {
    id: "prod-spor-3",
    name: "Stainless Steel Insulated Sports Flask",
    description: "Double-walled vacuum insulation keeps liquids ice-cold for 24 hours or piping hot for 12 hours. Features a leak-proof straw lid and tough scratch-resistant powder coat.",
    price: 799,
    mrp: 1499,
    category: "sports",
    brand: "AquaFlask",
    images: [
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.6,
    stock: 75,
    specs: {
      "Capacity": "750 ml",
      "Material": "18/8 Pro-Grade Stainless Steel",
      "Insulation": "Double-Wall Vacuum Insulation",
      "Lid Style": "Leak-proof Spout Lid + Carry handle",
      "BPA Status": "100% BPA-Free & Non-toxic"
    }
  },
  {
    id: "prod-spor-4",
    name: "Speed-Jump Premium Skipping Rope",
    description: "Elevate your cardio conditioning. Engineered with high-precision ball bearings for smooth, tangle-free rotation. Fully adjustable steel wire cable covered in soft PVC protection.",
    price: 399,
    mrp: 799,
    category: "sports",
    brand: "FlexiFit",
    images: [
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.2,
    stock: 130,
    specs: {
      "Rope Length": "3 Meters (Fully adjustable for any height)",
      "Cable Material": "Braided Steel Wire with Protective PVC sheath",
      "Bearings": "360-degree High-Speed Ball Bearings",
      "Handles": "Sweat-absorbent Non-slip foam handles",
      "Weight": "170g"
    }
  },
  {
    id: "prod-spor-5",
    name: "Pro-Grip Basketball Size 7",
    description: "Designed for indoor and outdoor intense plays. Covered in custom deep-pebbled composite leather ensuring ultimate grip control. Standard official size and weight.",
    price: 1199,
    mrp: 2499,
    category: "sports",
    brand: "FlexiFit",
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519766304817-4f37bda74a27?w=800&auto=format&fit=crop&q=80"
    ],
    rating: 4.5,
    stock: 40,
    specs: {
      "Size": "Size 7 (Official Mens Regulation Size: 29.5\")",
      "Material": "Composite Leather + Pebbled Texture",
      "Bladder": "Butyl bladder for long-term air retention",
      "Playable Surface": "Indoor Wooden courts & Outdoor Concrete courts",
      "Inflation Pressure": "7-9 PSI"
    }
  }
];

export const IMAGE_PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%23cbd5e1' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'><rect width='18' height='18' x='3' y='3' rx='2' ry='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'/></svg>";
