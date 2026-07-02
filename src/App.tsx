import { useState } from 'react'
import Board from './components/Board'
import { DEFAULT_COLUMNS } from './data/defaultColumns'
import type { CardData, ColumnData } from './types'
import './App.css'

function App() {
  const [columns, setColumns] = useState<ColumnData[]>(DEFAULT_COLUMNS)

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

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
      </header>
      <Board
        columns={columns}
        onAddColumn={handleAddColumn}
        onAddCard={handleAddCard}
      />
    </div>
  )
}

export default App
