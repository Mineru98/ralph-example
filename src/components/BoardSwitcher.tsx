import type { BoardData } from '../types'
import AddBoardForm from './AddBoardForm'
import './BoardSwitcher.css'

interface BoardSwitcherProps {
  boards: BoardData[]
  currentBoardId: string
  onSelectBoard: (boardId: string) => void
  onAddBoard: (title: string) => void
}

function BoardSwitcher({
  boards,
  currentBoardId,
  onSelectBoard,
  onAddBoard,
}: BoardSwitcherProps) {
  return (
    <div className="board-switcher">
      {boards.map((board) => (
        <button
          key={board.id}
          type="button"
          className={`board-tab${board.id === currentBoardId ? ' board-tab-active' : ''}`}
          onClick={() => onSelectBoard(board.id)}
        >
          {board.title}
        </button>
      ))}
      <AddBoardForm onAdd={onAddBoard} />
    </div>
  )
}

export default BoardSwitcher
