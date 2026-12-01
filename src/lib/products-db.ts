import { getDb } from "./mongodb";
import { suitingBrands } from "@/data/suitings";
import { Product, productsData } from "@/data/products";

// An independent collection retires the uniform catalogue without erasing historical records.
const COLLECTION_NAME = "apparel_catalogue";

/**
 * Normalizes MongoDB document into a typed Product object
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function docToProduct(doc: any): Product {
  const { _id, ...rest } = doc;
  return {
    ...rest,
    id: rest.id || _id?.toString(),
  } as Product;
}

/**
 * Initialize this edition once while preserving subsequent admin edits and deletions.
 */
export async function ensureApparelCatalogue(): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  try {
    const coll = db.collection(COLLECTION_NAME);
    const editions = db.collection<{ _id: string }>("catalogue_editions");
    const edition = COLLECTION_NAME + ":suiting-brands-1";
    if (await editions.findOne({ _id: edition })) return true;
    const previousEdition = await editions.findOne({ _id: COLLECTION_NAME });
    const additions = previousEdition
      ? productsData.filter(p => p.category !== "shirts" && p.brand && suitingBrands.includes(p.brand))
      : productsData;

    await coll.createIndex({ id: 1 }, { unique: true });
    // Set only on insert so concurrent workers and retries preserve edited records.
    await coll.bulkWrite(additions.map(product => ({
      updateOne: {
        filter: { id: product.id },
        update: { $setOnInsert: { ...product, createdAt: new Date(), updatedAt: new Date() } },
        upsert: true,
      },
    })));
    await editions.updateOne({ _id: edition }, { $setOnInsert: { _id: edition } }, { upsert: true });
    return true;
  } catch (err) {
    console.error("[RoozTextile DB] Seeding check failed:", err);
  }
  return false;
}

/**
 * Fetch all products from MongoDB with fallback to static catalog
 */
export async function getAllProducts(category?: string, query?: string): Promise<Product[]> {
  const db = await getDb();

  let products: Product[] = [...productsData];

  if (db) {
    try {
      if (!await ensureApparelCatalogue()) throw new Error("Catalogue initialization failed");
      const coll = db.collection(COLLECTION_NAME);
      const docs = await coll.find({}).sort({ createdAt: -1 }).toArray();
      products = docs.map(docToProduct);
    } catch (err) {
      console.error("[RoozTextile DB] Failed to query MongoDB products, using static fallback:", err);
    }
  }

  if (category && category !== "all") {
    products = products.filter(product => product.category === category);
  }

  if (query && query.trim() !== "") {
    const q = query.toLowerCase().trim();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.weave && p.weave.toLowerCase().includes(q))
    );
  }

  return products;
}

/**
 * Get a single product by ID or Slug
 */
export async function getProductById(idOrSlug: string): Promise<Product | null> {
  const db = await getDb();

  if (db) {
    try {
      const coll = db.collection(COLLECTION_NAME);
      if (!await ensureApparelCatalogue()) throw new Error("Catalogue initialization failed");
      const doc = await coll.findOne({
        $or: [{ id: idOrSlug }, { slug: idOrSlug }],
      });
      return doc ? docToProduct(doc) : null;
    } catch (err) {
      console.error("[RoozTextile DB] Error fetching product by ID:", err);
    }
  }

  // Fallback search in static catalog
  const found = productsData.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  return found || null;
}

/**
 * Create a new product in MongoDB
 */
export async function createProduct(data: Partial<Product>): Promise<Product> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database connection unavailable. Please check MONGODB_URI.");
  }

  // Ensure default admin & seed before adding
  await ensureApparelCatalogue();

  const id = data.id || `prod-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const slug =
    data.slug ||
    (data.name
      ? data.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      : id);

  const newProduct: Product = {
    id,
    slug,
    name: data.name || "Untitled Product",
    division: data.division || "institutional",
    category: data.category || "t-shirts",
    categoryLabel: data.categoryLabel || "T-shirts",
    tagline: data.tagline || "",
    fabric: data.fabric || "",
    threadCount: data.threadCount || "",
    gsm: Number(data.gsm) || undefined,
    weave: data.weave || "",
    construction: data.construction || "",
    moq: Number(data.moq) || undefined,
    leadTime: data.leadTime || "",
    features: Array.isArray(data.features) ? data.features : [],
    colors: Array.isArray(data.colors) ? data.colors : [{ name: "Standard", hex: "#11161F" }],
    sizes: Array.isArray(data.sizes) ? data.sizes : ["S", "M", "L", "XL"],
    image: data.image || "/images/showcase/tshirt.webp",
    video: data.video,
    brand: data.brand,
    fabricGroup: data.fabricGroup,
    badge: data.badge || "",
    description: data.description || "",
    careInstructions: data.careInstructions || "",
    embroideryOptions: Array.isArray(data.embroideryOptions) ? data.embroideryOptions : [],
  };

  const coll = db.collection(COLLECTION_NAME);
  await coll.insertOne({
    ...newProduct,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return newProduct;
}

/**
 * Update an existing product in MongoDB
 */
export async function updateProduct(id: string, updates: Partial<Product>): Promise<Product | null> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database connection unavailable. Please check MONGODB_URI.");
  }

  const coll = db.collection(COLLECTION_NAME);

  await ensureApparelCatalogue();

  // Sanitize numeric fields
  const cleanUpdates: Record<string, unknown> = {
    ...updates,
    updatedAt: new Date(),
  };

  if (updates.gsm !== undefined) cleanUpdates.gsm = Number(updates.gsm);
  if (updates.moq !== undefined) cleanUpdates.moq = Number(updates.moq);
  delete cleanUpdates._id;
  delete cleanUpdates.id;

  const result = await coll.findOneAndUpdate(
    { id },
    { $set: cleanUpdates },
    { returnDocument: "after" }
  );

  if (!result) return null;
  return docToProduct(result);
}

/**
 * Delete a product from MongoDB
 */
export async function deleteProduct(id: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database connection unavailable.");
  }

  const coll = db.collection(COLLECTION_NAME);

  // If deleting an item that only existed in static catalog, ensure all other static items are saved
  await ensureApparelCatalogue();

  const res = await coll.deleteOne({ id });
  return res.deletedCount > 0;
}
