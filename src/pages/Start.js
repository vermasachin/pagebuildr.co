import React, {useContext, useEffect, useRef, useState} from 'react'
import undraw from '../data/undraw'
import {renderToString} from 'react-dom/server'
import './start.css'
import {
  TemplateDataProvider,
  TemplateDataContext,
} from '../shared/context/TemplateDataContext'
import Preview from '../components/Preview'
import {IFrame} from '../components/IFrame'
import ThreedotsHorizontal from '../components/shared/icons/ThreedotsHorizontal'
import TrashIcon from '../components/shared/icons/TrashIcon'
import {data} from 'autoprefixer'
import DeleteModal from '../components/shared/DeleteModal'
import AddIcon from '../components/shared/icons/AddIcon'
import {common} from '../shared/api'
import useDebounce from '../shared/hooks/useDebounce'

export default function Start() {
  const [templateData, setTemplateData, getLatestData] = useContext(
    TemplateDataContext,
  )
  const [activeDeleteModal, setActiveDeleteModal] = useState({})
  const [isSaving, setIsSaving] = useState(false)

  const {data} = templateData
  const {site, hero, features, faqs} = data

  useEffect(() => {
    initPage()
  }, [])

  const initPage = () => {
    checkImages()
    setTimeout(() => syncTemplateWithBackend(), 3000)
  }

  const syncTemplateWithBackend = async (templateData = getLatestData()) => {
    const {syncWebsite} = common
    console.log('sending', templateData)
    const {data} = await syncWebsite(templateData)
    console.log('hereeee', data)

    if (!data) {
      return
    }
    setTemplateData(data)
    // checkImages()
  }

  const appHtml = renderToString(
    <TemplateDataProvider>
      <html>
        <Preview />
      </html>
    </TemplateDataProvider>,
  )

  const checkImages = () => {
    if (!hero?.image) {
      updateHeroImage()
    }

    features?.data?.forEach(feature => {
      if (!feature?.image) {
        updateFeatureImage(feature.id)
      }
    })
  }
  // console.log('appp1', appHtml)

  // Smooth scroll on the left editing panel to the respective input fields section, when a component in clicked
  const scrollToRef = ref =>
    window.scrollTo({
      top: ref.current.offsetTop,
      behavior: 'smooth',
    })

  const handleHero = e => {
    let imageType = 'unDraw'
    if (e.target.name === 'image') {
      imageType = 'url'
    }
    setTemplateData({
      ...templateData,
      data: {
        ...templateData?.data,
        hero: {
          ...templateData?.data?.hero,
          [e.target.name]: e.target.value,
          imageType,
        },
      },
    })
  }

  const handleFeatureTitle = e => {
    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        features: {
          ...templateData.data.features,
          [e.target.name]: e.target.value,
        },
      },
    })
  }

  const handleFaqTitle = e => {
    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        faqs: {
          ...templateData.data.faqs,
          [e.target.name]: e.target.value,
        },
      },
    })
  }

  const handleFeature = (e, id) => {
    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        features: {
          ...templateData?.data?.features,
          data: templateData?.data?.features?.data?.map(data => {
            if (data.id === id) {
              return {...data, [e.target.name]: e.target.value}
            } else {
              return data
            }
          }),
        },
      },
    })
  }

  const handleFaq = (e, id) => {
    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        faqs: {
          ...templateData?.data?.faqs,
          data: templateData?.data?.faqs?.data?.map(data => {
            if (data.id === id) {
              return {...data, [e.target.name]: e.target.value}
            } else {
              return data
            }
          }),
        },
      },
    })
  }

  const handlebuttonThemeToggle = e => {
    const theme = e.target.checked ? 'light' : 'dark'

    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        site: {...templateData?.data?.site, buttonTheme: theme},
      },
    })
  }

  const handleSiteSettings = e => {
    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        site: {...templateData.data.site, [e.target.name]: e.target.value},
      },
    })
  }

  const handleSectionClick = (e, sectionName) => {
    // Disabling any links or onclick handlers on the page
    e.preventDefault()

    if (sectionName === 'header') {
      scrollToRef(siteSettingRef)
    } else if (sectionName === 'hero') {
      scrollToRef(heroRef)
    } else if (sectionName === 'features') {
      scrollToRef(featuresRef)
    } else if (sectionName === 'faqs') {
      scrollToRef(faqsRef)
    }
  }

  const updateHeroImage = () => {
    const random = Math.floor(Math.random() * Math.floor(undraw.length - 1))
    const templateData = getLatestData()

    const newData = {
      ...templateData,
      data: {
        ...templateData?.data,
        hero: {
          ...templateData?.data?.hero,
          image: undraw[random],
          imageType: 'unDraw',
        },
      },
    }
    return setTemplateData(newData)
  }

  const updateFeatureImage = id => {
    const random = Math.floor(Math.random() * Math.floor(undraw.length - 1))
    const templateData = getLatestData()

    const newData = {
      ...templateData,
      data: {
        ...templateData?.data,
        features: {
          ...templateData?.data?.features,
          data: templateData?.data?.features?.data?.map(data => {
            if (data.id === id) {
              return {...data, image: undraw[random], imageType: 'unDraw'}
            } else {
              return data
            }
          }),
        },
      },
    }
    return setTemplateData(newData)
  }

  const chooseButtonStyle = (e, name) => {
    e.preventDefault()

    setTemplateData({
      ...templateData,
      data: {
        ...templateData.data,
        site: {...templateData.data.site, buttonType: name},
      },
    })
  }

  const deleteSection = deleteData => {
    if (deleteData?.section === 'features') {
      setTemplateData({
        ...templateData,
        data: {
          ...templateData?.data,
          features: {
            ...templateData?.data?.features,
            data: templateData?.data?.features?.data?.filter(
              data => data?.id !== deleteData?.id,
            ),
          },
        },
      })
    } else if (deleteData?.section === 'faqs') {
      setTemplateData({
        ...templateData,
        data: {
          ...templateData?.data,
          faqs: {
            ...templateData?.data?.faqs,
            data: templateData?.data?.faqs?.data?.filter(
              data => data?.id !== deleteData?.id,
            ),
          },
        },
      })
    }
    setActiveDeleteModal({})
  }

  const addSection = (e, name) => {
    e.preventDefault()
    if (name === 'features') {
      setTemplateData({
        ...templateData,
        features: {
          ...templateData?.features,
          data: [
            ...templateData?.features?.data,
            {
              id: templateData?.features?.data?.length + 1,
              heading: 'Heading',
              description: 'Description',
              image: '',
              imageType: '',
            },
          ],
        },
      })
      updateFeatureImage(templateData?.features?.data?.length + 1)
    } else if (name === 'faqs') {
      setTemplateData({
        ...templateData,
        faqs: {
          ...templateData?.faqs,
          data: [
            ...templateData?.faqs?.data,
            {
              id: templateData?.faqs?.data?.length + 1,
              question: 'Question',
              answer: 'Answer',
            },
          ],
        },
      })
    }
  }

  // TODO sync this to localstate, so that preview inside the iframe can use it..

  // Refs of different sections on the page.
  const siteSettingRef = useRef(null)
  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const faqsRef = useRef(null)

  return (
    <>
      <div className="flex flex-wrap">
        {/* {isSaving && <p>Saving......</p>} */}
        <div className="w-1/4 max-w-lg flex flex-col items-center">
          <div className="border border-gray-300 mx-3 my-4">
            <div className="w-full rounded overflow-hidden p-6">
              <div className="flex flex-col items-center">
                <h1 className="text-2xl tracking-wide font-bold text-center">
                  Create your site
                </h1>
                <p className="text-center text-sm">
                  Enter the details of your site below.
                </p>
                <form className="w-full rounded">
                  <div className="border-b border-gray-400 pt-6 pb-8 mb-4">
                    <h3
                      className="block text-gray-500  font-bold text-xl mb-2 py-2"
                      ref={siteSettingRef}
                    >
                      Site Settings
                    </h3>
                    <div className="mb-4">
                      <label
                        className="block text-gray-500  font-semibold mb-1 mt-2"
                        htmlFor="inline-full-name"
                      >
                        Site Name
                      </label>
                      <input
                        className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                        id="site-name"
                        type="text"
                        value={site?.name}
                        placeholder="Site Name"
                        name="name"
                        onChange={handleSiteSettings}
                      />
                      <label
                        className="block text-gray-500  font-semibold mb-1 mt-2"
                        htmlFor="inline-full-name"
                      >
                        Site Title
                      </label>
                      <textarea
                        className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                        id="inline-full-name"
                        type="text"
                        value={site?.title}
                        placeholder="Site Title"
                        name="title"
                        onChange={handleSiteSettings}
                        rows="1"
                      />
                      <label
                        className="block text-gray-500  font-semibold mb-1 mt-2"
                        htmlFor="inline-full-name"
                      >
                        Site Description
                      </label>
                      <textarea
                        className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                        id="inline-full-name"
                        type="text"
                        value={site?.description}
                        placeholder="Site Description"
                        name="description"
                        onChange={handleSiteSettings}
                        rows="3"
                      />
                      <div className="flex flex-wrap items-start justify-between">
                        <div>
                          <label
                            className="block text-gray-500  font-semibold mb-1 mt-2"
                            htmlFor="inline-full-name"
                          >
                            Main Color
                          </label>
                          <input
                            className="w-32 h-10 appearance-none rounded px-2 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                            id="main-color"
                            type="color"
                            value={site?.primaryColor}
                            placeholder="Main Color"
                            name="primaryColor"
                            onChange={handleSiteSettings}
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="buttonLightToggle"
                            className="block text-gray-500  font-semibold mb-1 mt-2"
                          >
                            Button Text Color
                          </label>
                          <div className="w-12 relative inline-block my-2 align-middle select-none transition duration-200 ease-in">
                            <input
                              type="checkbox"
                              name="toggle"
                              id="toggle"
                              className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"
                              checked={site?.buttonTheme === 'light'}
                              onChange={handlebuttonThemeToggle}
                            />
                            <label
                              htmlFor="toggle"
                              className="toggle-label w-12 block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"
                            ></label>
                          </div>
                          <label className="inline-block text-gray-500  font-semibold mx-2 my-1">
                            {site?.buttonTheme === 'light' ? 'Light' : 'Dark'}
                          </label>
                        </div>
                      </div>
                      <label
                        className="block text-gray-500  font-semibold mb-1 mt-2"
                        htmlFor="inline-full-name"
                      >
                        Button Style
                      </label>
                      <div className="flex flex-wrap justify-between bg-white py-4 px-1 rounded ">
                        <div
                          className={`${
                            site?.buttonType === 'simple'
                              ? 'border-green-500 border-4 py-1 px-1'
                              : 'border-gray-500 border-1 py-2 px-2'
                          } rounded cursor-pointer my-4`}
                          onClick={e => chooseButtonStyle(e, 'simple')}
                        >
                          <button
                            style={{background: site?.primaryColor}}
                            className={`${
                              site?.buttonTheme === 'dark'
                                ? 'text-gray-700'
                                : 'text-white'
                            } bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none`}
                          >
                            Simple
                          </button>
                        </div>
                        <div
                          className={`${
                            site?.buttonType === 'shadow'
                              ? 'border-green-500 border-4 py-1 px-1'
                              : 'border-gray-500 border-1 py-2 px-2'
                          } rounded cursor-pointer my-4`}
                          onClick={e => chooseButtonStyle(e, 'shadow')}
                        >
                          <button
                            style={{background: site?.primaryColor}}
                            className={`${
                              site?.buttonTheme === 'dark'
                                ? 'text-gray-700'
                                : 'text-white'
                            } bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-lg focus:outline-none`}
                          >
                            Shadow
                          </button>
                        </div>
                        <div
                          className={`${
                            site?.buttonType === 'round'
                              ? 'border-green-500 border-4 py-1 px-1'
                              : 'border-gray-500 border-1 py-2 px-2'
                          } rounded cursor-pointer my-4`}
                          onClick={e => chooseButtonStyle(e, 'round')}
                        >
                          <button
                            style={{background: site?.primaryColor}}
                            className={`${
                              site?.buttonTheme === 'dark'
                                ? 'text-gray-700'
                                : 'text-white'
                            } bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none`}
                          >
                            Round
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <h3
                    className="block text-gray-500  font-bold text-xl mb-2 py-2"
                    ref={heroRef}
                  >
                    Hero Area
                  </h3>
                  <div className="mb-4">
                    <label
                      className="block text-gray-500  font-semibold mb-1 mt-2"
                      htmlFor="inline-full-name"
                    >
                      Hero Heading
                    </label>
                    <textarea
                      className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                      id="inline-full-name"
                      type="text"
                      value={hero?.heading}
                      placeholder="Hero Heading"
                      name="heading"
                      onChange={handleHero}
                      rows="1"
                    />
                    <label
                      className="block text-gray-500  font-semibold mb-1 mt-2"
                      htmlFor="inline-full-name"
                    >
                      Hero Description
                    </label>
                    <textarea
                      className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                      id="inline-full-name"
                      type="text"
                      value={hero?.description}
                      placeholder="Hero Description"
                      name="description"
                      onChange={handleHero}
                      rows="4"
                    />
                    <div className="flex flex-wrap items-start justify-between">
                      <label
                        className="block text-gray-500  font-semibold mb-1 mt-2"
                        htmlFor="inline-full-name"
                      >
                        Button Text
                      </label>
                      <input
                        className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                        id="inline-full-name"
                        type="text"
                        value={hero?.button}
                        placeholder="Hero Button Text"
                        name="button"
                        onChange={handleHero}
                      />
                    </div>
                    <label
                      className="block text-gray-500  font-semibold mb-1 mt-2"
                      htmlFor="inline-full-name"
                    >
                      Hero Image URL
                    </label>
                    <input
                      className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                      id="inline-full-name"
                      type="text"
                      value={hero?.imageType === 'url' ? hero?.image : ''}
                      placeholder="Hero Image URL"
                      name="image"
                      onChange={handleHero}
                    />
                    <p className="text-gray-600 text-xs italic">
                      Get{' '}
                      <a
                        href="https://undraw.co/illustrations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600"
                      >
                        free illustrations
                      </a>{' '}
                      or{' '}
                      <a
                        href="https://unsplash.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600"
                      >
                        free images
                      </a>
                      .
                    </p>
                    <p
                      className="cursor-pointer text-right text-xs font-bold text-purple-400 pb-2 mb-2"
                      onClick={updateHeroImage}
                    >
                      Randomize illustration
                    </p>
                  </div>
                  <h3
                    className="block text-gray-500  font-bold text-xl mb-2 py-2"
                    ref={featuresRef}
                  >
                    Features
                  </h3>
                  <div className="mb-4">
                    <label
                      className="block text-gray-500  font-semibold mb-1 mt-2"
                      htmlFor="inline-full-name"
                    >
                      Features Title
                    </label>
                    <textarea
                      className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                      id="inline-full-name"
                      type="text"
                      value={features?.heading}
                      placeholder="Features Heading"
                      name="heading"
                      onChange={handleFeatureTitle}
                      rows="1"
                    />
                    {features?.data?.map(feature => (
                      <div key={feature.id}>
                        <div className="flex justify-between mb-2 py-2">
                          <h3 className="inline-block text-gray-500  font-bold text-md">
                            Feature {feature?.id}
                          </h3>
                          <div className="relative">
                            <button
                              onClick={e => {
                                e.preventDefault()
                                if (activeDeleteModal !== feature?.id) {
                                  setActiveDeleteModal({
                                    id: feature?.id,
                                    section: 'features',
                                    name: `Feature ${feature?.id}`,
                                  })
                                } else {
                                  setActiveDeleteModal({})
                                }
                              }}
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        </div>
                        <label
                          className="block text-gray-500  font-semibold mb-1 mt-2"
                          htmlFor="inline-full-name"
                        >
                          Feature {feature?.id} Heading
                        </label>
                        <textarea
                          className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                          id="inline-full-name"
                          type="text"
                          value={feature?.heading}
                          placeholder={`${feature?.id} Heading`}
                          name="heading"
                          onChange={e => handleFeature(e, feature?.id)}
                          rows="1"
                        />
                        <label
                          className="block text-gray-500  font-semibold mb-1 mt-2"
                          htmlFor="inline-full-name"
                        >
                          Feature {feature?.id} Description
                        </label>
                        <textarea
                          className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                          id="inline-full-name"
                          type="text"
                          value={feature?.description}
                          onChange={e => handleFeature(e, feature?.id)}
                          placeholder={`${feature?.id} Description`}
                          name="description"
                          rows="5"
                        />
                        <p className="text-gray-600 text-xs italic">
                          Get{' '}
                          <a
                            href="https://undraw.co/illustrations"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600"
                          >
                            free illustrations
                          </a>{' '}
                          or{' '}
                          <a
                            href="https://unsplash.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600"
                          >
                            free images
                          </a>
                          .
                        </p>
                        <p
                          className="cursor-pointer text-right text-xs font-bold text-purple-400 pb-2 mb-2"
                          onClick={() => updateFeatureImage(feature.id)}
                        >
                          Randomize illustration
                        </p>
                      </div>
                    ))}
                    <div className="flex justify-center">
                      <button onClick={e => addSection(e, 'features')}>
                        <AddIcon />
                      </button>
                    </div>
                  </div>
                  <h3
                    className="block text-gray-500  font-bold text-xl mb-2 py-2"
                    ref={faqsRef}
                  >
                    FAQs
                  </h3>
                  <div className="mb-4">
                    <label
                      className="block text-gray-500  font-semibold mb-1 mt-2"
                      htmlFor="inline-full-name"
                    >
                      FAQs Title
                    </label>
                    <textarea
                      className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                      id="inline-full-name"
                      type="text"
                      value={faqs?.heading}
                      placeholder="FAQ Heading"
                      name="heading"
                      onChange={handleFaqTitle}
                      rows="1"
                    />
                    {faqs?.data?.map(faq => (
                      <div key={faq.id}>
                        <div className="flex justify-between mb-2 py-2">
                          <h3 className="inline-block text-gray-500  font-bold text-md">
                            FAQ {faq?.id}
                          </h3>
                          <div className="relative">
                            <button
                              onClick={e => {
                                e.preventDefault()
                                if (activeDeleteModal !== faq?.id) {
                                  setActiveDeleteModal({
                                    id: faq?.id,
                                    section: 'faqs',
                                    name: `FAQ ${faq?.id}`,
                                  })
                                } else {
                                  setActiveDeleteModal({})
                                }
                              }}
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        </div>
                        <label
                          className="block text-gray-500  font-semibold mb-1 mt-2"
                          htmlFor="inline-full-name"
                        >
                          FAQ {faq?.id} Question
                        </label>
                        <textarea
                          className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                          id="inline-full-name"
                          type="text"
                          value={faq?.question}
                          placeholder={`${faq?.id} Question`}
                          name="question"
                          onChange={e => handleFaq(e, faq?.id)}
                          rows="1"
                        />
                        <label
                          className="block text-gray-500  font-semibold mb-1 mt-2"
                          htmlFor="inline-full-name"
                        >
                          FAQ {faq?.id} Answer
                        </label>
                        <textarea
                          className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                          id="inline-full-name"
                          type="text"
                          value={faq?.answer}
                          onChange={e => handleFaq(e, faq?.id)}
                          placeholder={`${faq?.id} Answer`}
                          name="answer"
                          rows="3"
                        />
                      </div>
                    ))}
                    <div className="flex justify-center">
                      <button onClick={e => addSection(e, 'faqs')}>
                        <AddIcon />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div
          id="render"
          className="sticky top-0 page-wrapper w-3/4 bg-gray-300"
        >
          <IFrame
            title="preview"
            id="preview"
            handleClick={handleSectionClick}
          />
        </div>
      </div>
      <DeleteModal
        show={activeDeleteModal?.id}
        data={activeDeleteModal}
        deleteSection={() => deleteSection(activeDeleteModal)}
        onClose={() => setActiveDeleteModal({})}
      />
    </>
  )
}
