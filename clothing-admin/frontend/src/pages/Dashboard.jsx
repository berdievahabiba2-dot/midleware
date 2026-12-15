import { useQuery } from '@tanstack/react-query';
import { api } from '../api';

export default function Dashboard() {
  const { data, isLoading } = useQuery({ queryKey: ['stats'], queryFn: () => api('/stats') });
  if (isLoading) return <p>Бор шуда истодааст...</p>;

  const rows = [
    ['Маҳсулотҳо', data.products],
    ['Категорияҳо', data.categories],
    ['Рангҳо', data.colors],
    ['Андозаҳо', data.sizes],
  ];
  return (
    <>
      <h2>Асосӣ</h2>
      <div className="stats">
        {rows.map(([label, n]) => (
          <div className="card stat" key={label}><span>{label}</span><b>{n}</b></div>
        ))}
      </div>
    </>
  );
}
