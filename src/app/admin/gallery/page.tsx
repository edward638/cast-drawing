"use client";

import { createClient } from "@/lib/supabase/client";
import type { Cast, CastGalleryImage } from "@/lib/supabase/types";
import { useEffect, useState } from "react";

export default function AdminGalleryPage() {
  const supabase = createClient();
  const [casts, setCasts] = useState<Cast[]>([]);
  const [images, setImages] = useState<CastGalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  // Upload form
  const [selectedCast, setSelectedCast] = useState("");
  const [studentName, setStudentName] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadData() {
    setLoading(true);
    const [{ data: castsData }, { data: galleryData }] = await Promise.all([
      supabase.from("casts").select("*").order("name"),
      supabase.from("cast_gallery").select("*, cast:casts(*)").order("created_at", { ascending: false }),
    ]);
    setCasts((castsData || []) as Cast[]);
    setImages((galleryData || []) as CastGalleryImage[]);
    setLoading(false);
  }

  async function uploadImage(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !selectedCast) return;

    setUploading(true);

    // Upload file to Supabase Storage
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `gallery/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("gallery-images")
      .upload(filePath, file);

    if (uploadError) {
      alert(`Upload failed: ${uploadError.message}. Make sure the "gallery-images" storage bucket exists in Supabase.`);
      setUploading(false);
      return;
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from("gallery-images")
      .getPublicUrl(filePath);

    // Insert gallery record
    await supabase.from("cast_gallery").insert({
      cast_id: selectedCast,
      image_path: urlData.publicUrl,
      student_name: studentName.trim() || null,
      description: description.trim() || null,
    });

    setSelectedCast("");
    setStudentName("");
    setDescription("");
    setFile(null);
    setUploading(false);

    // Reset file input
    const fileInput = document.getElementById("gallery-file") as HTMLInputElement;
    if (fileInput) fileInput.value = "";

    loadData();
  }

  async function deleteImage(image: CastGalleryImage) {
    if (!confirm("Delete this gallery image?")) return;

    // Try to delete from storage if it's a Supabase URL
    if (image.image_path.includes("gallery/")) {
      const path = image.image_path.split("gallery-images/")[1];
      if (path) {
        await supabase.storage.from("gallery-images").remove([path]);
      }
    }

    await supabase.from("cast_gallery").delete().eq("id", image.id);
    loadData();
  }

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-[#2C2824]">Gallery</h2>

      {/* Upload form */}
      <form onSubmit={uploadImage} className="mt-6 space-y-3 rounded-lg border border-[#e8e0d4] bg-white p-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-[#6B6560]">Cast</label>
            <select
              required
              value={selectedCast}
              onChange={(e) => setSelectedCast(e.target.value)}
              className="mt-1 w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
            >
              <option value="">Select cast...</option>
              {casts.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6B6560]">Student Name</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Who drew this?"
              className="mt-1 w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium text-[#6B6560]">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Charcoal study, Fall 2025"
            className="mt-1 w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#6B6560]">Image</label>
          <input
            id="gallery-file"
            type="file"
            accept="image/*"
            required
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-1 w-full text-sm text-[#6B6560]"
          />
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="rounded bg-[#8B6914] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d5310] disabled:opacity-50"
        >
          {uploading ? "Uploading..." : "Upload Image"}
        </button>
      </form>

      {/* Image grid */}
      {loading ? (
        <p className="mt-6 text-sm text-[#6B6560]">Loading...</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.id}
              className="overflow-hidden rounded-lg border border-[#e8e0d4] bg-white"
            >
              <div className="aspect-[4/3] bg-[#f5f0e8]">
                {img.image_path.startsWith("http") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={img.image_path}
                    alt={`Drawing by ${img.student_name || "student"}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-[#c4bdb4]">
                    {img.image_path}
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-[#8B6914]">
                  {img.cast?.name || "Unknown cast"}
                </p>
                {img.student_name && (
                  <p className="text-sm text-[#2C2824]">{img.student_name}</p>
                )}
                {img.description && (
                  <p className="text-xs text-[#6B6560]">{img.description}</p>
                )}
                <button
                  onClick={() => deleteImage(img)}
                  className="mt-2 text-xs text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {images.length === 0 && (
            <p className="col-span-full text-center text-sm text-[#c4bdb4]">
              No gallery images yet. Upload one above.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
