"use client";

import { createClient } from "@/lib/supabase/client";
import type { Student } from "@/lib/supabase/types";
import { useEffect, useState } from "react";

export default function AdminStudentsPage() {
  const supabase = createClient();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    loadStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadStudents() {
    setLoading(true);
    const { data } = await supabase
      .from("students")
      .select("*")
      .order("name");
    setStudents((data || []) as Student[]);
    setLoading(false);
  }

  async function addStudent(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    await supabase.from("students").insert({
      name: name.trim(),
      email: email.trim() || null,
    });
    setName("");
    setEmail("");
    loadStudents();
  }

  async function toggleActive(student: Student) {
    await supabase
      .from("students")
      .update({ active: !student.active })
      .eq("id", student.id);
    loadStudents();
  }

  async function deleteStudent(id: string) {
    if (!confirm("Delete this student? This will also remove their schedule entries.")) return;
    await supabase.from("students").delete().eq("id", id);
    loadStudents();
  }

  function startEdit(student: Student) {
    setEditingId(student.id);
    setEditName(student.name);
    setEditEmail(student.email || "");
  }

  async function saveEdit(id: string) {
    await supabase
      .from("students")
      .update({ name: editName.trim(), email: editEmail.trim() || null })
      .eq("id", id);
    setEditingId(null);
    loadStudents();
  }

  return (
    <div>
      <h2 className="font-serif text-xl font-bold text-[#2C2824]">Students</h2>

      {/* Add form */}
      <form onSubmit={addStudent} className="mt-6 flex flex-col gap-3 rounded-lg border border-[#e8e0d4] bg-white p-4 sm:flex-row">
        <input
          type="text"
          placeholder="Student name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824] focus:border-[#8B6914] focus:outline-none focus:ring-1 focus:ring-[#8B6914]"
        />
        <input
          type="email"
          placeholder="Email (optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded border border-[#e8e0d4] px-3 py-2 text-sm text-[#2C2824] focus:border-[#8B6914] focus:outline-none focus:ring-1 focus:ring-[#8B6914]"
        />
        <button
          type="submit"
          className="rounded bg-[#8B6914] px-4 py-2 text-sm font-medium text-white hover:bg-[#6d5310]"
        >
          Add Student
        </button>
      </form>

      {/* Student list */}
      {loading ? (
        <p className="mt-6 text-sm text-[#6B6560]">Loading...</p>
      ) : (
        <div className="mt-6 overflow-hidden rounded-lg border border-[#e8e0d4]">
          <table className="w-full text-sm">
            <thead className="bg-[#f5f0e8]">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Name</th>
                <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Email</th>
                <th className="px-4 py-2 text-left font-medium text-[#6B6560]">Status</th>
                <th className="px-4 py-2 text-right font-medium text-[#6B6560]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e8e0d4] bg-white">
              {students.map((student) => (
                <tr key={student.id}>
                  {editingId === student.id ? (
                    <>
                      <td className="px-4 py-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full rounded border border-[#e8e0d4] px-2 py-1 text-sm text-[#2C2824]"
                        />
                      </td>
                      <td className="px-4 py-2">
                        <input
                          type="email"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="w-full rounded border border-[#e8e0d4] px-2 py-1 text-sm text-[#2C2824]"
                        />
                      </td>
                      <td className="px-4 py-2" />
                      <td className="px-4 py-2 text-right">
                        <button
                          onClick={() => saveEdit(student.id)}
                          className="mr-2 text-sm text-[#8B6914] hover:underline"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="text-sm text-[#6B6560] hover:underline"
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-2 text-[#2C2824]">{student.name}</td>
                      <td className="px-4 py-2 text-[#6B6560]">{student.email || "—"}</td>
                      <td className="px-4 py-2">
                        <button
                          onClick={() => toggleActive(student)}
                          className={`rounded-full px-3 py-0.5 text-xs font-medium ${
                            student.active
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {student.active ? "Active" : "Inactive"}
                        </button>
                      </td>
                      <td className="px-4 py-2 text-right">
                        <button
                          onClick={() => startEdit(student)}
                          className="mr-2 text-sm text-[#8B6914] hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteStudent(student.id)}
                          className="text-sm text-red-500 hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {students.length === 0 && (
            <p className="p-4 text-center text-sm text-[#c4bdb4]">No students yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
