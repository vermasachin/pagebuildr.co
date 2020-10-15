import React, {useContext, useRef} from 'react'
import ReactDOMServer from 'react-dom/server'
import './start.css'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'
// import Preview from '../components/Preview'
import {IFrame} from '../components/IFrame'

const appHtml = ReactDOMServer.renderToStaticMarkup(
  <html>
    <head>
      <title>Test</title>
    </head>
    {/* <Preview /> */}
  </html>,
)

export default function Start() {
  const [templateData, setTemplateData] = useContext(TemplateDataContext)

  const {site, hero} = templateData

  const scrollToRef = ref => window.scrollTo(0, ref.current.offsetTop)

  const handleHero = e => {
    setTemplateData({
      ...templateData,
      hero: {...templateData.hero, [e.target.name]: e.target.value},
    })
  }

  const handleSiteSettings = e => {
    setTemplateData({
      ...templateData,
      site: {...templateData.site, [e.target.name]: e.target.value},
    })
  }

  const handleSectionClick = (e, sectionName) => {
    e.preventDefault()
    if (sectionName === 'header') {
      scrollToRef(siteSettingRef)
    } else if (sectionName === 'hero') {
      scrollToRef(heroRef)
    }
  }
  // TODO sync this to localstate, so that preview inside the iframe can use it..
  const siteSettingRef = useRef(null)
  const heroRef = useRef(null)

  return (
    <>
      <div className="flex flex-wrap">
        <div className="w-1/3 mb-4 p-6 flex flex-col items-center">
          <div className="w-full rounded overflow-hidden shadow-lg px-6 py-4">
            <div className="flex flex-col items-center">
              <h1 className="text-3xl text-center">Generate your Page</h1>
              <p className="text-center">
                Enter the details of your page below.
              </p>
              <form className="w-full rounded pt-6 pb-8 mb-4">
                <h3
                  className="block text-gray-600 font-bold text-xl mb-2 py-2"
                  ref={siteSettingRef}
                >
                  Site Settings
                </h3>
                <div className="mb-4">
                  <label
                    className="block text-gray-500 font-semibold mb-1 mt-2"
                    htmlFor="inline-full-name"
                  >
                    Main Color
                  </label>
                  <input
                    className="w-24 h-10 appearance-none border-2 border-gray-300 rounded py-1 px-2 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="main-color"
                    type="color"
                    value={site?.primaryColor}
                    placeholder="Main Color"
                    name="primaryColor"
                    onChange={handleSiteSettings}
                  />
                </div>
                <h3
                  className="block text-gray-600 font-bold text-xl mb-2 py-2"
                  ref={heroRef}
                >
                  Hero Area
                </h3>
                <div className="mb-4">
                  <label
                    className="block text-gray-500 font-semibold mb-1 mt-2"
                    htmlFor="inline-full-name"
                  >
                    Hero Title
                  </label>
                  <textarea
                    className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="inline-full-name"
                    type="text"
                    value={hero?.heading}
                    placeholder="Hero Title"
                    name="heading"
                    onChange={handleHero}
                    rows="1"
                  />
                  <label
                    className="block text-gray-500 font-semibold mb-1 mt-2"
                    htmlFor="inline-full-name"
                  >
                    Hero Description
                  </label>
                  <textarea
                    className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="inline-full-name"
                    type="text"
                    value={hero?.description}
                    placeholder="Hero Description"
                    name="description"
                    onChange={handleHero}
                    rows="3"
                  />
                  <label
                    className="block text-gray-500 font-semibold mb-1 mt-2"
                    htmlFor="inline-full-name"
                  >
                    Button Text
                  </label>
                  <input
                    className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="inline-full-name"
                    type="text"
                    value={hero?.button}
                    placeholder="Hero Description"
                    name="button"
                    onChange={handleHero}
                  />
                  <label
                    className="block text-gray-500 font-semibold mb-1 mt-2"
                    htmlFor="inline-full-name"
                  >
                    Image URL
                  </label>
                  <input
                    className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="inline-full-name"
                    type="text"
                    value={hero?.image}
                    placeholder="Hero Description"
                    name="image"
                    onChange={handleHero}
                  />
                </div>
              </form>
            </div>
            <div className="h-64">test</div>
            <div className="h-64">test</div>
            <div className="h-64">test</div>
            <div className="h-64">test</div>
          </div>
        </div>
        <div id="render" className="sticky top-0 page-wrapper w-2/3 mb-4 bg-gray-300">
        <div id="render" className="sticky top-0 page-wrapper w-2/3 mb-4 bg-gray-300">
          <IFrame title="preview" id="preview" handleClick={handleSectionClick}>
            {/* <Preview /> */}
          </IFrame>
          {/* <iframe src="/preview" /> */}
        </div>
      </div>
    </>
  )
}
