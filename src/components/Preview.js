import React, {useContext} from 'react'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'
import './normalize.css'
import './preview.css'

export default function Preview() {
  const [templateData, setTemplateData] = useContext(TemplateDataContext)

  if (!templateData) return null

  const {heroTitle, heroText} = templateData

  // const iframe = document.getElementById('render')
  // const iframeDocument = iframe?.contentWindow.document

  // var link = document.createElement('link')
  // link.id = 'cssId'
  // link.rel = 'stylesheet'
  // link.type = 'text/css'
  // link.href = 'template1.css'
  // link.media = 'all'
  // iframeDocument?.head?.appendChild(link)


  // console.log('ereadsdas', iframeDocument?.head)

  return (
    <>
      <main className="container">
        <header id="header">
          <nav id="header-nav">
            <a id="header-logo" className="header__logo" href="/">
              My Site
            </a>
          </nav>
        </header>
        <section id="hero" className="hero row">
          <div className="col-half">
            <h1 className="heading">The best messaging app for your phone</h1>
            <p className="subheading">
              Keep connected with your friends all the time. Send messages
              across platforms.
            </p>
            <div className="email-capture d-flex">
              <form>
                <input
                  type="email"
                  placeholder="johndoe@example.com"
                  required
                />
                <button type="submit">Submit</button>
              </form>
            </div>
          </div>
          <div className="col-half">
            <img src="https://svgur.com/i/QPJ.svg" />
            <img src="/test.jpg" />
          </div>
        </section>
        <section id="features" className="features">
          <div className="feature row">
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
            <button type="submit">Submit</button>
          </form>
        </section>
      </main>
      <footer id="footer" className="footer">
        <p>&copy; 2020 All Rights Reserved</p>
      </footer>
    </>
  )
}
