import type { Product, Recipe, BlogPost, Review } from './types';

// ==========================================
// OFFLINE BACKUP DATA MODULE
// ==========================================

export const OFFLINE_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Caramel Kaya",
    slug: "caramel-kaya",
    itemGroupId: "caramel-kaya-200g",
    description: "Deep, slow-caramelized coconut jam with a rich butterscotch finish. Perfectly cooked over low heat for a rich caramel texture.",
    basePrice: 450,
    image: "https://images.unsplash.com/photo-1586788224331-947f68671cf1?q=80&w=600&auto=format&fit=crop",
    variants: [
      {
        sku: "CK-200G-CLASSIC",
        recipeType: "Classic",
        price: 450,
        stockQuantity: 100,
        inStock: true,
        image: "https://images.unsplash.com/photo-1586788224331-947f68671cf1?q=80&w=600&auto=format&fit=crop",
        ingredients: "Organic coconut milk, raw cane sugar, pasture-raised egg yolks, unsalted butter, sea salt.",
        nutritionNotes: "Calories: 78 kcal per serving (15g). Fat: 4g, Carbs: 9g, Protein: 1g.",
        variantDescription: "Traditional egg-based recipe caramel kaya. Velvet finish with rich pasture eggs."
      },
      {
        sku: "CK-200G-VEGAN",
        recipeType: "Vegan",
        price: 450,
        stockQuantity: 50,
        inStock: true,
        image: "https://images.unsplash.com/photo-1586788224331-947f68671cf1?q=80&w=600&auto=format&fit=crop",
        ingredients: "Organic coconut cream, raw cane sugar, organic pandan extract, sea salt, agar-agar.",
        nutritionNotes: "Calories: 78 kcal per serving (15g). Fat: 4.5g, Carbs: 9g, Protein: 0.5g.",
        variantDescription: "Plant-based caramel kaya. Double-boiled with premium coconut cream and agar-agar."
      }
    ]
  },
  {
    id: "2",
    name: "Pandan Kaya",
    slug: "pandan-kaya",
    itemGroupId: "pandan-kaya-200g",
    description: "Earthy, fragrant, and herbaceous coconut jam infused with fresh pandan leaf extract. The quintessence of Southeast Asian breakfasts.",
    basePrice: 450,
    image: "https://images.unsplash.com/photo-1621510456681-23a23cfb5f57?q=80&w=600&auto=format&fit=crop",
    variants: [
      {
        sku: "PK-200G-CLASSIC",
        recipeType: "Classic",
        price: 450,
        stockQuantity: 80,
        inStock: true,
        image: "https://images.unsplash.com/photo-1621510456681-23a23cfb5f57?q=80&w=600&auto=format&fit=crop",
        ingredients: "Fresh pandan leaf extract, organic coconut milk, raw sugar, pasture-raised egg yolks, sea salt.",
        nutritionNotes: "Calories: 72 kcal per serving (15g). Fat: 3.5g, Carbs: 8g, Protein: 1g.",
        variantDescription: "Traditional kopitiam recipe pandan kaya. Smooth and velvet, cooked in small batches."
      },
      {
        sku: "PK-200G-VEGAN",
        recipeType: "Vegan",
        price: 450,
        stockQuantity: 30,
        inStock: true,
        image: "https://images.unsplash.com/photo-1621510456681-23a23cfb5f57?q=80&w=600&auto=format&fit=crop",
        ingredients: "Fresh pandan leaf extract, organic coconut cream, raw sugar, arrowroot starch, sea salt.",
        nutritionNotes: "Calories: 72 kcal per serving (15g). Fat: 4g, Carbs: 8g, Protein: 0.5g.",
        variantDescription: "Plant-based pandan kaya. Clean label starch-thickened pandan infusion."
      }
    ]
  },
  {
    id: "3",
    name: "Cardamom Kaya",
    slug: "cardamom-kaya",
    itemGroupId: "cardamom-kaya-200g",
    description: "A warm, aromatic twist on traditional kaya jam, infused with green cardamoms from the Western Ghats.",
    basePrice: 475,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
    variants: [
      {
        sku: "CDK-200G-CLASSIC",
        recipeType: "Classic",
        price: 475,
        stockQuantity: 40,
        inStock: true,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
        ingredients: "Organic coconut milk, raw sugar, pasture-raised egg yolks, crushed green cardamom seeds, sea salt.",
        nutritionNotes: "Calories: 75 kcal per serving (15g). Fat: 3.8g, Carbs: 8.5g, Protein: 1g.",
        variantDescription: "Egg-based cardamom kaya. Intensely aromatic cardamom infusion."
      },
      {
        sku: "CDK-200G-VEGAN",
        recipeType: "Vegan",
        price: 475,
        stockQuantity: 20,
        inStock: true,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop",
        ingredients: "Organic coconut cream, raw sugar, crushed green cardamom seeds, arrowroot starch, sea salt.",
        nutritionNotes: "Calories: 75 kcal per serving (15g). Fat: 4.2g, Carbs: 8.5g, Protein: 0.5g.",
        variantDescription: "Vegan green cardamom spread. Plant-based luxury."
      }
    ]
  },
  {
    id: "4",
    name: "Mango Dessert Kaya",
    slug: "mango-dessert-kaya",
    itemGroupId: "mango-dessert-kaya-200g",
    description: "Alphonso mangoes cooked with rich coconut cream, serving as a bright, seasonal tropical dessert jam.",
    basePrice: 475,
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
    variants: [
      {
        sku: "MDK-200G-CLASSIC",
        recipeType: "Classic",
        price: 475,
        stockQuantity: 60,
        inStock: true,
        image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
        ingredients: "Alphonso mango puree, organic coconut milk, raw sugar, pasture-raised egg yolks, sea salt.",
        nutritionNotes: "Calories: 82 kcal per serving (15g). Fat: 3g, Carbs: 12g, Protein: 0.8g.",
        variantDescription: "Classic egg-rich mango kaya. Creamy texture with natural Alphonso puree."
      },
      {
        sku: "MDK-200G-VEGAN",
        recipeType: "Vegan",
        price: 475,
        stockQuantity: 0,
        inStock: false, // Out of stock to test waitlists
        image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=600&auto=format&fit=crop",
        ingredients: "Alphonso mango puree, organic coconut cream, raw sugar, sea salt, agar-agar.",
        nutritionNotes: "Calories: 82 kcal per serving (15g). Fat: 3.5g, Carbs: 12g, Protein: 0.4g.",
        variantDescription: "Plant-based mango spread. Light, tropical summer spread."
      }
    ]
  },
  {
    id: "5",
    name: "Saffron Kaya",
    slug: "saffron-kaya",
    itemGroupId: "saffron-kaya-200g",
    description: "An ultra-luxury golden-hued spread made with select threads of steep Kashmiri Saffron.",
    basePrice: 650,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=600&auto=format&fit=crop",
    variants: [
      {
        sku: "SK-200G-CLASSIC",
        recipeType: "Classic",
        price: 650,
        stockQuantity: 20,
        inStock: true,
        image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=600&auto=format&fit=crop",
        ingredients: "Kashmiri saffron threads, organic coconut milk, raw sugar, pasture-raised egg yolks, sea salt.",
        nutritionNotes: "Calories: 80 kcal per serving (15g). Fat: 4g, Carbs: 10g, Protein: 1g.",
        variantDescription: "Golden classic saffron kaya. Royal breakfast spread."
      },
      {
        sku: "SK-200G-VEGAN",
        recipeType: "Vegan",
        price: 650,
        stockQuantity: 15,
        inStock: true,
        image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=600&auto=format&fit=crop",
        ingredients: "Kashmiri saffron threads, organic coconut cream, raw sugar, arrowroot starch, sea salt.",
        nutritionNotes: "Calories: 80 kcal per serving (15g). Fat: 4.5g, Carbs: 10g, Protein: 0.5g.",
        variantDescription: "Vegan kashmiri saffron spread. Golden luxury for pancakes and toast."
      }
    ]
  }
];

