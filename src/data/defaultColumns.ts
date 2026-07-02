import type { ColumnData } from '../types'

export const DEFAULT_COLUMNS: ColumnData[] = [
  { id: 'todo', title: 'To Do', cards: [] },
  { id: 'in-progress', title: 'In Progress', cards: [] },
  { id: 'done', title: 'Done', cards: [] },
]
