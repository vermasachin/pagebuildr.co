import React, {useContext} from 'react'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'

export default function Preview() {
  const [templateData, setTemplateData] = useContext(TemplateDataContext)

  if (!templateData) return null

  const {heroTitle, heroText} = templateData

  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <div className="navbar-left">
            <button className="navbar-toggler" type="button">
              <span className="navbar-toggler-icon"></span>
            </button>
            <a className="navbar-brand" href="#">
              LOGO
            </a>
          </div>
          <section className="navbar-mobile">
            <nav className="nav nav-navbar nav-transform-none ml-auto">
              <a className="nav-link" href="#">
                Theme
              </a>
              <a className="nav-link" href="#">
                Plugins
              </a>
              <a className="nav-link" href="#">
                Mobile
              </a>
              <a className="nav-link" href="#">
                Showcase
              </a>
              <a className="nav-link" href="#">
                Support
              </a>
              <a className="nav-link" href="#">
                Blog
              </a>
            </nav>
          </section>
        </div>
      </nav>
      <h1>{heroTitle}</h1>
      <p>{heroText}</p>
    </>
  )
}
