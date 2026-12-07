// Site-wide constants: identity, navigation and contact channels.

export const site = {
  name: 'Temesgen Belay',
  title: 'Software Engineer',
  tagline:
    'Building useful digital experiences through technology, creativity, and problem-solving.',
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/skills', label: 'Skills' },
  { to: '/education', label: 'Education' },
  { to: '/contact', label: 'Contact' },
]

// Every direct way to reach Temesgen. There is no contact form on this site.
// `icon` is resolved in components/common/ContactRows.jsx.
export const contactLinks = [
  {
    id: 'email',
    icon: 'mail',
    label: 'Email',
    value: 'temesgenbelaygirma@gmail.com',
    href: 'mailto:temesgenbelaygirma@gmail.com',
    external: false,
    note: 'Write to me about a project or an idea.',
  },
  {
    id: 'phone',
    icon: 'phone',
    label: 'Phone',
    value: '+251 936 113 051',
    href: 'tel:+251936113051',
    external: false,
    note: 'Call me directly.',
  },
  {
    id: 'whatsapp',
    icon: 'whatsapp',
    label: 'WhatsApp',
    value: '+251 936 113 051',
    href: 'https://wa.me/251936113051',
    external: true,
    note: 'Send me a message on WhatsApp.',
  },
  {
    id: 'telegram',
    icon: 'telegram',
    label: 'Telegram',
    value: '@yosoat',
    href: 'https://t.me/yosoat',
    external: true,
    note: 'Chat with me on Telegram.',
  },
  {
    id: 'linkedin',
    icon: 'linkedin',
    label: 'LinkedIn',
    value: 'temesgen-belay',
    href: 'https://www.linkedin.com/in/temesgen-belay-046386332',
    external: true,
    note: 'My professional profile and background.',
  },
  {
    id: 'github',
    icon: 'github',
    label: 'GitHub',
    value: 'TemesgenBelay21',
    href: 'https://github.com/TemesgenBelay21',
    external: true,
    note: 'The source code behind my projects.',
  },
]

// Which channels appear where. Telegram and GitHub live on the Contact page only.
export const homeContactIds = ['email', 'phone', 'whatsapp', 'linkedin']
export const footerContactIds = ['email', 'phone','linkedin']
