"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Image src="/Logo.svg" alt="TravelTrucks" width={136} height={16} />
      </Link>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li className={pathname === "/" ? styles.active : ""}>
            <Link href="/">Home</Link>
          </li>
          <li className={pathname === "/catalog" ? styles.active : ""}>
            <Link href="/catalog">Catalog</Link>
          </li>
        </ul>
      </nav>
      <div className={styles.spacer}></div>
    </header>
  );
}