export const OFFLINE_RECIPES: Recipe[] = [
  {
    id: "r1",
    title: "Classic Kopitiam Kaya Toast",
    slug: "classic-kaya-toast",
    image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=600&auto=format&fit=crop",
    prepTime: "5 mins",
    cookTime: "5 mins",
    totalTime: "10 mins",
    difficulty: "Easy",
    servings: 2,
    ingredients: [
      { name: "Thick white sandwich bread", amount: "4 slices" },
      { name: "Moh Kaya Pandan Classic", amount: "4 tbsp" },
      { name: "Salted butter (cold, sliced)", amount: "30g" }
    ],
    instructions: [
      {
        stepNumber: 1,
        title: "Toast Bread",
        text: "Toast the bread slices over a cast iron skillet on high heat until dry and charred at the edges."
      },
      {
        stepNumber: 2,
        title: "Slice Toast",
        text: "Carefully slice each piece of toasted bread horizontally to make ultra-thin crispy sandwich skins."
      },
      {
        stepNumber: 3,
        title: "Spread & Add Butter",
        text: "Generously spread Moh Kaya Pandan Classic on both toasted skins. Layer cold salted butter slices on top. Sandwich together and cut diagonally."
      }
    ],
    tips: "Ensure the butter is ice cold. The temperature contrast between hot crispy toast and cold salty butter is key.",
    pairedProductSku: "PK-200G-CLASSIC",
    recipeCategory: "Breakfast",
    calories: 240
  }
];

