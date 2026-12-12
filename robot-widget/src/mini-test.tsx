import React, { useState, useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'

function Mini() {
  const [n, setN] = useState(0)
  const ref = useRef(0)
  useEffect(() => { ref.current = n }, [n])
  return <div id="mini-ok" onClick={() => setN(n + 1)}>mini:{n}</div>
}

const footer = document.querySelector('footer#contact')
if (footer) {
  const host = document.createElement('div')
  footer.appendChild(host)
  createRoot(host).render(<Mini />)
}
