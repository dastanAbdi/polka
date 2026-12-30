export type Book = { id: number; title: string; author: string }
export type Draft = Omit<Book, 'id'>

async function request<T>(options?: RequestInit): Promise<T> {
  const response = await fetch('/api/books', options)
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json()
}

export const loadBooks = () => request<Book[]>()
export const addBook = (book: Draft) => request<Book>({
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(book),
})
