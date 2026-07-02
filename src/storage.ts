import { DEFAULT_COLUMNS } from './data/defaultColumns'
import type { ColumnData } from './types'

const STORAGE_KEY = 'kanban-board-state'

export function loadBoard(): ColumnData[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return DEFAULT_COLUMNS
  }

  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return DEFAULT_COLUMNS
    }
    return parsed as ColumnData[]
  } catch {
    return DEFAULT_COLUMNS
  }
}

export function saveBoard(columns: ColumnData[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(columns))
}
