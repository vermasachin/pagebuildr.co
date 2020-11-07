import React from 'react'

export default function Hero2({handleClick, site, hero, action}) {
  return (
    <section
      id="hero"
      className="hero row"
      onClick={e => handleClick(e, 'hero')}
    >
      <div className="col text-center">
        <h1 className="heading">{hero?.heading}</h1>
        <p className="subheading">{hero?.description}</p>
        <div className="email-capture">
          <form method="post" action={action}>
            <input type="email" placeholder="johndoe@example.com" required />
            <button
              type="submit"
              style={{
                color: site?.buttonTheme === 'dark' ? '#4a5568' : '#ffffff',
              }}
            >
              {hero?.button}
            </button>
          </form>
        </div>
      </div>
      <div className="col text-center d-flex justify-content-center">
        {hero?.imageType === 'unDraw' && (
          <img
            src={`/static/images/undraw/${hero?.image}`}
            style={{maxWidth: 400, maxHeight: 400}}
          />
        )}
        {hero?.imageType === 'url' && (
          <img src={hero?.image} style={{maxWidth: 400, maxHeight: 400}} />
        )}
      </div>
    </section>
  )
}

Hero2.css = `
/*Hero */
.hero {
  align-items: center;
}

.hero .heading {
  font-weight: 600;
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero .subheading {
  font-size: 1.25rem;
  margin-bottom: 2rem;
}

.hero input,
.hero button {
  margin: 8px;
}

@media (min-width: 768px) {
  .hero {
    min-height: 75vh;
  }
}
`
