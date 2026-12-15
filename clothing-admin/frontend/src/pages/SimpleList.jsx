import { useState } from 'react';
import { useList, useSave, useRemove } from '../hooks/useCrud';

export default function SimpleList({ table, title, fields }) {
  const empty = Object.fromEntries(fields.map((f) => [f.key, f.type === 'color' ? '#000000' : '']));
  const [form, setForm] = useState(empty);

  const { data = [], isLoading } = useList(table);
  const save = useSave(table);
  const remove = useRemove(table);

  const submit = (e) => {
    e.preventDefault();
    save.mutate(form, { onSuccess: () => setForm(empty) });
  };
  const askDelete = (row) => window.confirm(`"${row.name}" нест шавад?`) && remove.mutate(row.id);

  return (
    <>
      <h2>{title}</h2>
      <form className="card row" onSubmit={submit}>
        {fields.map((f) => (
          <label key={f.key}>{f.label}
            <input
              type={f.type === 'color' ? 'color' : 'text'}
              value={form[f.key]}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            />
          </label>
        ))}
        <button className="primary">{form.id ? 'Захира кардан' : 'Илова кардан'}</button>
        {form.id && <button type="button" onClick={() => setForm(empty)}>Бекор</button>}
      </form>

      {(save.isError || remove.isError) && <p className="error">{(save.error || remove.error).message}</p>}
      {isLoading ? <p>Бор шуда истодааст...</p> : data.length === 0 ? (
        <p className="muted">Ҳоло ҳеҷ чиз нест. Аввалин сатрро дар болои форма илова кунед.</p>
      ) : (
        <table className="card">
          <tbody>
            {data.map((row) => (
              <tr key={row.id}>
                {fields.map((f) => (
                  <td key={f.key}>
                    {f.type === 'color' ? <span className="swatch" style={{ background: row[f.key] }} /> : row[f.key]}
                  </td>
                ))}
                <td className="actions">
                  <button className="link" onClick={() => setForm(row)}>Таҳрир</button>
                  <button className="link danger" onClick={() => askDelete(row)}>Нест кардан</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
