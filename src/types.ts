export interface CardData {
  id: string
  title: string
}

export interface ColumnData {
  id: string
  title: string
  cards: CardData[]
}
