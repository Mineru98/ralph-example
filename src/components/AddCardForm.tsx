import { useState } from 'react'
import type { FormEvent } from 'react'
import './AddCardForm.css'

interface AddCardFormProps {
  onAdd: (title: string) => void
}

function AddCardForm({ onAdd }: AddCardFormProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) {
      return
    }
    onAdd(trimmed)
    setTitle('')
    setIsEditing(false)
  }

  function handleCancel() {
    setTitle('')
    setIsEditing(false)
  }

  if (!isEditing) {
    return (
      <button
        type="button"
        className="add-card-button"
        onClick={() => setIsEditing(true)}
      >
        + 카드 추가
      </button>
    )
  }

  return (
    <form className="add-card-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-card-input"
        placeholder="카드 제목 입력"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        autoFocus
      />
      <div className="add-card-actions">
        <button type="submit" className="add-card-confirm">
          추가
        </button>
        <button
          type="button"
          className="add-card-cancel"
          onClick={handleCancel}
        >
          취소
        </button>
      </div>
    </form>
  )
}

export default AddCardForm
