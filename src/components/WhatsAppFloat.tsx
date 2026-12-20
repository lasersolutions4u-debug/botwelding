import { site, whatsappLink } from '../data/site'

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappLink} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${site.whatsappDisplay}`}>
      WhatsApp
    </a>
  )
}
