import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { BooksModule } from './books.module'

async function bootstrap() {
  const app = await NestFactory.create(BooksModule)
  await app.listen(3000, '127.0.0.1')
}
void bootstrap()
