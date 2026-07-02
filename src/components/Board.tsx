import type { ColumnData } from '../types'
import Column from './Column'
import './Board.css'

interface BoardProps {
  columns: ColumnData[]
}

function Board({ columns }: BoardProps) {
  return (
    <div className="board">
      {columns.map((column) => (
        <Column key={column.id} column={column} />
      ))}
    </div>
  )
}

export default Board
