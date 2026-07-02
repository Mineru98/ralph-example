import Board from './components/Board'
import { DEFAULT_COLUMNS } from './data/defaultColumns'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Kanban Board</h1>
      </header>
      <Board columns={DEFAULT_COLUMNS} />
    </div>
  )
}

export default App
