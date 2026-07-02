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
  onEditCard: (columnId: string, cardId: string, title: string, description: string) => void
  onDeleteCard: (columnId: string, cardId: string) => void
}

function Board({
  columns,
  draggingCardId,
  onAddColumn,
  onAddCard,
  onMoveCard,
  onCardDragStart,
  onCardDragEnd,
  onEditCard,
  onDeleteCard,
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
          onEditCard={onEditCard}
          onDeleteCard={onDeleteCard}
        />
      ))}
      <AddColumnForm onAdd={onAddColumn} />
    </div>
  )
}

export default Board
