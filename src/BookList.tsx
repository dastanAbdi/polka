import { BookOpen, Search } from 'lucide-react'
import type { Book } from './api'

type Props = { books: Book[]; query: string; onSearch: (text: string) => void }

export function BookList({ books, query, onSearch }: Props) {
  const term = query.trim().toLowerCase()
  const visible = books.filter(book =>
    [book.title, book.author].some(value => value.toLowerCase().includes(term))
  )
  return <section>
    <h2>На полке <span>{books.length}</span></h2>
    <div className="search">
      <Search size={18} />
      <input type="search" aria-label="Поиск" placeholder="Поиск по названию или автору"
        value={query} onChange={e => onSearch(e.target.value)} />
    </div>
    {!visible.length && <div className="empty"><BookOpen size={32} />
      {books.length === 0
        ? <p>На полке пока пусто. Введите название книги и нажмите «Добавить книгу», чтобы поставить сюда первую.</p>
        : <p>Таких книг не нашлось. Очистите строку поиска, чтобы снова увидеть всю полку.</p>}
    </div>}
    <ul>{visible.map(book => <li key={book.id}>
      <div className={'cover c' + (book.id % 4)} aria-hidden="true">{book.title[0]}</div>
      <div><strong>{book.title}</strong>{book.author || 'Автор не указан'}</div>
    </li>)}</ul>
  </section>
}
