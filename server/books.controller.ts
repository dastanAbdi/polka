import { Body, Controller, Get, Post } from '@nestjs/common'
import { BooksService } from './books.service'

@Controller('books')
export class BooksController {
  constructor(private readonly books: BooksService) {}

  @Get()
  list() {
    return this.books.list()
  }

  @Post()
  create(@Body() body: { title?: unknown; author?: unknown }) {
    return this.books.create(body?.title, body?.author)
  }
}
