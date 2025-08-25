import { getFlocks } from "../lib/data";
export const dynamic = "force-dynamic";
export default async function FlocksPage() {
  const flocks = await getFlocks();
  return (<section className="py-10">
    <h2 className="text-2xl font-semibold">Flocks</h2>
    <ul className="mt-6">{flocks.map(f => (<li key={f.id}>{f.name}</li>))}</ul>
    {flocks.length === 0 && <p className="mt-4 text-slate-400">No flocks yet.</p>}
  </section>);
}
