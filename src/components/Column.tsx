import type { ColumnData } from '../types'
import './Column.css'

interface ColumnProps {
  column: ColumnData
}

function Column({ column }: ColumnProps) {
  return (
    <div className="column">
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="column-count">{column.cards.length}</span>
      </div>
      <div className="column-cards"></div>
    </div>
  )
}

export default Column
