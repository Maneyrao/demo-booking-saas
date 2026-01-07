"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Check, Clock, Calendar, User, Scissors, ChevronRight, ChevronLeft, Sun, Sunset, Moon } from "lucide-react"
import { cn } from "@/lib/utils"

// Types
interface Service {
  id: string
  name: string
  price: number
  duration: number
  image: string
}

interface Staff {
  id: string
  name: string
  avatar: string
  nextSlot: string
}

interface TimeSlot {
  time: string
  period: "morning" | "afternoon" | "evening"
}

interface BookingState {
  service: Service | null
  staff: Staff | null
  date: Date | null
  time: string | null
}

// Mock Data
const services: Service[] = [
  {
    id: "1",
    name: "Corte Premium",
    price: 18.0,
    duration: 45,
    image: "/premium-fade-haircut-barbershop.jpg",
  },
  {
    id: "2",
    name: "Barba Express",
    price: 10.0,
    duration: 20,
    image: "/beard-trim-barbershop.png",
  },
  {
    id: "3",
    name: "Pack Amsterdam (Corte + Barba)",
    price: 25.0,
    duration: 60,
    image: "/full-service-haircut-and-beard-barbershop.jpg",
  },
]

const staffMembers: Staff[] = [
  {
    id: "1",
    name: "Juan Pérez",
    avatar: "/male-barber-professional-portrait.jpg",
    nextSlot: "Today 15:30",
  },
  {
    id: "2",
    name: "Matias Damonte",
    avatar: "/male-barber-portrait-dark-hair.jpg",
    nextSlot: "Today 16:00",
  },
  {
    id: "3",
    name: "Franco A.",
    avatar: "/male-barber-portrait-beard.jpg",
    nextSlot: "Tomorrow 10:00",
  },
]

const timeSlots: TimeSlot[] = [
  { time: "09:00", period: "morning" },
  { time: "09:30", period: "morning" },
  { time: "10:00", period: "morning" },
  { time: "10:30", period: "morning" },
  { time: "11:00", period: "morning" },
  { time: "11:30", period: "morning" },
  { time: "12:00", period: "afternoon" },
  { time: "12:30", period: "afternoon" },
  { time: "13:00", period: "afternoon" },
  { time: "14:00", period: "afternoon" },
  { time: "14:30", period: "afternoon" },
  { time: "15:00", period: "afternoon" },
  { time: "15:30", period: "afternoon" },
  { time: "16:00", period: "afternoon" },
  { time: "17:00", period: "evening" },
  { time: "17:30", period: "evening" },
  { time: "18:00", period: "evening" },
  { time: "18:30", period: "evening" },
  { time: "19:00", period: "evening" },
  { time: "19:30", period: "evening" },
]

// Helper to get next 7 days
const getNext7Days = () => {
  const days = []
  const today = new Date()
  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    days.push(date)
  }
  return days
}

const formatDayName = (date: Date) => {
  return date.toLocaleDateString("en-US", { weekday: "short" })
}

const formatDayNumber = (date: Date) => {
  return date.getDate()
}

// Animation variants
const stepVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

