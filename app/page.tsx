import Link from "next/link";
import styles from "./home.module.css";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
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

      <div className={styles.grid}>
        {users.map((user) => (
          <div key={user.id} className={styles.card}>
            <h2>{user.name}</h2>
            <p className={styles.username}>@{user.username}</p>

            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Website:</strong> {user.website}
            </p>

            <div className={styles.section}>
              <h4>Address</h4>
              <p>
                {user.address.street}, {user.address.suite}, {user.address.city}{" "}
                ({user.address.zipcode})
              </p>
            </div>

            <div className={styles.section}>
              <h4>Company</h4>
              <p>
                <strong>{user.company.name}</strong>
              </p>
              <p>{user.company.catchPhrase}</p>
            </div>

            <Link href={`/users/${user.id}`} className={styles.detailLink}>
              View Detail →
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
