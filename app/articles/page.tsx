import styles from "./_styles/articles.module.css";

type Article = {
  id: number;
  title: string;
  body: string;
};

async function getArticles(): Promise<Article[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "force-cache",
  });

  return res.json();
}

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <main className={styles.container}>
      <div className={styles.stickyHeader}>
        <h1 className={styles.title}>Daftar Artikel</h1>
      </div>

      <div className={styles.list}>
        {articles.map((article) => (
          <article key={article.id} className={styles.card}>
            <h2 className={styles.articleTitle}>{article.title}</h2>
            <p className={styles.body}>{article.body}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
