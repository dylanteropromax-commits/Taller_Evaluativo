import { useEffect, useState } from 'react'
import './App.css'

const API_URL = '/api/lotes'
const FORM_INICIAL = { nombre: '', m2: '' }

function App() {
  const [lotes, setLotes] = useState([])
  const [form, setForm] = useState(FORM_INICIAL)
  const [error, setError] = useState('')

  const cargar = async () => {
    setError('')
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error(`No se pudieron cargar los lotes (${res.status})`)
      const data = await res.json()
      setLotes(data)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    cargar()
  }, [])

  const crear = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: form.nombre, m2: Number(form.m2) }),
      })
      if (!res.ok) throw new Error(`No se pudo crear el lote (${res.status})`)
      setForm(FORM_INICIAL)
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  const eliminar = async (id) => {
    setError('')
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error(`No se pudo eliminar el lote (${res.status})`)
      cargar()
    } catch (err) {
      setError(err.message)
    }
  }

  const setCampo = (campo) => (e) => {
    setForm({ ...form, [campo]: e.target.value })
  }

  return (
    <main className="app">
      <h1>Lotes de semillas</h1>
      <form onSubmit={crear} className="form">
        <label>Nombre <input value={form.nombre} onChange={setCampo('nombre')} required /></label>
        <label>Metros cuadrados <input type="number" step="0.01" min="0" value={form.m2} onChange={setCampo('m2')} required /></label>
        <button type="submit">Crear lote</button>
      </form>
      {error && <p className="error">{error}</p>}
      <button type="button" onClick={cargar}>Actualizar</button>
      <table>
        <thead><tr><th>ID</th><th>Nombre</th><th>m2</th><th>Acciones</th></tr></thead>
        <tbody>
          {lotes.map(({ id, nombre, m2 }) => (
            <tr key={id}>
              <td>{id}</td><td>{nombre}</td><td>{m2}</td>
              <td><button type="button" onClick={() => eliminar(id)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}

export default App