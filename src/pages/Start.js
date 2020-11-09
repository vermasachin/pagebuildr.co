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
import ItemsOrder from '../components/shared/icons/ItemsOrder'
import {data} from 'autoprefixer'
import DeleteModal from '../components/shared/DeleteModal'
import AddIcon from '../components/shared/icons/AddIcon'
import {common} from '../shared/api'
import useDebounce from '../shared/hooks/useDebounce'
import Adjustments from '../components/shared/icons/Adjustments'
import Cube from '../components/shared/icons/Cube'
import Template from '../components/shared/icons/Template'
import Settings from './Settings'
import Sections from './Sections'
import Site from './Site'
import Card from './Card'
import SignupModal from '../components/shared/SignupModal'

export default function Start() {
  const [templateData, setTemplateData, getLatestData] = useContext(
    TemplateDataContext,
  )
  const [activeDeleteModal, setActiveDeleteModal] = useState({})
  const [activeTab, setActiveTab] = useState('site')
  const [activeSection, setActiveSection] = useState(null)
  const [showSignupModal, setShowSignupModal] = useState(false)

  if (!templateData) return <p>Loading...</p>

  const hero = templateData?.find(sec => sec?.name === 'hero')
  const features = templateData?.find(sec => sec?.name === 'features')
  const faqs = templateData?.find(sec => sec?.name === 'faqs')
  const site = templateData?.find(sec => sec?.name === 'site')

  const handleSectionClick = (e, sectionName) => {
    e.preventDefault()
    setActiveSection(sectionName)
  }

  useEffect(() => {
    initPage()
  }, [])

  const initPage = () => {
    checkImages()
    // setTimeout(() => syncTemplateWithBackend(), 3000)
  }

  const syncTemplateWithBackend = async (templateData = getLatestData()) => {
    const {syncWebsite} = common
    const {data} = await syncWebsite(templateData)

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

    // features?.data?.forEach(feature => {
    //   if (!feature?.image) {
    updateFeatureImage()
    //   }
    // })
  }
  console.log('appp1', appHtml)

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
      if (e.target.value === '') {
        imageType = 'unDraw'
        setTimeout(() => updateHeroImage(), 500)
      }
    }

    const newData = templateData.map(sec => {
      if (sec?.name === 'hero') {
        return {
          ...sec,
          [e.target.name]: e.target.value,
          imageType,
        }
      } else {
        return sec
      }
    })

    setTemplateData(newData)
  }

  const handleFeatureTitle = e => {
    const newData = templateData.map(sec => {
      if (sec?.name === 'features') {
        return {
          ...sec,
          [e.target.name]: e.target.value,
        }
      } else {
        return sec
      }
    })

    setTemplateData(newData)
  }

  const handleFaqTitle = e => {
    const newData = templateData.map(sec => {
      if (sec?.name === 'faqs') {
        return {
          ...sec,
          [e.target.name]: e.target.value,
        }
      } else {
        return sec
      }
    })

    setTemplateData(newData)
  }

  const handleFeature = (e, id) => {
    const newData = templateData?.map(sec => {
      if (sec.name === 'features') {
        return {
          ...sec,
          data: sec?.data?.map(data => {
            if (data.id === id) {
              return {...data, [e.target.name]: e.target.value}
            } else {
              return data
            }
          }),
        }
      } else {
        return sec
      }
    })

    setTemplateData(newData)
  }

  // const handleFaqs = (e, id) => {
  //   setTemplateData({
  //     ...templateData,
  //     data: {
  //       ...templateData.data,
  //       faqs: {
  //         ...templateData?.data?.faqs,
  //         data: templateData?.data?.faqs?.data?.map(data => {
  //           if (data.id === id) {
  //             return {...data, [e.target.name]: e.target.value}
  //           } else {
  //             return data
  //           }
  //         }),
  //       },
  //     },
  //   })
  // }

  const handleFaq = (e, id) => {
    const newData = templateData?.map(sec => {
      if (sec.name === 'faqs') {
        return {
          ...sec,
          data: sec?.data?.map(data => {
            if (data.id === id) {
              return {...data, [e.target.name]: e.target.value}
            } else {
              return data
            }
          }),
        }
      } else {
        return sec
      }
    })

    setTemplateData(newData)
  }

  const handleCTA = e => {
    const newData = templateData.map(sec => {
      if (sec?.name === 'cta') {
        return {
          ...sec,
          [e.target.name]: e.target.value,
        }
      } else {
        return sec
      }
    })

    setTemplateData(newData)
  }

  const handlebuttonThemeToggle = e => {
    const theme = e.target.checked ? 'light' : 'dark'

    const newData = templateData?.map(sec => {
      if (sec?.name !== 'site') {
        return sec
      } else {
        return {
          ...sec,
          buttonTheme: theme,
        }
      }
    })

    setTemplateData(newData)
  }

  const handleSiteSettings = e => {
    const newData = templateData?.map(sec => {
      if (sec?.name !== 'site') {
        return sec
      } else {
        return {
          ...sec,
          [e.target.name]: e.target.value,
        }
      }
    })

    setTemplateData(newData)
  }

  // const handleSectionClick = async (e, sectionName) => {
  //   // Disabling any links or onclick handlers on the page
  //   e.preventDefault()

  //   if (sectionName === 'header') {
  //     setActiveTab('settings')
  //   } else {
  //     await setActiveTab('site')
  //     if (sectionName === 'hero') {
  //       scrollToRef(heroRef)
  //     } else if (sectionName === 'features') {
  //       scrollToRef(featuresRef)
  //     } else if (sectionName === 'faqs') {
  //       scrollToRef(faqsRef)
  //     }
  //   }
  // }

  const updateHeroImage = () => {
    const random = Math.floor(Math.random() * Math.floor(undraw.length - 1))
    const templateData = getLatestData()

    const newData = templateData?.map(sec => {
      if (sec?.name !== 'hero') {
        return sec
      } else {
        return {
          ...sec,
          image: undraw[random],
          imageType: 'unDraw',
        }
      }
    })

    return setTemplateData(newData)
  }

  const updateFeatureImage = id => {
    const random = () =>
      Math.floor(Math.random() * Math.floor(undraw.length - 1))
    const templateData = getLatestData()
    const features = templateData?.find(sec => sec?.name === 'features')

    const newFeaturesData = features?.data?.map(sec => {
      if (!sec?.image || sec?.id === id) {
        return {
          ...sec,
          image: undraw[random()],
          imageType: 'unDraw',
        }
      } else {
        return sec
      }
    })

    const newData = templateData?.map(sec => {
      if (sec?.name === 'features') {
        return {
          ...sec,
          data: newFeaturesData,
        }
      }
      return sec
    })

    return setTemplateData(newData)
  }

  const chooseButtonStyle = (e, name) => {
    e.preventDefault()

    const newData = templateData?.map(sec => {
      if (sec?.name === 'site') {
        return {
          ...sec,
          buttonType: name,
        }
      }
      return sec
    })

    return setTemplateData(newData)
  }

  const deleteSection = deleteData => {
    console.log('deleteData', deleteData)
    if (deleteData?.section === 'features') {
      const newData = templateData?.map(sec => {
        if (sec?.name === 'features') {
          return {
            ...sec,
            data: sec?.data?.filter(data => data?.id !== deleteData?.id),
          }
        }
        return sec
      })

      setTemplateData(newData)
    } else if (deleteData?.section === 'faqs') {
      const newData = templateData?.map(sec => {
        if (sec?.name === 'faqs') {
          return {
            ...sec,
            data: sec?.data?.filter(data => data?.id !== deleteData?.id),
          }
        }
        return sec
      })

      setTemplateData(newData)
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
  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const faqsRef = useRef(null)

  return (
    <>
      <div className="sticky top-0 bg-green-500 z-10 text-white">
        <div className="py-4 px-8 containser mx-auto flex justify-between">
          <a href="/" className="font-extrabold text-xl">
            PageBuildr.co
          </a>
          <div>
            <button className="mx-3" onClick={() => setShowSignupModal(true)}>
              Signup
            </button>
            <button className="mx-3">Login</button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap">
        {/* {isSaving && <p>Saving......</p>} */}
        <div className="flex" style={{width: '32rem'}}>
          <div className="bg-gray-900">
            <button
              onClick={() => setActiveTab('site')}
              className={`outline-none p-5 text-sm w-full flex flex-col items-center text-gray-400 hover:text-gray-100 ${
                activeTab === 'site' ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <Template className="w-10 mb-4" />
              Site
            </button>
            {/* <button
              onClick={() => setActiveTab('sections')}
              className={`outline-none p-5 text-sm w-full flex flex-col items-center text-gray-400 hover:text-gray-100 ${
                activeTab === 'sections' ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <Cube className="w-10 mb-4" />
              Search Components
            </button> */}
            {/* <button
              onClick={() => setActiveTab('order')}
              className={`outline-none p-5 text-sm w-full flex flex-col items-center text-gray-400 hover:text-gray-100 ${
                activeTab === 'order' ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <ItemsOrder className="w-10 mb-4" />
              Sections Order
            </button> */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`outline-none p-5 text-sm w-full flex flex-col items-center text-gray-400 hover:text-gray-100 ${
                activeTab === 'settings' ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <Adjustments className="w-10 mb-4" />
              Settings
            </button>
          </div>
          <div className="bg-gray-800 w-full">
            <div className="w-full rounded overflow-hidden p-6">
              <div className="flex flex-col items-center">
                {/* <h1 className="text-2xl text-gray-200 tracking-wide font-bold text-center">
                  Create your site
                </h1>
                <p className="text-center text-gray-200 text-sm">
                  Enter the details of your site below.
                </p> */}
                {activeTab === 'settings' && (
                  <Settings
                    site={site}
                    handleSiteSettings={handleSiteSettings}
                    handlebuttonThemeToggle={handlebuttonThemeToggle}
                    chooseButtonStyle={chooseButtonStyle}
                  />
                )}
                {activeTab === 'sections' && <Sections />}
                {activeTab === 'site' && (
                  <>
                    {/* <Card /> */}
                    <Site
                      templateData={templateData}
                      handleHero={handleHero}
                      handleFeatureTitle={handleFeatureTitle}
                      handleFaqTitle={handleFaqTitle}
                      updateHeroImage={updateHeroImage}
                      setActiveDeleteModal={setActiveDeleteModal}
                      activeDeleteModal={activeDeleteModal}
                      handleFeature={handleFeature}
                      updateFeatureImage={updateFeatureImage}
                      handleFaq={handleFaq}
                      handleCTA={handleCTA}
                    />
                  </>
                )}
                {/* </form> */}
              </div>
            </div>
          </div>
        </div>
        <div
          id="render"
          className="sticky top-0 page-wrapper flex-grow bg-gray-300"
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
      <SignupModal
        show={showSignupModal}
        onClose={() => setShowSignupModal(false)}
      />
    </>
  )
}
