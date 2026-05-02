import Image from "next/image";
import { ProductImage } from "@/app/types";
import styles from "./Header.module.css";
import { memo } from "react";

type Props = {
  logo: ProductImage;
  cartCount: number;
};

const Header = ({ logo, cartCount }: Props) => {
  return (
    <header className={styles.header}>
      <Image
        className={styles.logo}
        src={logo.url}
        alt={logo.altText}
        width={150}
        height={150}
      />
      <div className={styles.cart}>
        🛒
        <span className={styles.cartBadge}>{cartCount}</span>
      </div>
    </header>
  );
};

export default memo(Header);
