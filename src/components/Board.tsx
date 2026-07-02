import type { ColumnData } from '../types'
import Column from './Column'
import AddColumnForm from './AddColumnForm'
import './Board.css'

interface BoardProps {
  columns: ColumnData[]
  draggingCardId: string | null
  onAddColumn: (title: string) => void
  onAddCard: (columnId: string, title: string) => void
  onMoveCard: (
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    targetIndex: number,
  ) => void
  onCardDragStart: (cardId: string) => void
  onCardDragEnd: () => void
}

function Board({
  columns,
  draggingCardId,
  onAddColumn,
  onAddCard,
  onMoveCard,
  onCardDragStart,
  onCardDragEnd,
}: BoardProps) {
  return (
    <div className="board">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          draggingCardId={draggingCardId}
          onAddCard={onAddCard}
          onMoveCard={onMoveCard}
          onCardDragStart={onCardDragStart}
          onCardDragEnd={onCardDragEnd}
        />
      ))}
      <AddColumnForm onAdd={onAddColumn} />
    </div>
  )
}

export default Board
