import type { DragEvent } from 'react'
import type { CardData } from '../types'
import './Card.css'

interface CardProps {
  card: CardData
  isDragging: boolean
  onDragStart: (event: DragEvent<HTMLDivElement>) => void
  onDragEnd: () => void
  onDragOver: (event: DragEvent<HTMLDivElement>) => void
}

function Card({ card, isDragging, onDragStart, onDragEnd, onDragOver }: CardProps) {
  return (
    <div
      className={`card${isDragging ? ' card-dragging' : ''}`}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
    >
      <p className="card-title">{card.title}</p>
    </div>
  )
}

export default Card
