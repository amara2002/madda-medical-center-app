import { createFileRoute } from '@tanstack/react-router'
import { SectionHeading } from '@/site/SectionHeading'
import { SuggestionForm } from '@/site/SuggestionForm'

export const Route = createFileRoute('/suggestions')({
  component: SuggestionsPage,
})

function SuggestionsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="eyebrow-light">Feedback</p>
          <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Help Us Improve
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/85">
            Your feedback helps MADDA Medical Center serve you better. Let us know
            how we are doing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-16 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <SectionHeading
            eyebrow="Share your thoughts"
            title="Send a Suggestion"
            copy="We read every message and use your feedback to improve our care."
          />
          <div className="mt-6">
            <SuggestionForm />
          </div>
        </div>
      </section>
    </>
  )
}