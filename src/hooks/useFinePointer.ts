import { useEffect, useState } from 'react'

const query = '(hover: hover) and (pointer: fine)'

/**
 * 마우스 등 fine pointer + 실제 hover 가능 환경에서만 true.
 * 터치 위주 기기에서는 false (SSR 첫 페인트 후 클라이언트에서 동기화).
 */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const sync = () => setFine(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return fine
}
