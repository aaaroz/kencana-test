import Link from "next/link";
import styles from "../_styles/user-detail.module.css";

type UserDetail = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
};

type Props = {
  params: {
    id: string;
  };
};

async function getUser(id: string): Promise<UserDetail> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store", // SSR
  });

  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }

  return res.json();
}

export default async function UserDetailPage({ params }: Props) {
  const { id } = await params;
  const user = await getUser(id);

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Detail Pengguna</h1>

      <div className={styles.item}>
        <span className={styles.label}>Nama</span>
        <span className={styles.value}>{user.name}</span>
      </div>

      <div className={styles.item}>
        <span className={styles.label}>Username</span>
        <span className={styles.value}>{user.username}</span>
      </div>

      <div className={styles.item}>
        <span className={styles.label}>Email</span>
        <span className={styles.value}>{user.email}</span>
      </div>

      <div className={styles.item}>
        <span className={styles.label}>Phone</span>
        <span className={styles.value}>{user.phone}</span>
      </div>

      <div className={styles.item}>
        <span className={styles.label}>Website</span>
        <span className={styles.value}>{user.website}</span>
      </div>

      <div className={styles.homeButton}>
        <Link href={`/`}>Back</Link>
      </div>
    </main>
  );
}
