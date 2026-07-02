import { useEffect, useState } from 'react'
import Board from './components/Board'
import BoardHeader from './components/BoardHeader'
import BoardSwitcher from './components/BoardSwitcher'
import {
  createBoard,
  loadBoards,
  loadCurrentBoardId,
  saveBoards,
  saveCurrentBoardId,
} from './storage'
import type { BoardData, CardData, ColumnData } from './types'
import './App.css'

function App() {
  const [boards, setBoards] = useState<BoardData[]>(() => loadBoards())
  const [currentBoardId, setCurrentBoardId] = useState<string>(() => {
    const savedId = loadCurrentBoardId()
    const availableBoards = loadBoards()
    if (savedId && availableBoards.some((board) => board.id === savedId)) {
      return savedId
    }
    return availableBoards[0].id
  })
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null)

  useEffect(() => {
    saveBoards(boards)
  }, [boards])

  useEffect(() => {
    saveCurrentBoardId(currentBoardId)
  }, [currentBoardId])

  const currentBoard = boards.find((board) => board.id === currentBoardId) ?? boards[0]

  function updateCurrentBoardColumns(
    updater: (columns: ColumnData[]) => ColumnData[],
  ) {
    setBoards((prev) =>
      prev.map((board) =>
        board.id === currentBoard.id
          ? { ...board, columns: updater(board.columns) }
          : board,
      ),
    )
  }

  function handleAddColumn(title: string) {
    const newColumn: ColumnData = {
      id: crypto.randomUUID(),
      title,
      cards: [],
    }
    updateCurrentBoardColumns((columns) => [...columns, newColumn])
  }

  function handleAddCard(columnId: string, title: string) {
    const newCard: CardData = {
      id: crypto.randomUUID(),
      title,
    }
    updateCurrentBoardColumns((columns) =>
      columns.map((column) =>
        column.id === columnId
          ? { ...column, cards: [...column.cards, newCard] }
          : column,
      ),
    )
  }

  function handleMoveCard(
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    targetIndex: number,
  ) {
    updateCurrentBoardColumns((columns) => {
      const sourceColumn = columns.find((column) => column.id === sourceColumnId)
      const card = sourceColumn?.cards.find((c) => c.id === cardId)
      if (!card) {
        return columns
      }

      return columns.map((column) => {
        if (column.id === sourceColumnId && column.id === targetColumnId) {
          const currentIndex = column.cards.findIndex((c) => c.id === cardId)
          const withoutCard = column.cards.filter((c) => c.id !== cardId)
          let insertIndex = targetIndex
          if (currentIndex !== -1 && currentIndex < targetIndex) {
            insertIndex -= 1
          }
          insertIndex = Math.max(0, Math.min(insertIndex, withoutCard.length))
          const newCards = [...withoutCard]
          newCards.splice(insertIndex, 0, card)
          return { ...column, cards: newCards }
        }

        if (column.id === sourceColumnId) {
          return {
            ...column,
            cards: column.cards.filter((c) => c.id !== cardId),
          }
        }

        if (column.id === targetColumnId) {
          const insertIndex = Math.max(0, Math.min(targetIndex, column.cards.length))
          const newCards = [...column.cards]
          newCards.splice(insertIndex, 0, card)
          return { ...column, cards: newCards }
        }

        return column
      })
    })
  }

  function handleEditCard(
    columnId: string,
    cardId: string,
    title: string,
    description: string,
  ) {
    updateCurrentBoardColumns((columns) =>
      columns.map((column) =>
        column.id === columnId
          ? {
              ...column,
              cards: column.cards.map((card) =>
                card.id === cardId
                  ? { ...card, title, description: description || undefined }
                  : card,
              ),
            }
          : column,
      ),
    )
  }

  function handleDeleteCard(columnId: string, cardId: string) {
    updateCurrentBoardColumns((columns) =>
      columns.map((column) =>
        column.id === columnId
          ? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
          : column,
      ),
    )
  }

  function handleRenameColumn(columnId: string, title: string) {
    updateCurrentBoardColumns((columns) =>
      columns.map((column) => (column.id === columnId ? { ...column, title } : column)),
    )
  }

  function handleDeleteColumn(columnId: string) {
    updateCurrentBoardColumns((columns) => columns.filter((column) => column.id !== columnId))
  }

  function handleSelectBoard(boardId: string) {
    setCurrentBoardId(boardId)
  }

  function handleAddBoard(title: string) {
    const newBoard = createBoard(title)
    setBoards((prev) => [...prev, newBoard])
    setCurrentBoardId(newBoard.id)
  }

  function handleRenameBoard(title: string) {
    setBoards((prev) =>
      prev.map((board) => (board.id === currentBoard.id ? { ...board, title } : board)),
    )
  }

  function handleDeleteBoard() {
    const remaining = boards.filter((board) => board.id !== currentBoard.id)
    if (remaining.length > 0) {
      setBoards(remaining)
      setCurrentBoardId(remaining[0].id)
      return
    }
    const fallback = createBoard('내 보드')
    setBoards([fallback])
    setCurrentBoardId(fallback.id)
  }

  return (
    <div className="app">
      <header className="app-header">
        <BoardSwitcher
          boards={boards}
          currentBoardId={currentBoardId}
          onSelectBoard={handleSelectBoard}
          onAddBoard={handleAddBoard}
        />
        <BoardHeader
          title={currentBoard.title}
          onRename={handleRenameBoard}
          onDelete={handleDeleteBoard}
        />
      </header>
      <Board
        columns={currentBoard.columns}
        draggingCardId={draggingCardId}
        onAddColumn={handleAddColumn}
        onAddCard={handleAddCard}
        onMoveCard={handleMoveCard}
        onCardDragStart={setDraggingCardId}
        onCardDragEnd={() => setDraggingCardId(null)}
        onEditCard={handleEditCard}
        onDeleteCard={handleDeleteCard}
        onRenameColumn={handleRenameColumn}
        onDeleteColumn={handleDeleteColumn}
      />
    </div>
  )
}

export default App
