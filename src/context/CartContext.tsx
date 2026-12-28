"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from "react";
import { Book, CartItem } from "@/types";
import { toast } from "sonner";

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  isCheckingOut: boolean;
  checkoutError: string | null;
  clearCheckoutError: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (book: Book, quantity?: number, openDrawer?: boolean) => void;
  removeItem: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  proceedToCheckout: () => Promise<void>;
}

const FREE_SHIPPING_THRESHOLD = 500;
const MAX_ITEM_QUANTITY = 99;
const STORAGE_KEY = "sahityayatra_cart_v1";

function sanitizeStoredItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];

  return raw.filter((entry): entry is CartItem => {
    if (!entry || typeof entry !== "object") return false;
    const item = entry as Partial<CartItem>;
    const book = item.book;
    if (!book || typeof book !== "object") return false;
    if (
      typeof book.id !== "string" ||
      typeof book.handle !== "string" ||
      typeof book.title !== "string" ||
      typeof book.price !== "number" ||
      !Number.isFinite(book.price) ||
      book.price < 0
    ) {
      return false;
    }
    if (
      typeof item.quantity !== "number" ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > MAX_ITEM_QUANTITY
    ) {
      return false;
    }
    return true;
  });
}

function getMaxQuantity(book: Book): number {
  if (typeof book.quantityAvailable === "number" && book.quantityAvailable > 0) {
    return Math.min(book.quantityAvailable, MAX_ITEM_QUANTITY);
  }
  return MAX_ITEM_QUANTITY;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return sanitizeStoredItems(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Failed to read cart from localStorage:", e);
    }
    return [];
  });
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn("Failed to write cart to localStorage:", e);
    }
  }, [items]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const openCart = () => {
    toast.dismiss();
    setCheckoutError(null);
    setIsOpen(true);
  };
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => {
    toast.dismiss();
    setCheckoutError(null);
    setIsOpen((prev) => !prev);
  };
  const clearCheckoutError = () => setCheckoutError(null);

  const addItem = (book: Book, quantity: number = 1, openDrawer: boolean = true) => {
    if (!book.availableForSale) return;
    const maxQty = getMaxQuantity(book);
    const safeAdd = Math.max(1, Math.min(Math.floor(quantity), maxQty));

    setCheckoutError(null);
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.book.id === book.id);
      if (existingIndex > -1) {
        const updated = [...prevItems];
        const nextQty = Math.min(updated[existingIndex].quantity + safeAdd, maxQty);
        updated[existingIndex] = {
          ...updated[existingIndex],
          book,
          quantity: nextQty,
        };
        return updated;
      }
      return [...prevItems, { book, quantity: safeAdd }];
    });

    if (openDrawer) {
      setIsOpen(true);
    }
  };

  const removeItem = (bookId: string) => {
    setCheckoutError(null);
    setItems((prev) => prev.filter((item) => item.book.id !== bookId));
  };

  const updateQuantity = (bookId: string, quantity: number) => {
    setCheckoutError(null);
    if (quantity <= 0) {
      removeItem(bookId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.book.id !== bookId) return item;
        const maxQty = getMaxQuantity(item.book);
        const clamped = Math.max(1, Math.min(Math.floor(quantity), maxQty));
        return { ...item, quantity: clamped };
      })
    );
  };

  const clearCart = () => {
    setCheckoutError(null);
    setItems([]);
  };

  const proceedToCheckout = async () => {
    if (isCheckingOut || items.length === 0) return;

    const shopifyLines = items
      .filter((item) => Boolean(item.book.variantId) && !item.book.isSample)
      .map((item) => ({
        variantId: item.book.variantId as string,
        quantity: item.quantity,
      }));

    if (shopifyLines.length === 0) {
      setCheckoutError(
        "These titles are currently preview catalog items not yet synced to live Shopify inventory. Please upload products to Shopify Admin to accept orders."
      );
      return;
    }

    if (shopifyLines.length < items.length) {
      setCheckoutError(
        "Please remove preview-only items from your cart before checking out."
      );
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: shopifyLines }),
      });

      const data = await response.json();

      if (!response.ok || !data?.checkoutUrl) {
        if (response.status === 429 || data?.error === "RATE_LIMITED") {
          throw new Error("Too many checkout attempts. Please wait a minute and try again.");
        }
        throw new Error(
          data?.message || "Could not start Shopify checkout. Please verify stock and try again."
        );
      }

      if (typeof data.checkoutUrl !== "string" || !data.checkoutUrl.startsWith("https://")) {
        throw new Error("Invalid checkout URL returned.");
      }

      window.location.assign(data.checkoutUrl);
    } catch (err) {
      setCheckoutError(
        err instanceof Error
          ? err.message
          : "Unable to connect to checkout. Please try again."
      );
      setIsCheckingOut(false);
    }
  };

  const totalCount = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((acc, item) => acc + item.book.price * item.quantity, 0),
    [items]
  );

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        freeShippingRemaining,
        freeShippingProgress,
        isCheckingOut,
        checkoutError,
        clearCheckoutError,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        proceedToCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
