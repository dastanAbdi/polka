import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { LibraryBig } from 'lucide-react'
import { BookForm } from './BookForm'
import { BookList } from './BookList'
import { loadBooks, addBook, type Book, type Draft } from './api'
import './style.css'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [query, setQuery] = useState('')

  async function reload() {
    setStatus('loading')
    try {
      setBooks(await loadBooks())
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }

  useEffect(() => { void reload() }, [])

  async function save(draft: Draft) {
    const book = await addBook(draft)
    setBooks(previous => [book, ...previous])
    setQuery('')
  }

  return <>
    <header><LibraryBig /> Полка</header>
    <div className="hero"><h1>Моя библиотека</h1><img src="/books.svg" alt="" /></div>
    <main>
      <BookForm save={save} disabled={status !== 'ready'} />
      {status === 'loading' && <p role="status">Загружаем книги…</p>}
      {status === 'error' && <section><p role="alert">Не удалось загрузить книги.</p>
        <button onClick={reload}>Повторить загрузку</button></section>}
      {status === 'ready' && <BookList books={books} query={query} onSearch={setQuery} />}
    </main>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
