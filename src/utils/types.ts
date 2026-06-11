// TypeScript interfaces for Moh Kaya data types

export interface ProductVariant {
  sku: string;
  recipeType: 'Classic' | 'Vegan';
  price: number;
  stockQuantity: number;
  inStock: boolean;
  image: string;
  ingredients: string;
  nutritionNotes: string;
  variantDescription: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  itemGroupId: string;
  description: string;
  basePrice: number;
  image: string;
  variants: ProductVariant[];
}

export interface RecipeIngredient {
  name: string;
  amount: string;
  note?: string;
}

export interface RecipeInstructionStep {
  stepNumber: number;
  title: string;
  text: string;
  image?: string;
  videoUrl?: string;
}

export interface Recipe {
  id: string;
  title: string;
  slug: string;
  image: string;
  prepTime: string;
  cookTime: string;
  totalTime: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  servings: number;
  ingredients: RecipeIngredient[];
  instructions: RecipeInstructionStep[];
  tips: string;
  pairedProductSku: string;
  calories?: number;
  recipeCategory: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  image: string;
  tags: string[];
}

export interface Review {
  id: string;
  reviewerName: string;
  rating: number; // 1 to 5
  text: string;
  date: string;
  reviewerPhotoUrl: string;
  isFeatured: boolean;
}
