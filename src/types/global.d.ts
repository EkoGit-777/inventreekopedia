interface ModelType {
  created_at: Date
}

interface PaginationType {
  page: number
  limit: number
  total: number
  totalPages: number
}

interface ApiCollection<T> {
  data: T[]
  pagination?: Pagination
}

interface OptionSelectType {
  id: number | null | undefined
  name: string
  disabled?: boolean
  hidden?: boolean
}