export function BookingWidget() {
  const [currentStep, setCurrentStep] = useState(0)
  const [booking, setBooking] = useState<BookingState>({
    service: null,
    staff: null,
    date: null,
    time: null,
  })

  const steps = ["Services", "Staff", "Date & Time", "Review"]

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return booking.service !== null
      case 1:
        return booking.staff !== null
      case 2:
        return booking.date !== null && booking.time !== null
      case 3:
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    if (canProceed() && currentStep < 3) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleConfirm = () => {
    alert("Booking confirmed! We'll send you a confirmation shortly.")
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
              <Scissors className="w-5 h-5 text-zinc-950" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-zinc-50">Club Amsterdam</h1>
              <p className="text-xs text-zinc-500">Premium Barbershop</p>
            </div>
          </div>
          {/* Step indicator for mobile */}
          <div className="md:hidden">
            <Badge variant="outline" className="border-amber-500/50 text-amber-500">
              {currentStep + 1} / {steps.length}
            </Badge>
          </div>
        </div>
      </header>

      {/* Progress bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 hidden md:block">
        <div className="flex items-center gap-2">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center">
              <div
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-all",
                  index === currentStep
                    ? "bg-amber-500 text-zinc-950 font-medium"
                    : index < currentStep
                      ? "bg-zinc-800 text-amber-500"
                      : "bg-zinc-900 text-zinc-500",
                )}
              >
                {index < currentStep ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span className="w-4 h-4 flex items-center justify-center text-xs">{index + 1}</span>
                )}
                {step}
              </div>
              {index < steps.length - 1 && <ChevronRight className="w-4 h-4 text-zinc-700 mx-1" />}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-6 pb-32 md:pb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left side - Booking flow (65%) */}
          <div className="lg:w-[65%]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <ServiceSelection
                    services={services}
                    selectedService={booking.service}
                    onSelect={(service) => setBooking({ ...booking, service })}
                  />
                )}
                {currentStep === 1 && (
                  <StaffSelection
                    staff={staffMembers}
                    selectedStaff={booking.staff}
                    onSelect={(staff) => setBooking({ ...booking, staff })}
                  />
                )}
                {currentStep === 2 && (
                  <DateTimeSelection
                    selectedDate={booking.date}
                    selectedTime={booking.time}
                    onSelectDate={(date) => setBooking({ ...booking, date })}
                    onSelectTime={(time) => setBooking({ ...booking, time })}
                  />
                )}
                {currentStep === 3 && <ReviewStep booking={booking} />}
              </motion.div>
            </AnimatePresence>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center justify-between mt-8">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-50 bg-transparent"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              {currentStep < 3 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold"
                >
                  Continue
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={handleConfirm} className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold">
                  Confirm Booking
                  <Check className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>

          {/* Right side - Summary panel (35%) - Desktop only */}
          <div className="hidden lg:block lg:w-[35%]">
            <SummaryPanel booking={booking} currentStep={currentStep} />
          </div>
        </div>
      </div>

      {/* Mobile bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 p-4 lg:hidden">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-xs text-zinc-500">Total</p>
            <p className="text-2xl font-bold text-amber-500">${booking.service?.price.toFixed(2) || "0.00"}</p>
          </div>
          <div className="flex gap-2">
            {currentStep > 0 && (
              <Button
                variant="outline"
                size="icon"
                onClick={handleBack}
                className="border-zinc-700 text-zinc-300 bg-transparent"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
            )}
            {currentStep < 3 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold px-8"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleConfirm}
                className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold px-6"
              >
                Confirm
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Step 1: Service Selection
function ServiceSelection({
  services,
  selectedService,
  onSelect,
}: {
  services: Service[]
  selectedService: Service | null
  onSelect: (service: Service) => void
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-50 mb-2">Choose Your Service</h2>
      <p className="text-zinc-400 mb-6">Select the service that fits your style</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <Card
            key={service.id}
            className={cn(
              "bg-zinc-900 border-2 cursor-pointer transition-all hover:border-zinc-700",
              selectedService?.id === service.id ? "border-amber-500 ring-1 ring-amber-500/20" : "border-zinc-800",
            )}
            onClick={() => onSelect(service)}
          >
            <CardContent className="p-4 flex gap-4">
              <div className="relative">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                {selectedService?.id === service.id && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-zinc-950" />
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-semibold text-zinc-50">{service.name}</h3>
                <div className="flex items-center gap-2 mt-1 text-zinc-400 text-sm">
                  <Clock className="w-4 h-4" />
                  {service.duration} min
                </div>
                <p className="text-xl font-bold text-amber-500 mt-2">${service.price.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Step 2: Staff Selection
function StaffSelection({
  staff,
  selectedStaff,
  onSelect,
}: {
  staff: Staff[]
  selectedStaff: Staff | null
  onSelect: (staff: Staff) => void
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-50 mb-2">Choose Your Professional</h2>
      <p className="text-zinc-400 mb-6">Our talented team is ready for you</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {staff.map((member) => (
          <Card
            key={member.id}
            className={cn(
              "bg-zinc-900 border-2 cursor-pointer transition-all hover:border-zinc-700",
              selectedStaff?.id === member.id ? "border-amber-500 ring-1 ring-amber-500/20" : "border-zinc-800",
            )}
            onClick={() => onSelect(member)}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="relative">
                <Avatar className="w-20 h-20 border-2 border-zinc-700">
                  <AvatarImage src={member.avatar || "/placeholder.svg"} alt={member.name} />
                  <AvatarFallback className="bg-zinc-800 text-zinc-400">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {selectedStaff?.id === member.id && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-zinc-950" />
                  </div>
                )}
              </div>
              <h3 className="text-lg font-semibold text-zinc-50 mt-4">{member.name}</h3>
              <Badge className="mt-2 bg-zinc-800 text-amber-500 border border-amber-500/30">
                <Clock className="w-3 h-3 mr-1" />
                {member.nextSlot}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Step 3: Date & Time Selection
function DateTimeSelection({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: {
  selectedDate: Date | null
  selectedTime: string | null
  onSelectDate: (date: Date) => void
  onSelectTime: (time: string) => void
}) {
  const days = getNext7Days()
  const morningSlots = timeSlots.filter((s) => s.period === "morning")
  const afternoonSlots = timeSlots.filter((s) => s.period === "afternoon")
  const eveningSlots = timeSlots.filter((s) => s.period === "evening")

  const isSameDay = (d1: Date, d2: Date) =>
    d1.getDate() === d2.getDate() && d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear()

  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-50 mb-2">Pick a Date & Time</h2>
      <p className="text-zinc-400 mb-6">Select when you'd like to visit</p>

      {/* Date Strip */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-semibold text-zinc-50">Select Date</h3>
        </div>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-3 pb-4">
            {days.map((date, index) => (
              <button
                key={index}
                onClick={() => onSelectDate(date)}
                className={cn(
                  "flex flex-col items-center justify-center w-16 h-20 rounded-xl border-2 transition-all shrink-0",
                  selectedDate && isSameDay(selectedDate, date)
                    ? "bg-amber-500 border-amber-500 text-zinc-950"
                    : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700",
                )}
              >
                <span className="text-xs font-medium opacity-70">{formatDayName(date)}</span>
                <span className="text-2xl font-bold mt-1">{formatDayNumber(date)}</span>
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <TimeSlotGroup
            icon={<Sun className="w-5 h-5 text-amber-500" />}
            title="Morning"
            slots={morningSlots}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
          <TimeSlotGroup
            icon={<Sunset className="w-5 h-5 text-amber-500" />}
            title="Afternoon"
            slots={afternoonSlots}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
          <TimeSlotGroup
            icon={<Moon className="w-5 h-5 text-amber-500" />}
            title="Evening"
            slots={eveningSlots}
            selectedTime={selectedTime}
            onSelectTime={onSelectTime}
          />
        </motion.div>
      )}
    </div>
  )
}

function TimeSlotGroup({
  icon,
  title,
  slots,
  selectedTime,
  onSelectTime,
}: {
  icon: React.ReactNode
  title: string
  slots: TimeSlot[]
  selectedTime: string | null
  onSelectTime: (time: string) => void
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h4 className="text-sm font-medium text-zinc-400">{title}</h4>
      </div>
      <div className="flex flex-wrap gap-2">
        {slots.map((slot) => (
          <button
            key={slot.time}
            onClick={() => onSelectTime(slot.time)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              selectedTime === slot.time
                ? "bg-amber-500 text-zinc-950"
                : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-700",
            )}
          >
            {slot.time}
          </button>
        ))}
      </div>
    </div>
  )
}

