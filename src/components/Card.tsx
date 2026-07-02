import { useState } from 'react'
import type { DragEvent, FormEvent, KeyboardEvent } from 'react'
import type { CardData } from '../types'
import './Card.css'

interface CardProps {
  card: CardData
  isDragging: boolean
  onDragStart: (event: DragEvent<HTMLDivElement>) => void
  onDragEnd: () => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
  onEdit: (title: string, description: string) => void
  onDelete: () => void
}

function Card({
  card,
  isDragging,
  onDragStart,
  onDragEnd,
  onDragOver,
  onEdit,
  onDelete,
}: CardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(card.title)
  const [draftDescription, setDraftDescription] = useState(card.description ?? '')

  function startEditing() {
    setDraftTitle(card.title)
    setDraftDescription(card.description ?? '')
    setIsEditing(true)
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmedTitle = draftTitle.trim()
    if (!trimmedTitle) {
      return
    }
    onEdit(trimmedTitle, draftDescription.trim())
    setIsEditing(false)
  }

  function handleCancel() {
    setIsEditing(false)
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      handleCancel()
    }
  }

  if (isEditing) {
    return (
      <form
        className="card card-editing"
        onSubmit={handleSubmit}
        onKeyDown={handleKeyDown}
      >
        <input
          type="text"
          className="card-edit-title"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          autoFocus
        />
        <textarea
          className="card-edit-description"
          placeholder="설명 추가 (선택)"
          value={draftDescription}
          onChange={(event) => setDraftDescription(event.target.value)}
          rows={3}
        />
        <div className="card-edit-actions">
          <button type="submit" className="card-edit-save">
            저장
          </button>
          <button type="button" className="card-edit-cancel" onClick={handleCancel}>
            취소
          </button>
        </div>
      </form>
    )
  }

  return (
    <div
      className={`card${isDragging ? ' card-dragging' : ''}`}
      draggable
      onClick={startEditing}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
    >
      <div className="card-header-row">
        <p className="card-title">{card.title}</p>
        <button
          type="button"
          className="card-delete-button"
          onClick={(event) => {
            event.stopPropagation()
            const confirmed = window.confirm('이 카드를 삭제할까요?')
            if (confirmed) {
              onDelete()
            }
          }}
        >
          ×
        </button>
      </div>
      {card.description && <p className="card-description">{card.description}</p>}
    </div>
  )
}

export default Card
