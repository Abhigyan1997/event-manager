import { create } from 'zustand'
import type { Event } from './types'

interface EventStore {
    events: Event[]
    addEvent: (event: Omit<Event, 'id'>) => void
    deleteEvent: (id: string) => void
    loadFromStorage: () => void
}

// Generate unique ID
const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Storage helpers
const STORAGE_KEY = 'events'

const saveToStorage = (events: Event[]) => {
    if (typeof window !== 'undefined') {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
        } catch (error) {
            console.warn('Failed to save events to localStorage:', error)
        }
    }
}

const loadFromStorage = (): Event[] => {
    if (typeof window !== 'undefined') {
        try {
            const stored = localStorage.getItem(STORAGE_KEY)
            return stored ? JSON.parse(stored) : []
        } catch (error) {
            console.warn('Failed to load events from localStorage:', error)
            return []
        }
    }
    return []
}

export const useEventStore = create<EventStore>((set, get) => ({
    events: [],

    addEvent: (eventData) => {
        const newEvent: Event = {
            id: generateId(),
            ...eventData,
        }

        set((state) => {
            const updatedEvents = [...state.events, newEvent]
            saveToStorage(updatedEvents)
            return { events: updatedEvents }
        })
    },

    deleteEvent: (id) => {
        set((state) => {
            const updatedEvents = state.events.filter(event => event.id !== id)
            saveToStorage(updatedEvents)
            return { events: updatedEvents }
        })
    },

    loadFromStorage: () => {
        const storedEvents = loadFromStorage()
        set({ events: storedEvents })
    },
}))