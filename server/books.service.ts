import { BadRequestException, Injectable } from '@nestjs/common'

interface Book {
  id: number
  title: string
  author: string
}

@Injectable()
export class BooksService {
  private readonly books: Book[] = []
  private nextId = 1

  list() {
    return this.books
  }

  create(rawTitle: unknown, rawAuthor: unknown) {
    const title = typeof rawTitle === 'string' ? rawTitle.trim() : ''
    if (!title) throw new BadRequestException('Введите название книги')
    if (rawAuthor !== undefined && typeof rawAuthor !== 'string') {
      throw new BadRequestException('Автор должен быть строкой')
    }
    const author = rawAuthor?.trim() ?? ''
    if (title.length > 120 || author.length > 80) {
      throw new BadRequestException('Слишком длинное название или имя автора')
    }
    const book = { id: this.nextId++, title, author }
    this.books.unshift(book)
    return book
  }
}
