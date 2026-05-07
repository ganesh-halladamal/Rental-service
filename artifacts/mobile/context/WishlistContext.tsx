import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
}

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("renthub_wishlist").then((v) => {
      if (v) setWishlist(JSON.parse(v));
    });
  }, []);

  function save(list: string[]) {
    setWishlist(list);
    AsyncStorage.setItem("renthub_wishlist", JSON.stringify(list));
  }

  function addToWishlist(id: string) {
    if (!wishlist.includes(id)) save([...wishlist, id]);
  }

  function removeFromWishlist(id: string) {
    save(wishlist.filter((w) => w !== id));
  }

  function isWishlisted(id: string) {
    return wishlist.includes(id);
  }

  function toggleWishlist(id: string) {
    if (isWishlisted(id)) removeFromWishlist(id);
    else addToWishlist(id);
  }

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isWishlisted, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
