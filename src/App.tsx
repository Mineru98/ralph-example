import { useEffect, useState } from 'react'
import Board from './components/Board'
import { loadBoard, saveBoard } from './storage'
import type { CardData, ColumnData } from './types'
import './App.css'

function App() {
  const [columns, setColumns] = useState<ColumnData[]>(() => loadBoard())
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null)

  useEffect(() => {
    saveBoard(columns)
  }, [columns])

  function handleAddColumn(title: string) {
    const newColumn: ColumnData = {
      id: crypto.randomUUID(),
      title,
      cards: [],
    }
    setColumns((prev) => [...prev, newColumn])
  }

  function handleAddCard(columnId: string, title: string) {
    const newCard: CardData = {
      id: crypto.randomUUID(),
      title,
    }
    setColumns((prev) =>
      prev.map((column) =>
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
    setColumns((prev) => {
      const sourceColumn = prev.find((column) => column.id === sourceColumnId)
      const card = sourceColumn?.cards.find((c) => c.id === cardId)
      if (!card) {
        return prev
      }

      return prev.map((column) => {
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

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
      </header>
      <Board
        columns={columns}
        draggingCardId={draggingCardId}
        onAddColumn={handleAddColumn}
        onAddCard={handleAddCard}
        onMoveCard={handleMoveCard}
        onCardDragStart={setDraggingCardId}
        onCardDragEnd={() => setDraggingCardId(null)}
      />
    </div>
  )
}

export default App
