import { Routes, Route, Navigate } from 'react-router-dom';
import { getToken } from './api';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Products from './pages/Products.jsx';
import SimpleList from './pages/SimpleList.jsx';

const categoriesPage = <SimpleList table="categories" title="Категорияҳо" fields={[{ key: 'name', label: 'Ном' }]} />;
const colorsPage = (
  <SimpleList table="colors" title="Рангҳо"
    fields={[{ key: 'name', label: 'Ном' }, { key: 'hex', label: 'Ранг', type: 'color' }]} />
);
const sizesPage = <SimpleList table="sizes" title="Андозаҳо" fields={[{ key: 'name', label: 'Андоза' }]} />;

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={getToken() ? <Layout /> : <Navigate to="/login" />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={categoriesPage} />
        <Route path="/colors" element={colorsPage} />
        <Route path="/sizes" element={sizesPage} />
      </Route>
    </Routes>
  );
}
