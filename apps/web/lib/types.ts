export interface Event {
    id: string
    name: string
    date: string // ISO date string (YYYY-MM-DD)
}

export interface EventFormData {
    name: string
    date: string
}