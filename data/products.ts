export type CatalogProduct = {
  id: string;
  cmsId: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image: string;
  images: string[];
  stock: number;
  category: string;
};

const image = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const sampleProducts: CatalogProduct[] = [
  ["woven-weekender", "Woven Weekender", "A structured carryall made with recycled canvas and hand-finished leather tabs.", 14900, "travel", "photo-1523381210434-271e8be1f52b"],
  ["ceramic-pour-over", "Ceramic Pour Over", "A kiln-fired coffee dripper with ribbed channels for consistent morning brews.", 4200, "kitchen", "photo-1495474472287-4d71bcdd2085"],
  ["linen-field-jacket", "Linen Field Jacket", "A breathable utility jacket with corozo buttons and deep patch pockets.", 12800, "apparel", "photo-1489987707025-afc232f7ea0f"],
  ["brass-desk-lamp", "Brass Desk Lamp", "A compact task lamp with a warm dimmer and weighted matte base.", 8900, "home", "photo-1507473885765-e6ed057f782c"],
  ["modular-shelf-kit", "Modular Shelf Kit", "Stackable ash wood shelves for books, plants, and small-space displays.", 19600, "home", "photo-1555041469-a586c61ea9bc"],
  ["trail-knit-sneaker", "Trail Knit Sneaker", "A lightweight knit sneaker with a grippy recycled rubber outsole.", 11700, "footwear", "photo-1542291026-7eec264c27ff"],
  ["glass-storage-set", "Glass Storage Set", "Six borosilicate containers with bamboo lids for tidy pantry storage.", 6400, "kitchen", "photo-1581783898377-1c85bf937427"],
  ["daily-planner", "Daily Planner", "A lay-flat planner with undated weekly spreads and dot-grid project pages.", 2800, "office", "photo-1517971129774-8a2b38fa128e"],
  ["alpaca-throw", "Alpaca Throw", "A soft alpaca blend throw with subtle colorblocking and blanket stitching.", 13200, "home", "photo-1505693416388-ac5ce068fe85"],
  ["copper-watering-can", "Copper Watering Can", "A narrow-spout watering can designed for indoor herbs and houseplants.", 5600, "garden", "photo-1485955900006-10f4d324d411"],
  ["canvas-apron", "Canvas Apron", "A sturdy shop apron with cross-back straps and divided tool pockets.", 4600, "kitchen", "photo-1556911220-bff31c812dba"],
  ["walnut-key-tray", "Walnut Key Tray", "A carved walnut tray for keys, cards, and bedside essentials.", 3900, "home", "photo-1513519245088-0e12902e5a38"],
  ["compact-duffel", "Compact Duffel", "A cabin-friendly duffel with a shoe sleeve and quick-access laptop panel.", 12100, "travel", "photo-1553062407-98eeb64c6a62"],
  ["cotton-overshirt", "Cotton Overshirt", "A garment-dyed overshirt cut for layering across seasons.", 9800, "apparel", "photo-1506629905607-d405b7a30db9"],
  ["stoneware-dinner-set", "Stoneware Dinner Set", "Four place settings of speckled stoneware with satin glaze finish.", 17400, "kitchen", "photo-1610701596007-11502861dcfa"],
  ["leather-card-case", "Leather Card Case", "A slim vegetable-tanned card case with four pockets and a center slot.", 5200, "accessories", "photo-1553062407-98eeb64c6a45"],
  ["ambient-speaker", "Ambient Speaker", "A fabric-wrapped Bluetooth speaker tuned for warm room-filling sound.", 15900, "tech", "photo-1545454675-3531b543be5d"],
  ["studio-notebook-pack", "Studio Notebook Pack", "Three thread-bound notebooks with recycled covers and fountain-safe paper.", 2400, "office", "photo-1531346680769-a1d79b57de5c"],
  ["cashmere-beanie", "Cashmere Beanie", "A rib-knit beanie made from responsibly sourced cashmere.", 7600, "apparel", "photo-1576871337622-98d48d1cf531"],
  ["chef-knife", "Chef Knife", "An eight-inch stainless chef knife with a balanced pakkawood handle.", 13800, "kitchen", "photo-1593618998160-e34014e67546"]
].map(([slug, name, description, price, category, photoId], index) => ({
  id: `prod_${String(index + 1).padStart(3, "0")}`,
  cmsId: `cms_${String(index + 1).padStart(3, "0")}`,
  slug: slug as string,
  name: name as string,
  description: description as string,
  price: price as number,
  currency: "USD",
  image: image(photoId as string),
  images: [image(photoId as string), image("photo-1441986300917-64674bd600d8")],
  stock: 12 + index,
  category: category as string
}));
