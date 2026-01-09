import Link from "next/link";
import styles from "@/styles/navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Link href="/">Home</Link>
      <Link href="/articles">Articles</Link>
      <Link href="/gallery">Gallery</Link>
      <Link href="/users/register">Register</Link>
    </nav>
  );
}