export const OFFLINE_JOURNAL: BlogPost[] = [
  {
    id: "j1",
    title: "The Art of the Slow Morning",
    slug: "art-of-slow-morning",
    date: "June 10, 2026",
    author: "Anokhi Dasgupta",
    excerpt: "Why we believe in turning breakfast back into a slow, digital-free, intentional morning ritual.",
    content: "<p class='editorial-drop-cap'>I</p><p>n our fast-paced urban lives, mornings have become a race. We scroll through email notifications before our feet touch the ground, drink coffees standing up, and skip breakfast. At Moh Kaya, we advocate for a return to the slow morning. A time to boil soft eggs, toast sourdough bread over direct flame, and watch pandan kaya melt onto cold salted butter. It is not about wasting time; it is about reclaiming the first hours of the day.</p>",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop",
    tags: ["Founder Story", "Slow Living"]
  }
];

export const OFFLINE_REVIEWS: Review[] = [
  {
    id: "rev1",
    reviewerName: "Siddharth M.",
    rating: 5,
    text: "The Pandan Kaya is absolutely sublime. Authentic taste that matches the best kopitiams in Singapore. Natural green color, not fake artificial green.",
    date: "May 20, 2026",
    reviewerPhotoUrl: "",
    isFeatured: true
  },
  {
    id: "rev2",
    reviewerName: "Nisha Rao",
    rating: 5,
    text: "I was doubtful about the Vegan Caramel Kaya, but it is delicious! Extremely smooth, rich coconut cream flavor, and perfectly sweet.",
    date: "June 02, 2026",
    reviewerPhotoUrl: "",
    isFeatured: true
  }
];

// ==========================================
// API CLIENT IMPLEMENTATIONS
// ==========================================

const API_BASE = import.meta.env.PUBLIC_WORDPRESS_API_URL || "https://cms.mohkaya.com/wp-json";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_BASE}/wc/v3/products`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    // In production, map WooCommerce API products response to Product interface
    return OFFLINE_PRODUCTS; 
  } catch (e) {
    console.warn("WooCommerce API inaccessible. Falling back to offline product catalog.");
    return OFFLINE_PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await fetchProducts();
  return products.find(p => p.slug === slug);
}

export async function fetchRecipes(): Promise<Recipe[]> {
  try {
    const res = await fetch(`${API_BASE}/wp/v2/recipes`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    return OFFLINE_RECIPES;
  } catch (e) {
    console.warn("WordPress CPT Recipes API offline. Falling back to offline recipes.");
    return OFFLINE_RECIPES;
  }
}

export async function getRecipeBySlug(slug: string): Promise<Recipe | undefined> {
  const recipes = await fetchRecipes();
  return recipes.find(r => r.slug === slug);
}

export async function fetchJournalPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${API_BASE}/wp/v2/posts`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    return OFFLINE_JOURNAL;
  } catch (e) {
    console.warn("WordPress Posts API offline. Falling back to offline journal.");
    return OFFLINE_JOURNAL;
  }
}

export async function getJournalPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await fetchJournalPosts();
  return posts.find(p => p.slug === slug);
}

export async function fetchReviews(): Promise<Review[]> {
  try {
    const res = await fetch(`${API_BASE}/wp/v2/reviews`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    return OFFLINE_REVIEWS;
  } catch (e) {
    console.warn("WordPress Reviews CPT API offline. Serving offline cached reviews.");
    return OFFLINE_REVIEWS;
  }
}
