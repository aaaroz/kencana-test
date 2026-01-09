"use client";

import { useState } from "react";
import styles from "../_styles/register.module.css";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [submittedData, setSubmittedData] = useState<null | {
    name: string;
    email: string;
    password: string;
  }>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setSubmittedData({
      name,
      email,
      password,
    });
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Form Pendaftaran</h1>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Nama</label>
          <input
            type="text"
            className={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input
            type="email"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className={styles.button}>
          Daftar
        </button>
      </form>

      {submittedData && (
        <section className={styles.result}>
          <h2 className={styles.resultTitle}>Data Terkirim</h2>
          <p className={styles.resultItem}>
            <strong>Nama:</strong> {submittedData.name}
          </p>
          <p className={styles.resultItem}>
            <strong>Email:</strong> {submittedData.email}
          </p>
          <p className={styles.resultItem}>
            <strong>Password:</strong> {submittedData.password}
          </p>
        </section>
      )}
    </main>
  );
}
