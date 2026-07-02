import { useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import './BoardHeader.css'

interface BoardHeaderProps {
  title: string
  onRename: (title: string) => void
  onDelete: () => void
}

function BoardHeader({ title, onRename, onDelete }: BoardHeaderProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(title)

  function startEditing() {
    setDraft(title)
    setIsEditing(true)
  }

  function commit() {
    const trimmed = draft.trim()
    if (trimmed && trimmed !== title) {
      onRename(trimmed)
    }
    setIsEditing(false)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    commit()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsEditing(false)
    }
  }

  function handleDelete() {
    const confirmed = window.confirm(
      `"${title}" 보드를 삭제할까요? 포함된 모든 컬럼과 카드가 함께 삭제됩니다.`,
    )
    if (confirmed) {
      onDelete()
    }
  }

  return (
    <div className="board-header">
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            className="board-title-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        </form>
      ) : (
        <h1 className="board-title" onClick={startEditing}>
          {title}
        </h1>
      )}
      <button type="button" className="board-delete-button" onClick={handleDelete}>
        보드 삭제
      </button>
    </div>
  )
}

export default BoardHeader
