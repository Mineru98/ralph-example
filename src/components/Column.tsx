import { useState } from 'react'
import type { DragEvent } from 'react'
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
}: ColumnProps) {
  const [dropIndex, setDropIndex] = useState<number | null>(null)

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

  return (
    <div className="column">
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="column-count">{column.cards.length}</span>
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
