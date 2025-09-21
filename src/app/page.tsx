// app/page.tsx
import UploadDropzone from "@/components/UploadDropzone";
import Gallery from "@/components/Gallery";

// Always fetch the latest gallery (disable static caching)
export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-semibold">Upload & Share</h1>
        <p className="max-w-prose text-sm opacity-80">
          Sign in with Google, choose multiple photos, we’ll compress them on your device,
          and upload directly to storage. Tap any tile below to open the full image.
        </p>
        <UploadDropzone />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Shared Gallery</h2>
        {/* The Gallery component is a Server Component that fetches fresh data */}
        {/* @ts-expect-error Async Server Component */}
        <Gallery />
      </section>
    </div>
  );
}
