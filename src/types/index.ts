// Unified book model across Shopify Storefront API and fallback preview catalog
export interface Book {
  id: string;
  variantId?: string;
  handle: string;
  title: string;
  author: string;
  language: "marathi" | "english";
  price: number;
  compareAtPrice?: number;
  coverImage: string;
  coverImageAlt: string;
  description?: string;
  publisher?: string;
  isbn?: string;
  pageCount?: number;
  format?: string;
  edition?: string;
  categories: string[];
  availableForSale: boolean;
  quantityAvailable?: number;
  isSample?: boolean;
}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description?: string;
  image?: string;
  books: Book[];
}

// Navigation
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Shopping Cart
export interface CartItem {
  book: Book;
  quantity: number;
}

