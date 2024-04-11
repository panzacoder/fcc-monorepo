/** @jsxImportSource react */

import PtsTextInput from 'app/ui/PtsTextInput'
import { Typography } from 'app/ui/typography'
import Link from 'next/link'
import { Input } from '../_components/input'

export default function ContactPage() {
  return (
    <div className="flex flex-col items-center gap-10">
      <Typography variant="h1" className="text-center font-bold text-white">
        Caregiving can be <span className="italic">heavy</span>.
        {'\n\nWe make it lighter.'}
      </Typography>
      <Typography variant="h4" className="text-center font-bold text-white">
        The new Family Care Circle app is coming soon.
      </Typography>
      <form
        method="POST"
        action="https://customerioforms.com/forms/submit_action?site_id=aa324c82886ca70cf61f&form_id=9f2483e31cb64fb&success_url=https://familycarecircle.app/newsletter/thank-you"
      >
        <label htmlFor="email_input">E-mail address</label>
        <PtsTextInput id="email_input" name="email" type="email" />
        <button>Submit</button>
      </form>
    </div>
  )
}
