import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { setToken } from '../api';

const links = [
  ['/', 'Асосӣ'],
  ['/products', 'Маҳсулотҳо'],
  ['/categories', 'Категорияҳо'],
  ['/colors', 'Рангҳо'],
  ['/sizes', 'Андозаҳо'],
];

export default function Layout() {
  const navigate = useNavigate();
  const logout = () => { setToken(null); navigate('/login'); };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>Мағозаи либос</h1>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
        </nav>
        <button className="link" onClick={logout}>Баромадан</button>
      </aside>
      <main className="content"><Outlet /></main>
    </div>
  );
}
