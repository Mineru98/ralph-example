import type { CardData } from '../types'
import './Card.css'

interface CardProps {
  card: CardData
}

function Card({ card }: CardProps) {
  return (
    <div className="card">
      <p className="card-title">{card.title}</p>
    </div>
  )
}

export default Card
