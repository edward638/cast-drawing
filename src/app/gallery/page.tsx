import { createClient } from "@/lib/supabase/server";
import type { Cast, CastGalleryImage } from "@/lib/supabase/types";

export default async function GalleryPage() {
  const supabase = await createClient();

  const { data: casts } = await supabase
    .from("casts")
    .select("*")
    .order("name");

  const { data: galleryImages } = await supabase
    .from("cast_gallery")
    .select("*")
    .order("created_at", { ascending: false });

  const allCasts = (casts || []) as Cast[];
  const allImages = (galleryImages || []) as CastGalleryImage[];

  // Group images by cast
  const imagesByCast = new Map<string, CastGalleryImage[]>();
  for (const img of allImages) {
    const existing = imagesByCast.get(img.cast_id) || [];
    existing.push(img);
    imagesByCast.set(img.cast_id, existing);
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="font-serif text-3xl font-bold text-[#2C2824]">
        Cast Gallery
      </h1>
      <p className="mt-2 text-[#6B6560]">
        Browse our collection of casts and student drawings.
      </p>

      <div className="mt-10 space-y-12">
        {allCasts.map((cast) => {
          const images = imagesByCast.get(cast.id) || [];

          return (
            <section
              key={cast.id}
              className="rounded-lg border border-[#e8e0d4] bg-white p-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#2C2824]">
                    {cast.name}
                  </h2>
                  {cast.description && (
                    <p className="mt-1 max-w-xl text-sm text-[#6B6560]">
                      {cast.description}
                    </p>
                  )}
                </div>
              </div>

              {images.length > 0 ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {images.map((img) => (
                    <div
                      key={img.id}
                      className="overflow-hidden rounded-md border border-[#e8e0d4]"
                    >
                      <div className="aspect-[4/3] bg-[#f5f0e8]">
                        {img.image_path && (
                          <ImageWithFallback
                            src={img.image_path}
                            alt={`Drawing by ${img.student_name || "student"}`}
                          />
                        )}
                      </div>
                      <div className="p-3">
                        {img.student_name && (
                          <p className="text-sm font-medium text-[#2C2824]">
                            {img.student_name}
                          </p>
                        )}
                        {img.description && (
                          <p className="text-xs text-[#6B6560]">{img.description}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[#c4bdb4]">
                  No student drawings yet.
                </p>
              )}
            </section>
          );
        })}
      </div>

      {allCasts.length === 0 && (
        <p className="mt-10 text-center text-[#6B6560]">
          No casts have been added yet.
        </p>
      )}
    </div>
  );
}

function ImageWithFallback({ src, alt }: { src: string; alt: string }) {
  // For Supabase storage paths, the admin pages will store full public URLs.
  // For seed data placeholder paths, show a placeholder.
  const isFullUrl = src.startsWith("http");

  if (!isFullUrl) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#f5f0e8] text-[#c4bdb4]">
        <span className="text-xs">{src}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
    />
  );
}
