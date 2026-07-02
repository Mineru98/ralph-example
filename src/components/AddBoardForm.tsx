import { useState } from 'react'
import type { FormEvent } from 'react'
import './AddBoardForm.css'

interface AddBoardFormProps {
  onAdd: (title: string) => void
}

function AddBoardForm({ onAdd }: AddBoardFormProps) {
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
        className="add-board-button"
        onClick={() => setIsEditing(true)}
      >
        + 새 보드
      </button>
    )
  }

  return (
    <form className="add-board-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="add-board-input"
        placeholder="보드 이름 입력"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        autoFocus
      />
      <div className="add-board-actions">
        <button type="submit" className="add-board-confirm">
          추가
        </button>
        <button
          type="button"
          className="add-board-cancel"
          onClick={handleCancel}
        >
          취소
        </button>
      </div>
    </form>
  )
}

export default AddBoardForm
