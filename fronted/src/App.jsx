import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000'

function App() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const params = useMemo(() => {
    const url = new URLSearchParams()
    if (search.trim()) url.set('search', search.trim())
    if (difficulty) url.set('difficulty', difficulty)
    if (minPrice !== '') url.set('minPrice', String(minPrice))
    if (maxPrice !== '') url.set('maxPrice', String(maxPrice))
    return url.toString()
  }, [search, difficulty, minPrice, maxPrice])

  useEffect(() => {
    const controller = new AbortController()
    const fetchCourses = async () => {
      try {
        setLoading(true)
        setError('')
        const res = await fetch(`${API_BASE}/courses?${params}`, {
          signal: controller.signal,
        })
        if (!res.ok) {
          const text = await res.text()
          throw new Error(text || 'Failed to fetch')
        }
        const data = await res.json()
        setCourses(data.courses || [])
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Error')
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
    return () => controller.abort()
  }, [params])

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h2>Courses</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(4, 1fr) auto', gap: 12, alignItems: 'end' }}>
        <div>
          <label>Search</label>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="title, description, price" style={{ width: '100%' }} />
        </div>
        <div>
          <label>Difficulty</label>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ width: '100%' }}>
            <option value="">All</option>
            <option value="beginner">Beginner</option>
            <option value="medium">Medium</option>
            <option value="expert">Expert</option>
          </select>
        </div>
        <div>
          <label>Min Price</label>
          <input type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label>Max Price</label>
          <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="1000" />
        </div>
        <button onClick={() => { setSearch(''); setDifficulty(''); setMinPrice(''); setMaxPrice('') }}>Reset</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div style={{ marginTop: 16, display: 'grid', gap: 12 }}>
        {courses.length === 0 && !loading ? (
          <p>No courses found</p>
        ) : (
          courses.map((c) => (
            <div key={c._id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12, textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0 }}>{c.title}</h3>
                <span>${c.price}</span>
              </div>
              <p style={{ margin: '8px 0' }}>{c.description}</p>
              <small>Difficulty: {c.difficultyLevel || 'n/a'} • Created: {new Date(c.createdAt).toLocaleString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App
