import React from 'react'

export default function CTA1({handleClick, site, cta}) {
  return (
    <section id="cta" className="cta">
      <h2>{cta?.heading}</h2>
      <p>{cta?.description}</p>
      <form>
        <input type="email" placeholder="johndoe@example.com" required />
        <button
          type="submit"
          style={{
            color: site?.buttonTheme === 'dark' ? '#4a5568' : '#ffffff',
          }}
        >
          {cta?.button}
        </button>
      </form>
    </section>
  )
}

CTA1.css = `
/* CTA */
.cta {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cta h2 {
  font-size: 1.875rem;
  margin-bottom: 1rem;
}

.cta input,
.cta button {
  margin: 8px;
}
`
