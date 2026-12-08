import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SITE } from '@/lib/madda-data'

export function SuggestionForm() {
  const [sending, setSending] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (data.get('_gotcha')) {
      toast.success('Suggestion received. Thank you.')
      form.reset()
      return
    }

    setSending(true)

    const name = String(data.get('name') ?? '').trim() || 'Anonymous'
    const suggestion = String(data.get('suggestion') ?? '').trim()

    const subject = encodeURIComponent(`Suggestion from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\n\nSuggestion:\n${suggestion}`)
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`

    toast.success('Suggestion ready — your email app will open to send it.')
    form.reset()
    setSending(false)
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-4" noValidate>
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="_gotcha">Do not fill this field</label>
        <input id="_gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="sug-name">Your Name (Optional)</Label>
        <Input
          id="sug-name"
          name="name"
          placeholder="Leave blank to stay anonymous"
          autoComplete="name"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="sug-text">Your Suggestion</Label>
        <Textarea
          id="sug-text"
          name="suggestion"
          required
          rows={5}
          placeholder="How can we improve our services?"
        />
      </div>

      <p className="text-xs leading-5 text-muted-foreground">
        Please do not submit private medical information through this form.
      </p>

      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        {sending ? 'Sending…' : 'Submit Suggestion'}
      </Button>
    </form>
  )
}