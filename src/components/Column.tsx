import { useState } from 'react'
import type { DragEvent, FormEvent, KeyboardEvent } from 'react'
import type { CardData, ColumnData } from '../types'
import Card from './Card'
import AddCardForm from './AddCardForm'
import './Column.css'

interface ColumnProps {
  column: ColumnData
  draggingCardId: string | null
  onAddCard: (columnId: string, title: string) => void
  onMoveCard: (
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    targetIndex: number,
  ) => void
  onCardDragStart: (cardId: string) => void
  onCardDragEnd: () => void
  onEditCard: (columnId: string, cardId: string, title: string, description: string) => void
  onDeleteCard: (columnId: string, cardId: string) => void
  onRenameColumn: (columnId: string, title: string) => void
  onDeleteColumn: (columnId: string) => void
}

interface DragPayload {
  cardId: string
  sourceColumnId: string
}

function Column({
  column,
  draggingCardId,
  onAddCard,
  onMoveCard,
  onCardDragStart,
  onCardDragEnd,
  onEditCard,
  onDeleteCard,
  onRenameColumn,
  onDeleteColumn,
}: ColumnProps) {
  const [dropIndex, setDropIndex] = useState<number | null>(null)
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [titleDraft, setTitleDraft] = useState(column.title)

  function handleCardDragStart(event: DragEvent<HTMLDivElement>, card: CardData) {
    event.dataTransfer.effectAllowed = 'move'
    const payload: DragPayload = { cardId: card.id, sourceColumnId: column.id }
    event.dataTransfer.setData('application/json', JSON.stringify(payload))
    onCardDragStart(card.id)
  }

  function handleCardDragEnd() {
    onCardDragEnd()
    setDropIndex(null)
  }

  function handleCardDragOver(event: DragEvent<HTMLDivElement>, index: number) {
    event.preventDefault()
    const rect = event.currentTarget.getBoundingClientRect()
    const isAfter = event.clientY > rect.top + rect.height / 2
    setDropIndex(isAfter ? index + 1 : index)
  }

  function handleContainerDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    if (event.target === event.currentTarget) {
      setDropIndex(column.cards.length)
    }
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    const raw = event.dataTransfer.getData('application/json')
    const targetIndex = dropIndex ?? column.cards.length
    setDropIndex(null)
    if (!raw) {
      return
    }
    const { cardId, sourceColumnId } = JSON.parse(raw) as DragPayload
    onMoveCard(cardId, sourceColumnId, column.id, targetIndex)
  }

  function startEditingTitle() {
    setTitleDraft(column.title)
    setIsEditingTitle(true)
  }

  function commitTitle() {
    const trimmed = titleDraft.trim()
    if (trimmed && trimmed !== column.title) {
      onRenameColumn(column.id, trimmed)
    }
    setIsEditingTitle(false)
  }

  function handleTitleSubmit(event: FormEvent) {
    event.preventDefault()
    commitTitle()
  }

  function handleTitleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsEditingTitle(false)
    }
  }

  function handleDeleteColumn() {
    const confirmed = window.confirm(
      `"${column.title}" 컬럼을 삭제할까요? 포함된 모든 카드가 함께 삭제됩니다.`,
    )
    if (confirmed) {
      onDeleteColumn(column.id)
    }
  }

  return (
    <div className="column">
      <div className="column-header">
        {isEditingTitle ? (
          <form className="column-title-form" onSubmit={handleTitleSubmit}>
            <input
              className="column-title-input"
              value={titleDraft}
              onChange={(event) => setTitleDraft(event.target.value)}
              onBlur={commitTitle}
              onKeyDown={handleTitleKeyDown}
              autoFocus
            />
          </form>
        ) : (
          <h2 className="column-title" onClick={startEditingTitle}>
            {column.title}
          </h2>
        )}
        <span className="column-count">{column.cards.length}</span>
        <button
          type="button"
          className="column-delete-button"
          onClick={handleDeleteColumn}
        >
          ×
        </button>
      </div>
      <div
        className="column-cards"
        onDragOver={handleContainerDragOver}
        onDrop={handleDrop}
      >
        {column.cards.map((card, index) => (
          <div key={card.id} className="card-slot">
            {dropIndex === index && <div className="drop-indicator" />}
            <Card
              card={card}
              isDragging={card.id === draggingCardId}
              onDragStart={(event) => handleCardDragStart(event, card)}
              onDragEnd={handleCardDragEnd}
              onDragOver={(event) => handleCardDragOver(event, index)}
              onEdit={(title, description) => onEditCard(column.id, card.id, title, description)}
              onDelete={() => onDeleteCard(column.id, card.id)}
            />
          </div>
        ))}
        {dropIndex === column.cards.length && <div className="drop-indicator" />}
      </div>
      <AddCardForm onAdd={(title) => onAddCard(column.id, title)} />
    </div>
  )
}

export default Column
