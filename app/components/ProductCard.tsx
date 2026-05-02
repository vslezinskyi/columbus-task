import Image from "next/image";
import { Promotion } from "@/app/types";
import styles from "./ProductCard.module.css";
import ProductPrice from "./ProductPrice";
import { memo } from "react";

type Props = {
  title: string;
  description: string;
  brandName: string;
  price: number;
  promotion: Promotion | null;
  imageUrl: string;
  imageAlt: string;
  onCardAdd: () => void;
};

const ProductCard = ({
  title,
  description,
  brandName,
  price,
  promotion,
  imageUrl,
  imageAlt,
  onCardAdd,
}: Props) => {
  return (
    <li className={styles.card}>
      <Image
        className={styles.image}
        src={imageUrl}
        alt={imageAlt}
        width={300}
        height={200}
      />
      <div className={styles.body}>
        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>
        <span className={styles.brand}>{brandName}</span>
        <ProductPrice price={price} promotion={promotion} />
        <button className={styles.btn} onClick={onCardAdd}>
          Add to card
        </button>
      </div>
    </li>
  );
};

export default memo(ProductCard);
