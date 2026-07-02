import type { ColumnData } from '../types'
import Column from './Column'
import AddColumnForm from './AddColumnForm'
import './Board.css'

interface BoardProps {
  columns: ColumnData[]
  onAddColumn: (title: string) => void
  onAddCard: (columnId: string, title: string) => void
}

function Board({ columns, onAddColumn, onAddCard }: BoardProps) {
  return (
    <div className="board">
      {columns.map((column) => (
        <Column key={column.id} column={column} onAddCard={onAddCard} />
      ))}
      <AddColumnForm onAdd={onAddColumn} />
    </div>
  )
}

export default Board
