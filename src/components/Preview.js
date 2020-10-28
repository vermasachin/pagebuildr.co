import React, {useContext, useEffect} from 'react'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'
import template1 from './template1'

export default function Preview({handleClick}) {
  const [templateData] = useContext(TemplateDataContext)

  if (!templateData || !templateData.data) return null

  const {site, hero, features, faqs, cta} = templateData.data

  const css = `button {background: ${site?.primaryColor}};`

  let buttonCss = `button:hover {box-shadow: inset 0 0 0 99999px rgba(0,0,0,0.2);}`

  if (site?.buttonType === 'shadow') {
    buttonCss = `button {box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)} 
                 button:hover {box-shadow: 0 6px 12px rgba(50, 50, 92, 0.2), 0 4px 6px rgba(0, 0, 0, 0.1);}
    ;`
  }
  if (site?.buttonType === 'round') {
    buttonCss = `button {border-radius: 24px}
                 button:hover {box-shadow: inset 0 0 0 99999px rgba(0,0,0,0.2);}`
  }

  console.log('hero', hero)
  // return <p>het</p>

  return (
    <>
      {site?.template === 'template-1' && <style>{template1}</style>}
      {site?.template === 'template-1' && <style>{css}</style>}
      <title>{site?.title}</title>
      {buttonCss && <style>{buttonCss}</style>}
      <main className="container">
        <header id="header" onClick={e => handleClick(e, 'header')}>
          <nav id="header-nav">
            <a id="header-logo" className="header__logo" href="/">
              {site?.name}
            </a>
          </nav>
        </header>
        <section
          id="hero"
          className="hero row"
          onClick={e => handleClick(e, 'hero')}
        >
          <div className="col-half">
            <h1 className="heading">{hero?.heading}</h1>
            <p className="subheading">{hero?.description}</p>
            <div className="email-capture d-flex">
              <form>
                <input
                  type="email"
                  placeholder="johndoe@example.com"
                  required
                />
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
          <div className="col-half">
            {hero?.imageType === 'unDraw' && (
              <img src={`/static/images/undraw/${hero?.image}`} />
            )}
            {hero?.imageType === 'url' && <img src={hero?.image} />}
          </div>
        </section>
        <section
          id="features"
          className="features"
          onClick={e => handleClick(e, 'features')}
        >
          <h2 className="heading text-center">{features?.heading}</h2>
          {features?.data &&
            features.data.map((feature, index) => {
              if (index % 2 === 0) {
                return (
                  <div className="feature row" key={feature.id}>
                    <div className="col-half">
                      <h2 className="heading">{feature?.heading}</h2>
                      <p className="subheading">{feature?.description}</p>
                    </div>
                    <div className="col-half">
                      {feature?.imageType === 'unDraw' && (
                        <img src={`/static/images/undraw/${feature?.image}`} />
                      )}
                      {feature?.imageType === 'url' && (
                        <img src={feature?.image} />
                      )}
                    </div>
                  </div>
                )
              } else {
                return (
                  <div className="feature row" key={feature.id}>
                    <div className="col-half">
                      {feature?.imageType === 'unDraw' && (
                        <img src={`/static/images/undraw/${feature?.image}`} />
                      )}
                      {feature?.imageType === 'url' && (
                        <img src={feature?.image} />
                      )}
                    </div>
                    <div className="col-half">
                      <h2 className="heading">{feature?.heading}</h2>
                      <p className="subheading">{feature?.description}</p>
                    </div>
                  </div>
                )
              }
            })}
        </section>
        <section
          id="faqs"
          className="faqs"
          onClick={e => handleClick(e, 'faqs')}
        >
          <div>
            <h2>{faqs?.heading}</h2>
            {faqs?.data &&
              faqs.data.map(faq => {
                return (
                  <div className="faq" key={faq.id}>
                    <p className="question">{faq.question}</p>
                    <p className="answer">{faq.answer}</p>
                  </div>
                )
              })}
          </div>
        </section>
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
      </main>
      <footer id="footer" className="footer">
        <p>&copy; 2020 All Rights Reserved</p>
      </footer>
      {site?.free && (
        <a
          className="built-on-pagebuildr"
          href="https://pagebuildr.co/?ref=footer_credit"
          target="_blank"
        >
          Built on PageBuildr
        </a>
      )}
    </>
  )
}
