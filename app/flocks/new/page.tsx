"use client";
import { useState } from "react";
export default function NewFlockPage() {
  const [form, setForm] = useState({ name: "", breed: "", startDate: "", initialCount: 0 });
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/flocks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    window.location.href = "/flocks";
  }
  return (<section className="py-10 max-w-xl">
    <h2 className="text-2xl font-semibold">New Flock</h2>
    <form onSubmit={onSubmit} className="mt-6 grid gap-4">
      <input className="bg-white/5 rounded px-3 py-2" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input className="bg-white/5 rounded px-3 py-2" placeholder="Breed" value={form.breed} onChange={e => setForm({ ...form, breed: e.target.value })} />
      <input className="bg-white/5 rounded px-3 py-2" type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
      <input className="bg-white/5 rounded px-3 py-2" type="number" placeholder="Initial Count" value={form.initialCount} onChange={e => setForm({ ...form, initialCount: Number(e.target.value) })} />
      <button className="rounded px-4 py-2 bg-white/10 hover:bg-white/20">Create</button>
    </form>
  </section>);
}
