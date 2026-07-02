import { useState } from 'react'
import type { FormEvent } from 'react'
import './AddColumnForm.css'

interface AddColumnFormProps {
  onAdd: (title: string) => void
}

function AddColumnForm({ onAdd }: AddColumnFormProps) {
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
        className="add-column-button"
        onClick={() => setIsEditing(true)}
      >
        + 컬럼 추가
      </button>
    )
  }

  return (
    <form className="add-column-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-column-input"
        placeholder="컬럼 제목 입력"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        autoFocus
      />
      <div className="add-column-actions">
        <button type="submit" className="add-column-confirm">
          추가
        </button>
        <button
          type="button"
          className="add-column-cancel"
          onClick={handleCancel}
        >
          취소
        </button>
      </div>
    </form>
  )
}

export default AddColumnForm
