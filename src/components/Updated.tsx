import { site } from '../data/site'

export function Updated({ date = site.updated }: { date?: string }) {
  return <p className="updated">Last updated: {date}</p>
}
