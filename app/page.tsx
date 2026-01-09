import Link from "next/link";
import styles from "./users/_styles/home.module.css";

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
}

export default async function HomePage() {
  const users = await getUsers();

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Daftar Pengguna</h1>

      <ul className={styles.list}>
        {users.map((user) => (
          <li key={user.id} className={styles.listItem}>
            <Link href={`/users/${user.id}`} className={styles.link}>
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
