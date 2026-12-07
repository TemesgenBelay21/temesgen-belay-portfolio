import {
  ArrowUpRight, Code, Database, GraduationCap, LayoutDashboard, Mail,
  MessageCircle, Phone, Send, Server, Wrench,
} from 'lucide-react'

// Brand marks are drawn inline because the icon library does not ship them.
const GithubMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z" />
  </svg>
)

const LinkedinMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M3.5 9h4v11.5h-4zM5.5 3.2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6zM10 9h3.8v1.6c.6-1.1 2-1.9 3.8-1.9 3.6 0 4.4 2.4 4.4 5.4v6.4h-4v-5.6c0-1.4 0-3-1.9-3s-2.2 1.5-2.2 2.9v5.7h-4z" />
  </svg>
)

const map = {
  mail: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
  telegram: Send,
  github: GithubMark,
  linkedin: LinkedinMark,
  code: Code,
  layout: LayoutDashboard,
  server: Server,
  database: Database,
  wrench: Wrench,
  school: GraduationCap,
  arrow: ArrowUpRight,
}

export default function Icon({ name, size = 22, ...rest }) {
  const Cmp = map[name] || Code
  return <Cmp width={size} height={size} aria-hidden="true" {...rest} />
}
