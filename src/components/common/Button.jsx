import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

// One button for internal routes (to), links (href) and actions (onClick).
// variants: primary (orange call to action), solid (burgundy), outline, outline-light
export default function Button({ to, href, variant = 'solid', size = 'md', children, ...rest }) {
  const className = `btn btn--${variant} btn--${size}`

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        {...rest}
      >
        {children}
        {external && <ArrowUpRight size={18} aria-hidden="true" />}
      </a>
    )
  }
  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}
