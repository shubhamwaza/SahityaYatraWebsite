import { shopifyFetch, isShopifyConfigured } from "./client";
import {
  ShopifyProduct,
  ShopifyCollection,
  ShopifyCart,
  normalizeShopifyProduct,
} from "./types";
import { Book } from "@/types";
import { getAllBooks } from "@/lib/sampleBooks";

// ── GraphQL Fragments ────────────────────────────────────────────────────────

const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    availableForSale
    vendor
    tags
    featuredImage {
      url
      altText
      width
      height
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 1) {
      edges {
        node {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          quantityAvailable
        }
      }
    }
    authorMetafield: metafield(namespace: "custom", key: "author") {
      value
    }
    languageMetafield: metafield(namespace: "custom", key: "language") {
      value
    }
    isbnMetafield: metafield(namespace: "custom", key: "isbn") {
      value
    }
    publisherMetafield: metafield(namespace: "custom", key: "publisher") {
      value
    }
    pageCountMetafield: metafield(namespace: "custom", key: "page_count") {
      value
    }
    formatMetafield: metafield(namespace: "custom", key: "format") {
      value
    }
  }
`;

function markSampleCatalog(books: Book[]): Book[] {
  return books.map((book) => ({ ...book, isSample: true }));
}

async function storeHasAnyShopifyProducts(): Promise<boolean> {
  if (!isShopifyConfigured()) return false;
  const response = await shopifyFetch<{
    products: { edges: Array<{ node: { id: string } }> };
  }>({
    query: `query HasProducts { products(first: 1) { edges { node { id } } } }`,
    tags: ["products"],
  });
  if (response.status !== 200 || response.body.errors) {
    return true; // Fail closed: treat API errors as live store so fake items aren't shown
  }
  return (response.body.data?.products?.edges?.length ?? 0) > 0;
}

// ── Queries ──────────────────────────────────────────────────────────────────

export interface CatalogResult {
  books: Book[];
  status: "live" | "sample" | "error";
  errorMessage?: string;
}

/**
 * Fetches live books from Shopify with cursor pagination and status tracking.
 * Never merges demo sampleBooks over live products, and surfaces connection errors explicitly.
 */
export async function getCatalogWithStatus(options?: {
  first?: number;
  query?: string;
  sortKey?: string;
  reverse?: boolean;
}): Promise<CatalogResult> {
  if (!isShopifyConfigured()) {
    return {
      books: markSampleCatalog(getAllBooks()),
      status: "sample",
    };
  }

  const pageSize = Math.min(options?.first ?? 100, 250);
  const maxPages = options?.first ? 1 : 10;

  const query = `
    ${PRODUCT_FRAGMENT}
    query GetProducts($first: Int!, $after: String, $query: String, $sortKey: ProductSortKeys, $reverse: Boolean) {
      products(first: $first, after: $after, query: $query, sortKey: $sortKey, reverse: $reverse) {
        pageInfo {
          hasNextPage
          endCursor
        }
        edges {
          node {
            ...ProductFields
          }
        }
      }
    }
  `;

  try {
    const allShopifyBooks: Book[] = [];
    let after: string | undefined = undefined;

    interface ProductsPageData {
      products: {
        pageInfo: { hasNextPage: boolean; endCursor: string | null };
        edges: Array<{ node: ShopifyProduct }>;
      };
    }

    for (let page = 0; page < maxPages; page++) {
      const response: {
        status: number;
        body: { data?: ProductsPageData; errors?: Array<{ message: string }> };
      } = await shopifyFetch<ProductsPageData>({
        query,
        variables: {
          first: pageSize,
          after,
          query: options?.query,
          sortKey: options?.sortKey || "BEST_SELLING",
          reverse: options?.reverse || false,
        },
        tags: ["products"],
      });

      if (response.status !== 200 || response.body.errors) {
        const message =
          response.body.errors?.[0]?.message ||
          `Shopify API returned status ${response.status}`;
        console.error("Shopify products query error:", response.body.errors ?? message);
        return {
          books: allShopifyBooks,
          status: allShopifyBooks.length > 0 ? "live" : "error",
          errorMessage: message,
        };
      }

      const connection = response.body.data?.products;
      const edges = connection?.edges || [];
      allShopifyBooks.push(...edges.map(({ node }) => normalizeShopifyProduct(node)));

      if (!connection?.pageInfo?.hasNextPage || !connection.pageInfo.endCursor) {
        break;
      }
      after = connection.pageInfo.endCursor;
    }

    // Empty dev store preview: no products uploaded yet
    if (allShopifyBooks.length === 0 && !options?.query) {
      return {
        books: markSampleCatalog(getAllBooks()),
        status: "sample",
      };
    }

    return {
      books: allShopifyBooks,
      status: "live",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Shopify fetch error";
    console.error("Failed to fetch books from Shopify Storefront API:", error);
    return {
      books: [],
      status: "error",
      errorMessage: message,
    };
  }
}

/**
 * Fetches live books from Shopify with cursor pagination.
 */
export async function getBooks(options?: {
  first?: number;
  query?: string;
  sortKey?: string;
  reverse?: boolean;
}): Promise<Book[]> {
  const result = await getCatalogWithStatus(options);
  return result.books;
}

/**
 * Fetches a single book by handle from Shopify.
 */
export async function getBookByHandle(handle: string): Promise<Book | undefined> {
  if (!isShopifyConfigured()) {
    const sample = getAllBooks().find((b) => b.handle === handle);
    return sample ? { ...sample, isSample: true } : undefined;
  }

  const query = `
    ${PRODUCT_FRAGMENT}
    query GetProductByHandle($handle: String!) {
      product(handle: $handle) {
        ...ProductFields
      }
    }
  `;

  const response = await shopifyFetch<{
    product: ShopifyProduct | null;
  }>({
    query,
    variables: { handle },
    tags: [`product-${handle}`],
  });

  if (response.status !== 200 || response.body.errors) {
    return undefined;
  }

  const product = response.body.data?.product;

  if (!product) {
    // Only fall back to sampleBooks if the connected store currently has 0 products
    const hasLiveProducts = await storeHasAnyShopifyProducts();
    if (!hasLiveProducts) {
      const sample = getAllBooks().find((b) => b.handle === handle);
      return sample ? { ...sample, isSample: true } : undefined;
    }
    return undefined;
  }

  return normalizeShopifyProduct(product);
}

/**
 * Fetches books for a collection or category slug from Shopify first,
 * falling back to category/language filtering over live getBooks().
 */
export async function getCollectionBooks(slug: string): Promise<Book[]> {
  if (isShopifyConfigured()) {
    const query = `
      ${PRODUCT_FRAGMENT}
      query GetCollectionByHandle($handle: String!) {
        collection(handle: $handle) {
          products(first: 250) {
            edges {
              node {
                ...ProductFields
              }
            }
          }
        }
      }
    `;

    const response = await shopifyFetch<{
      collection: {
        products: { edges: Array<{ node: ShopifyProduct }> };
      } | null;
    }>({
      query,
      variables: { handle: slug },
      tags: ["collections", `collection-${slug}`],
    });

    const collectionProducts = response.body.data?.collection?.products?.edges || [];
    if (collectionProducts.length > 0) {
      return collectionProducts.map(({ node }) => normalizeShopifyProduct(node));
    }
  }

  const allBooks = await getBooks();
  if (slug === "marathi-books") {
    return allBooks.filter((b) => b.language === "marathi");
  }
  if (slug === "english-books") {
    return allBooks.filter((b) => b.language === "english");
  }
  return allBooks.filter((b) => b.categories.includes(slug));
}

/**
 * Fetches collections from Shopify.
 */
export async function getShopifyCollections(): Promise<ShopifyCollection[]> {
  if (!isShopifyConfigured()) {
    return [];
  }

  const query = `
    query GetCollections {
      collections(first: 20) {
        edges {
          node {
            id
            handle
            title
            description
            image {
              url
              altText
            }
          }
        }
      }
    }
  `;

  const response = await shopifyFetch<{
    collections: {
      edges: Array<{ node: ShopifyCollection }>;
    };
  }>({
    query,
    tags: ["collections"],
  });

  return (response.body.data?.collections?.edges || []).map(({ node }) => node);
}

// ── Cart Operations (Storefront API) ─────────────────────────────────────────

export interface CheckoutCartResult {
  cart: ShopifyCart | null;
  error?: string;
}

export async function createShopifyCheckoutCart(
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<CheckoutCartResult> {
  if (!isShopifyConfigured()) {
    return { cart: null, error: "Shopify Storefront is not configured." };
  }

  const mutation = `
    mutation CartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
          totalQuantity
          cost {
            totalAmount {
              amount
              currencyCode
            }
            subtotalAmount {
              amount
              currencyCode
            }
          }
        }
        userErrors {
          field
          message
          code
        }
      }
    }
  `;

  const res = await shopifyFetch<{
    cartCreate: {
      cart: ShopifyCart | null;
      userErrors: Array<{ field: string[] | null; message: string; code?: string }>;
    };
  }>({
    query: mutation,
    variables: {
      input: {
        lines,
      },
    },
    cache: "no-store",
  });

  if (res.status !== 200 || res.body.errors?.length) {
    return {
      cart: null,
      error: res.body.errors?.[0]?.message || "Unable to connect to Shopify checkout.",
    };
  }

  const userError = res.body.data?.cartCreate?.userErrors?.[0];
  if (userError) {
    return {
      cart: null,
      error: userError.message,
    };
  }

  const cart = res.body.data?.cartCreate?.cart || null;
  if (!cart?.checkoutUrl) {
    return {
      cart: null,
      error: "Shopify did not return a checkout URL.",
    };
  }

  return { cart };
}
