import React, {useContext} from 'react'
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

  const {heroTitle, heroText} = templateData

  const changeTitle = e => {
    const heroTitle = e.target.value
    setTemplateData({...templateData, heroTitle})
  }
  const changeText = e => {
    const heroText = e.target.value
    setTemplateData({...templateData, heroText})
  }
  // TODO sync this to localstate, so that preview inside the iframe can use it..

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
                <h3 className="block text-gray-500 font-bold mb-1 md:mb-0 py-2">
                  Hero Area
                </h3>
                <div className="mb-4">
                  <label
                    className="block text-gray-600 font-bold mb-1 md:mb-0"
                    htmlFor="inline-full-name"
                  >
                    Title
                  </label>
                  <textarea
                    className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="inline-full-name"
                    type="text"
                    value={heroTitle}
                    placeholder="Username"
                    onChange={changeTitle}
                    rows="1"
                  />
                  <label
                    className="block text-gray-600 font-bold mb-1 md:mb-0"
                    htmlFor="inline-full-name"
                  >
                    Text
                  </label>
                  <textarea
                    className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                    id="inline-full-name"
                    type="text"
                    value={heroText}
                    placeholder="Username"
                    onChange={changeText}
                    rows="3"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
        <div id="render" className="page-wrapper w-2/3 mb-4 bg-gray-300">
          <IFrame title="preview" id="preview">
            {/* <Preview /> */}
          </IFrame>
          {/* <iframe src="/preview" /> */}
        </div>
      </div>
    </>
  )
}
