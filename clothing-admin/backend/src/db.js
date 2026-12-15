// backend/src/db.js — база дар як файл (data/db.json), барои оддигӣ
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '../data/db.json');

const seed = {
  categories: [
    { id: 'c1', name: 'Куртаҳо' },
    { id: 'c2', name: 'Шимҳо' },
    { id: 'c3', name: 'Пойафзол' },
  ],
  colors: [
    { id: 'k1', name: 'Сиёҳ', hex: '#111111' },
    { id: 'k2', name: 'Сафед', hex: '#ffffff' },
    { id: 'k3', name: 'Кабуд', hex: '#2f5bd8' },
  ],
  sizes: [
    { id: 's1', name: 'S' },
    { id: 's2', name: 'M' },
    { id: 's3', name: 'L' },
    { id: 's4', name: 'XL' },
  ],
  products: [],
};

function read() {
  if (!fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(seed, null, 2));
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
const write = (data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export const db = {
  list: (table) => read()[table],
  get: (table, id) => read()[table].find((x) => x.id === id),
  create(table, item) {
    const data = read();
    const row = { ...item, id: newId() };
    data[table].push(row);
    write(data);
    return row;
  },
  update(table, id, patch) {
    const data = read();
    const i = data[table].findIndex((x) => x.id === id);
    if (i === -1) return null;
    data[table][i] = { ...data[table][i], ...patch, id };
    write(data);
    return data[table][i];
  },
  remove(table, id) {
    const data = read();
    const before = data[table].length;
    data[table] = data[table].filter((x) => x.id !== id);
    write(data);
    return data[table].length < before;
  },
};
