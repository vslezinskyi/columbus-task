import Image from "next/image";
import styles from "./Header.module.css";
import { memo } from "react";

type Props = {
  logoUrl: string;
  logoAlt: string;
  cartCount: number;
};

const Header = ({ logoUrl, logoAlt, cartCount }: Props) => {
  return (
    <header className={styles.header}>
      <Image
        className={styles.logo}
        src={logoUrl}
        alt={logoAlt}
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
