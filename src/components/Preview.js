import React, {useContext, useEffect} from 'react'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'
import template1 from './template1'

export default function Preview({handleClick}) {
  const [templateData] = useContext(TemplateDataContext)

  if (!templateData) return null

  const {site, hero, features, cta} = templateData

  const css = `button {background: ${site?.primaryColor}};`

  let buttonCss = `button:hover {box-shadow: inset 0 0 0 99999px rgba(,0,0,0,0.2);}`

  if (site?.buttonType === 'shadow') {
    buttonCss = `button {box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)} 
                 button:hover {box-shadow: 0 6px 12px rgba(50, 50, 92, 0.2), 0 4px 6px rgba(0, 0, 0, 0.1);}
    ;`
  }
  if (site?.buttonType === 'round') {
    buttonCss = `button {border-radius: 24px}
                 button:hover {box-shadow: inset 0 0 0 99999px rgba(0,0,0,0.2);}`
  }

  return (
    <>
      {site?.template === 'template-1' && <style>{template1}</style>}
      {site?.template === 'template-1' && <style>{css}</style>}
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
          <div className="feature row">
            <div className="col p-0">
              <h2 className="heading text-center">{features?.heading}</h2>
            </div>
            <div className="col-half">
              <h2 className="heading">Higher deliverability</h2>
              <p className="subheading">
                With our services, rates of delivery are higest in the industry.
                99.95% messages get delivered within 300 milliseconds.
              </p>
            </div>
            <div className="col-half">
              <img src="https://svgur.com/i/QQ3.svg" />
            </div>
          </div>
          <div className="feature row">
            <div className="col-half">
              <img src="https://svgur.com/i/QR1.svg" />
            </div>
            <div className="col-half">
              <h2 className="heading">Status receipts</h2>
              <p className="subheading">
                With sent receipts and read receipts, we make sure that you are
                up to date with the status of the individual messages.
              </p>
            </div>
          </div>
          <div className="feature row">
            <div className="col-half">
              <h2 className="heading">Group chats</h2>
              <p className="subheading">
                With sent receipts and read receipts, we make sure that you are
                up to date with the status of the individual messages.
              </p>
            </div>
            <div className="col-half">
              <img src="https://svgur.com/i/QPL.svg" />
            </div>
          </div>
        </section>
        <section id="faqs" className="faqs">
          <div>
            <h2>FAQs</h2>
            <div className="faq">
              <p className="question">Do you use encryption?</p>
              <p className="answer">Yes we use end to end encryption.</p>
            </div>
            <div className="faq">
              <p className="question">Is your app available on iOS?</p>
              <p className="answer">
                Yes our app is available for both iOS and Android.
              </p>
            </div>
            <div className="faq">
              <p className="question">What happens if my account is hacked?</p>
              <p className="answer">
                We make it mandatory for the users to use 2FA, so it's not
                possible to hack into anyone's account.
              </p>
            </div>
            <div className="faq">
              <p className="question">Do you use encryption?</p>
              <p className="answer">Yes we use end to end encryption.</p>
            </div>
          </div>
        </section>
        <section id="cta" className="cta">
          <h2>Our app in on it's way!</h2>
          <p>
            Stay tuned to get more updates. Enter your email to get the app
            first.
          </p>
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
    </>
  )
}
