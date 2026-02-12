"use client";

import { createClient } from "@/lib/supabase/client";
import type { Cast } from "@/lib/supabase/types";
import { useEffect, useState } from "react";

export default function AdminCastsPage() {
  const supabase = createClient();
  const [casts, setCasts] = useState<Cast[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    loadCasts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadCasts() {
    setLoading(true);
    const { data } = await supabase.from("casts").select("*").order("name");
    setCasts((data || []) as Cast[]);
    setLoading(false);
  }

  async function addCast(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    await supabase.from("casts").insert({
      name: name.trim(),
      description: description.trim() || null,
    });
    setName("");
    setDescription("");
    loadCasts();
  }

  async function deleteCast(id: string) {
    if (!confirm("Delete this cast? This will also remove associated gallery images.")) return;
    await supabase.from("casts").delete().eq("id", id);
    loadCasts();
  }

  function startEdit(cast: Cast) {
    setEditingId(cast.id);
    setEditName(cast.name);
    setEditDescription(cast.description || "");
  }

  async function saveEdit(id: string) {
    await supabase
      .from("casts")
      .update({
        name: editName.trim(),
        description: editDescription.trim() || null,
      })
      .eq("id", id);
    setEditingId(null);
    loadCasts();
  }

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-[#2C2824]">Casts</h2>

      {/* Add form */}
      <form onSubmit={addCast} className="mt-6 space-y-3 rounded-lg border border-[#e8e0d4] bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Cast name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824] focus:border-[#8B6914] focus:outline-none focus:ring-1 focus:ring-[#8B6914]"
          />
          <button
            type="submit"
            className="rounded bg-[#8B6914] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d5310]"
          >
            Add Cast
          </button>
        </div>
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824] focus:border-[#8B6914] focus:outline-none focus:ring-1 focus:ring-[#8B6914]"
        />
      </form>

      {/* Cast list */}
      {loading ? (
        <p className="mt-6 text-sm text-[#6B6560]">Loading...</p>
      ) : (
        <div className="mt-6 space-y-3">
          {casts.map((cast) => (
            <div
              key={cast.id}
              className="rounded-lg border border-[#e8e0d4] bg-white p-4"
            >
              {editingId === cast.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={2}
                    className="w-full rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824]"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => saveEdit(cast.id)}
                      className="rounded bg-[#8B6914] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#6d5310]"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="rounded border border-[#e8e0d4] px-3 py-1.5 text-sm text-[#6B6560] hover:bg-[#f5f0e8]"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-[#2C2824]">{cast.name}</h3>
                    {cast.description && (
                      <p className="mt-1 text-sm text-[#6B6560]">{cast.description}</p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(cast)}
                      className="text-sm text-[#8B6914] hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCast(cast.id)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          {casts.length === 0 && (
            <p className="text-center text-sm text-[#c4bdb4]">No casts yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
