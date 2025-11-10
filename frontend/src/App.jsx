// src/App.jsx
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

  // Cargar items al iniciar
  useEffect(() => {
    fetch(`${API_BASE}/api/items`)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('Error al cargar items:', err));
  }, []);

  // Enviar nuevo item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const res = await fetch(`${API_BASE}/api/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() })
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.message || 'Error al crear item');
        return;
      }

      const newItem = await res.json();
      setItems(prev => [newItem, ...prev]);
      setName('');
    } catch (err) {
      console.error(err);
      alert('Error de red');
    }
  };

  return (
    <div className="app-container">
      <h2>Gestor de Items</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Escribe un item..."
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {items.length === 0 ? (
          <p className="no-items">No hay items aún</p>
        ) : (
          items.map(it => (
            <li key={it._id}>
              <span>{it.name}</span>
              <small>{new Date(it.createdAt).toLocaleString()}</small>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
