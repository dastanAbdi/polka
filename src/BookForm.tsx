import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import type { Draft } from './api'

type Props = { disabled: boolean; save: (draft: Draft) => Promise<void> }

export function BookForm({ disabled, save }: Props) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return setError('Введите название книги')
    setSaving(true)
    setError('')
    try {
      await save({ title: title.trim(), author: author.trim() })
      setTitle('')
      setAuthor('')
    } catch {
      setError('Не удалось добавить книгу. Проверьте соединение и повторите.')
    } finally {
      setSaving(false)
    }
  }

  return <form onSubmit={submit}>
    <h2>Новая книга</h2>
    <fieldset disabled={disabled || saving}>
      <label>Название<input placeholder="Например, Дюна" maxLength={120} value={title}
        onChange={e => { setTitle(e.target.value); setError('') }} /></label>
      <label>Автор <small>необязательно</small>
        <input placeholder="Имя и фамилия" maxLength={80} value={author}
          onChange={e => setAuthor(e.target.value)} /></label>
      <button><Plus size={19} />{saving ? 'Добавляем…' : 'Добавить книгу'}</button>
    </fieldset>
    {error && <p role="alert">{error}</p>}
  </form>
}
