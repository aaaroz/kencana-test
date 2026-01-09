import Image from "next/image";
import styles from "./_styles/gallery.module.css";

const images = [
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=600&q=60",

  // replacement
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=600&q=60",

  // replacement
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=60",

  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=60",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=60",
];

export default function GalleryPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Galeri Gambar</h1>

      <div className={styles.grid}>
        {images.map((src, index) => (
          <div key={index} className={styles.card}>
            <Image
              src={src}
              alt={`Gallery image ${index + 1}`}
              fill
              className={styles.image}
              priority={index === 0} // ✅ LCP fix
              placeholder="blur"
              blurDataURL="/placeholder.png"
              sizes="(max-width: 640px) 50vw,
                     (max-width: 1024px) 33vw,
                     200px"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
