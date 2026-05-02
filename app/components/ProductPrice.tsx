import { memo } from "react";
import { Promotion } from "@/app/types";
import styles from "./ProductCard.module.css";

type Props = {
  price: number;
  promotion: Promotion | null;
};

const ProductPrice = ({ price, promotion }: Props) => {
  const discountedPrice = promotion
    ? price * (1 - promotion.percentage / 100)
    : price;

  return promotion ? (
    <div className={styles.priceRow}>
      <span className={styles.price}>{discountedPrice.toFixed(2)} €</span>
      <span className={styles.priceOld}>{price} €</span>
      <span className={styles.promo}>{promotion.name}</span>
    </div>
  ) : (
    <div className={styles.priceRow}>
      <span className={styles.price}>{price} €</span>
    </div>
  );
};

export default memo(ProductPrice);
