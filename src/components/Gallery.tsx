// components/Gallery.tsx
import Image from "next/image";

type BlobItem = { url: string; pathname: string; size: number; uploadedAt: string };

export default async function Gallery() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/blob/list`, { cache: "no-store" });
  const { blobs }: { blobs: BlobItem[] } = await res.json();

  if (!blobs.length) return <p className="opacity-70">No photos yet. Upload some!</p>;

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {blobs.map((b) => (
        <a key={b.pathname} href={b.url} target="_blank" className="group overflow-hidden rounded-2xl bg-white/5">
          {/* Using <img> keeps it simple; you can switch to next/image with remote patterns */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.url} alt={b.pathname} className="h-full w-full object-cover transition group-hover:scale-105" />
        </a>
      ))}
    </div>
  );
}
