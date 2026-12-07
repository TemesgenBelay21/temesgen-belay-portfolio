import { useEffect } from 'react'

const SUFFIX = 'Temesgen Belay'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SUFFIX}` : `${SUFFIX} | Software Engineer`
  }, [title])
}
