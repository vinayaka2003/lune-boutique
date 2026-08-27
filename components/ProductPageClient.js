"use client";

import { useState } from "react";
import ProductActions from "@/components/ProductActions";
import CartDrawer from "@/components/CartDrawer";

export default function ProductPageClient({
  product,
}) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <ProductActions
        product={product}
        onAddedToBag={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </>
  );
}
