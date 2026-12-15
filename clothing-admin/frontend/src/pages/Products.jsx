import { useState } from 'react';
import { useList, useSave, useRemove } from '../hooks/useCrud';

const empty = { name: '', description: '', price: '', stock: '', categoryId: '', colorIds: [], sizeIds: [], image: '' };

export default function Products() {
  const [form, setForm] = useState(null); // null = форма пӯшида

  const products = useList('products');
  const categories = useList('categories').data || [];
  const colors = useList('colors').data || [];
  const sizes = useList('sizes').data || [];
  const save = useSave('products');
  const remove = useRemove('products');

  const set = (key, value) => setForm({ ...form, [key]: value });
  const toggle = (key, id) =>
    set(key, form[key].includes(id) ? form[key].filter((x) => x !== id) : [...form[key], id]);

  const submit = (e) => {
    e.preventDefault();
    save.mutate(form, { onSuccess: () => setForm(null) });
  };
  const askDelete = (p) => window.confirm(`"${p.name}" нест шавад?`) && remove.mutate(p.id);

  const nameOf = (list, id) => list.find((x) => x.id === id)?.name || '—';

  return (
    <>
      <div className="head">
        <h2>Маҳсулотҳо</h2>
        <button className="primary" onClick={() => { save.reset(); setForm(empty); }}>Маҳсулоти нав</button>
      </div>

      {form && (
        <form className="card form" onSubmit={submit}>
          <label>Ном<input value={form.name} onChange={(e) => set('name', e.target.value)} /></label>
          <label>Нарх (сомонӣ)<input type="number" value={form.price} onChange={(e) => set('price', e.target.value)} /></label>
          <label>Миқдор дар анбор<input type="number" value={form.stock} onChange={(e) => set('stock', e.target.value)} /></label>
          <label>Категория
            <select value={form.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
              <option value="">Интихоб кунед</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="wide">Суроғаи расм (URL)<input value={form.image || ''} onChange={(e) => set('image', e.target.value)} /></label>
          <label className="wide">Тавсиф<textarea rows="3" value={form.description || ''} onChange={(e) => set('description', e.target.value)} /></label>

          <fieldset className="wide"><legend>Рангҳо</legend>
            {colors.map((c) => (
              <label key={c.id} className="check">
                <input type="checkbox" checked={form.colorIds.includes(c.id)} onChange={() => toggle('colorIds', c.id)} />
                <span className="swatch" style={{ background: c.hex }} /> {c.name}
              </label>
            ))}
          </fieldset>
          <fieldset className="wide"><legend>Андозаҳо</legend>
            {sizes.map((s) => (
              <label key={s.id} className="check">
                <input type="checkbox" checked={form.sizeIds.includes(s.id)} onChange={() => toggle('sizeIds', s.id)} />
                {s.name}
              </label>
            ))}
          </fieldset>

          {save.isError && <p className="error wide">{save.error.message}</p>}
          <div className="wide">
            <button className="primary" disabled={save.isPending}>Захира кардан</button>
            <button type="button" onClick={() => setForm(null)}>Бекор</button>
          </div>
        </form>
      )}

      {products.isLoading ? <p>Бор шуда истодааст...</p> : products.data.length === 0 ? (
        <p className="muted">Маҳсулот нест. Тугмаи «Маҳсулоти нав»-ро пахш кунед.</p>
      ) : (
        <table className="card">
          <thead>
            <tr><th>Ном</th><th>Категория</th><th>Нарх</th><th>Рангҳо</th><th>Андозаҳо</th><th>Анбор</th><th /></tr>
          </thead>
          <tbody>
            {products.data.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{nameOf(categories, p.categoryId)}</td>
                <td>{p.price}</td>
                <td>{p.colorIds.map((id) => (
                  <span key={id} className="swatch" title={nameOf(colors, id)} style={{ background: colors.find((c) => c.id === id)?.hex }} />
                ))}</td>
                <td>{p.sizeIds.map((id) => nameOf(sizes, id)).join(', ')}</td>
                <td>{p.stock}</td>
                <td className="actions">
                  <button className="link" onClick={() => { save.reset(); setForm(p); }}>Таҳрир</button>
                  <button className="link danger" onClick={() => askDelete(p)}>Нест кардан</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
