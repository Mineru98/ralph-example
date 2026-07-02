import type { ColumnData } from '../types'
import Column from './Column'
import AddColumnForm from './AddColumnForm'
import './Board.css'

interface BoardProps {
  columns: ColumnData[]
  onAddColumn: (title: string) => void
}

function Board({ columns, onAddColumn }: BoardProps) {
  return (
    <div className="board">
      {columns.map((column) => (
        <Column key={column.id} column={column} />
      ))}
      <AddColumnForm onAdd={onAddColumn} />
    </div>
  )
}

export default Board
