"use client";

import Header from "@/app/components/Header";
import ProductCard from "@/app/components/ProductCard";
import { ApiResponse } from "@/app/types";
import { useCallback, useState } from "react";
import styles from "./ProductList.module.css";

type Props = {
  data: ApiResponse;
};

const ProductList = ({ data }: Props) => {
  const [cartCount, setCartCount] = useState(0);

  const addToCard = useCallback(() => {
    setCartCount((prev) => prev + 1);
  }, []);

  return (
    <main className={styles.main}>
      <Header
        logoAlt={data.logo.altText}
        logoUrl={data.logo.url}
        cartCount={cartCount}
      />
      <ul className={styles.grid}>
        {data.products.map((p) => (
          <ProductCard
            key={p.articleNumber}
            title={p.title}
            description={p.description}
            brandName={p.brandName}
            price={p.price}
            promotion={p.promotion}
            imageUrl={p.image.url}
            imageAlt={p.image.altText}
            onCardAdd={addToCard}
          />
        ))}
      </ul>
    </main>
  );
};

export default ProductList;
