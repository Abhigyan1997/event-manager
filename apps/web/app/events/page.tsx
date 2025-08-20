"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Trash2, Calendar, Search, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface Event {
    id: string
    name: string
    date: string
}

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([])
    const [eventName, setEventName] = useState("")
    const [eventDate, setEventDate] = useState("")
    const [searchQuery, setSearchQuery] = useState("")

    // Load events from localStorage on mount
    useEffect(() => {
        const savedEvents = localStorage.getItem("events")
        if (savedEvents) {
            setEvents(JSON.parse(savedEvents))
        }
    }, [])

    // Save events to localStorage whenever events change
    useEffect(() => {
        localStorage.setItem("events", JSON.stringify(events))
    }, [events])

    const addEvent = (e: React.FormEvent) => {
        e.preventDefault()
        if (!eventName.trim() || !eventDate) return

        const newEvent: Event = {
            id: Date.now().toString(),
            name: eventName.trim(),
            date: eventDate,
        }

        setEvents((prev) => [...prev, newEvent])
        setEventName("")
        setEventDate("")
    }

    const deleteEvent = (id: string) => {
        setEvents((prev) => prev.filter((event) => event.id !== id))
    }

    const filteredEvents = events.filter((event) => event.name.toLowerCase().includes(searchQuery.toLowerCase()))

    const isUpcoming = (date: string) => {
        const eventDate = new Date(date)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        return eventDate >= today
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="text-center space-y-2 pt-8">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">Event Manager</h1>
                    <p className="text-slate-600 dark:text-slate-400">Organize and track your upcoming events</p>
                </div>

                {/* Add Event Form */}
                <Card className="shadow-lg border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                            <Plus className="w-5 h-5" />
                            Add New Event
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={addEvent} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="eventName" className="text-slate-700 dark:text-slate-300">
                                        Event Name
                                    </Label>
                                    <Input
                                        id="eventName"
                                        type="text"
                                        placeholder="Enter event name..."
                                        value={eventName}
                                        onChange={(e) => setEventName(e.target.value)}
                                        required
                                        className="shadow-sm border-slate-200 dark:border-slate-600 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="eventDate" className="text-slate-700 dark:text-slate-300">
                                        Event Date
                                    </Label>
                                    <Input
                                        id="eventDate"
                                        type="date"
                                        value={eventDate}
                                        onChange={(e) => setEventDate(e.target.value)}
                                        required
                                        className="shadow-sm border-slate-200 dark:border-slate-600 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
                                    />
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Add Event
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Search Bar */}
                {events.length > 0 && (
                    <Card className="shadow-lg border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                        <CardContent className="pt-6">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                                <Input
                                    type="text"
                                    placeholder="Search events..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 shadow-sm border-slate-200 dark:border-slate-600 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
                                />
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Events List */}
                <div className="space-y-4">
                    {filteredEvents.length === 0 ? (
                        <Card className="shadow-lg border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                            <CardContent className="pt-6">
                                <div className="text-center py-12">
                                    <Calendar className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold text-slate-600 dark:text-slate-400 mb-2">
                                        {events.length === 0 ? "No events yet" : "No events found"}
                                    </h3>
                                    <p className="text-slate-500 dark:text-slate-500">
                                        {events.length === 0 ? "Add your first event to get started!" : "Try adjusting your search query."}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-4">
                            {filteredEvents
                                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                                .map((event) => (
                                    <Card
                                        key={event.id}
                                        className={cn(
                                            "shadow-lg border-0 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:scale-[1.01] group",
                                            isUpcoming(event.date)
                                                ? "bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-l-4 border-l-blue-500"
                                                : "bg-white/80 dark:bg-slate-800/80",
                                        )}
                                    >
                                        <CardContent className="pt-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1 space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{event.name}</h3>
                                                        {isUpcoming(event.date) && (
                                                            <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 rounded-full">
                                                                Upcoming
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                                        <Calendar className="w-4 h-4" />
                                                        <span className="text-sm">{formatDate(event.date)}</span>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => deleteEvent(event.id)}
                                                    className="text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-all duration-200"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
