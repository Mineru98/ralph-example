import type { ColumnData } from '../types'
import Card from './Card'
import AddCardForm from './AddCardForm'
import './Column.css'

interface ColumnProps {
  column: ColumnData
  onAddCard: (columnId: string, title: string) => void
}

function Column({ column, onAddCard }: ColumnProps) {
  return (
    <div className="column">
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="column-count">{column.cards.length}</span>
      </div>
      <div className="column-cards">
        {column.cards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>
      <AddCardForm onAdd={(title) => onAddCard(column.id, title)} />
    </div>
  )
}

export default Column
