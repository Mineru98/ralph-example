import { DEFAULT_COLUMNS } from './data/defaultColumns'
import type { BoardData, ColumnData } from './types'

const LEGACY_STORAGE_KEY = 'kanban-board-state'
const BOARDS_STORAGE_KEY = 'kanban-boards-state'
const CURRENT_BOARD_STORAGE_KEY = 'kanban-current-board-id'

function cloneDefaultColumns(): ColumnData[] {
  return DEFAULT_COLUMNS.map((column) => ({ ...column, cards: [...column.cards] }))
}

function createDefaultBoard(title: string): BoardData {
  return {
    id: crypto.randomUUID(),
    title,
    columns: cloneDefaultColumns(),
  }
}

export function createBoard(title: string): BoardData {
  return createDefaultBoard(title)
}

function migrateLegacyBoard(): BoardData[] | null {
  const raw = localStorage.getItem(LEGACY_STORAGE_KEY)
  if (!raw) {
    return null
  }

  localStorage.removeItem(LEGACY_STORAGE_KEY)

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return null
    }
    return [
      {
        id: crypto.randomUUID(),
        title: '내 보드',
        columns: parsed as ColumnData[],
      },
    ]
  } catch {
    return null
  }
}

export function loadBoards(): BoardData[] {
  const raw = localStorage.getItem(BOARDS_STORAGE_KEY)
  if (raw) {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        return parsed as BoardData[]
      }
    } catch {
      // fall through to migration/default
    }
  }

  const boards = migrateLegacyBoard() ?? [createDefaultBoard('내 보드')]
  saveBoards(boards)
  return boards
}

export function saveBoards(boards: BoardData[]): void {
  localStorage.setItem(BOARDS_STORAGE_KEY, JSON.stringify(boards))
}

export function loadCurrentBoardId(): string | null {
  return localStorage.getItem(CURRENT_BOARD_STORAGE_KEY)
}

export function saveCurrentBoardId(id: string): void {
  localStorage.setItem(CURRENT_BOARD_STORAGE_KEY, id)
}
