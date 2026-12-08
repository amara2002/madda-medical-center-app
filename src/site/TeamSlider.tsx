import { useState, useEffect } from 'react'
import { MEDICAL_TEAM } from '@/lib/madda-data'
import { cn } from '@/lib/utils'
import { User } from 'lucide-react'

export function TeamSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % MEDICAL_TEAM.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full max-w-sm mx-auto overflow-hidden rounded-2xl bg-card border border-border shadow-sm">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {MEDICAL_TEAM.map((member) => (
          <div
            key={member.name}
            className="w-full shrink-0 flex flex-col items-center p-6 text-center"
          >
            <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-primary/20 bg-muted mb-4 relative">
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement
                  if (fallback) fallback.style.display = 'flex'
                }}
              />
              <div
                className="absolute inset-0 hidden items-center justify-center"
                aria-hidden="true"
              >
                <User className="h-12 w-12 text-muted-foreground" />
              </div>
            </div>
            <h3 className="font-serif text-xl font-bold text-foreground">
              {member.name}
            </h3>
            <p className="text-sm font-semibold text-primary mt-1">{member.role}</p>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {MEDICAL_TEAM.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={cn(
              'h-2 rounded-full transition-all',
              i === currentIndex ? 'bg-primary w-4' : 'bg-primary/20 w-2'
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}