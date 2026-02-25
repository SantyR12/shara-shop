// ─────────────────────────────────────────────
//  components/product/ProductAccordion.tsx
// ─────────────────────────────────────────────
'use client'

import { useState } from 'react'

interface AccordionItem { title: string; content: string }

export default function ProductAccordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div key={i} className="accordion-item">
          <button className="accordion-header" onClick={() => setOpen(open === i ? null : i)}>
            <span>{item.title}</span>
            <span className="acc-icon" style={{ transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform .3s', display:'inline-block' }}>+</span>
          </button>
          <div className={`accordion-body ${open === i ? 'open' : ''}`}>
            <div className="accordion-body-inner">
              {item.content.split('\n').map((line, j) => (
                <p key={j} className={line.startsWith('•') ? 'acc-bullet' : ''}>
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