// Step 4: Review
function ReviewStep({ booking }: { booking: BookingState }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-zinc-50 mb-2">Review Your Booking</h2>
      <p className="text-zinc-400 mb-6">Please confirm your appointment details</p>

      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-6 space-y-6">
          {/* Service */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <Scissors className="w-6 h-6 text-amber-500" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-zinc-500">Service</p>
              <p className="text-lg font-semibold text-zinc-50">{booking.service?.name}</p>
            </div>
            <p className="text-lg font-bold text-amber-500">${booking.service?.price.toFixed(2)}</p>
          </div>

          <Separator className="bg-zinc-800" />

          {/* Staff */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <User className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Professional</p>
              <p className="text-lg font-semibold text-zinc-50">{booking.staff?.name}</p>
            </div>
          </div>

          <Separator className="bg-zinc-800" />

          {/* Date & Time */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Date & Time</p>
              <p className="text-lg font-semibold text-zinc-50">
                {booking.date?.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}{" "}
                at {booking.time}
              </p>
            </div>
          </div>

          <Separator className="bg-zinc-800" />

          {/* Duration */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-500" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Duration</p>
              <p className="text-lg font-semibold text-zinc-50">{booking.service?.duration} minutes</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Summary Panel (Desktop)
function SummaryPanel({
  booking,
  currentStep,
}: {
  booking: BookingState
  currentStep: number
}) {
  return (
    <div className="sticky top-24">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-6">
          <h3 className="text-lg font-bold text-zinc-50 mb-4">Booking Summary</h3>

          <div className="space-y-4">
            {/* Service */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-zinc-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-zinc-500">Service</p>
                <p className="text-sm font-medium text-zinc-50">{booking.service?.name || "Not selected"}</p>
              </div>
              {booking.service && <Check className="w-5 h-5 text-amber-500" />}
            </div>

            {/* Staff */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                <User className="w-5 h-5 text-zinc-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-zinc-500">Professional</p>
                <p className="text-sm font-medium text-zinc-50">{booking.staff?.name || "Not selected"}</p>
              </div>
              {booking.staff && <Check className="w-5 h-5 text-amber-500" />}
            </div>

            {/* Date & Time */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-zinc-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-zinc-500">Date & Time</p>
                <p className="text-sm font-medium text-zinc-50">
                  {booking.date && booking.time
                    ? `${booking.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at ${booking.time}`
                    : "Not selected"}
                </p>
              </div>
              {booking.date && booking.time && <Check className="w-5 h-5 text-amber-500" />}
            </div>
          </div>

          <Separator className="my-6 bg-zinc-800" />

          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">Total</span>
            <span className="text-3xl font-bold text-amber-500">${booking.service?.price.toFixed(2) || "0.00"}</span>
          </div>

          {booking.service && (
            <p className="text-xs text-zinc-500 mt-2 text-right">{booking.service.duration} min session</p>
          )}
        </CardContent>
      </Card>

      {/* Promo Badge */}
      <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20">
        <p className="text-sm text-amber-500 font-medium">✨ First visit? Get 10% off!</p>
        <p className="text-xs text-zinc-400 mt-1">Discount applied at checkout</p>
      </div>
    </div>
  )
}
