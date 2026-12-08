import { createFileRoute } from '@tanstack/react-router'
import { SectionHeading } from '@/site/SectionHeading'
import { STAFF_DIRECTORY } from '@/lib/madda-data'
import { User, GraduationCap, Stethoscope } from 'lucide-react'

export const Route = createFileRoute('/staff')({
  component: StaffPage,
})

function StaffPage() {
  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="eyebrow-light">Our Team</p>
          <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Meet Our Doctors & Nurses
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            Our qualified healthcare professionals are dedicated to providing
            compassionate, high-quality care to every patient.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {STAFF_DIRECTORY.map((member) => (
            <div
              key={member.id}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full bg-muted relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    const fallback = e.currentTarget.nextElementSibling as HTMLElement
                    if (fallback) fallback.classList.remove('hidden')
                  }}
                />
                <div className="hidden absolute inset-0 flex items-center justify-center bg-muted">
                  <User className="h-16 w-16 text-muted-foreground" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-primary">{member.role}</p>

                <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                  <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{member.specialty}</span>
                </div>

                <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    {member.qualifications.map((q) => (
                      <p key={q} className="leading-5">{q}</p>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-muted-foreground border-t border-border pt-4">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}