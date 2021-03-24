import isEqual from 'lodash.isequal'
import React, { useContext, useEffect, useRef, useState } from 'react'
import { renderToString } from 'react-dom/server'
import { useHistory, useParams } from 'react-router-dom'
import googleButton from '../assets/btn_google_signin_dark_normal_web@2x.png'
import { IFrame } from '../components/IFrame'
import Preview from '../components/Preview'
import DeleteModal from '../components/shared/DeleteModal'
import Adjustments from '../components/shared/icons/Adjustments'
import ChevronDown from '../components/shared/icons/ChevronDown'
import Template from '../components/shared/icons/Template'
import SignupModal from '../components/shared/SignupModal'
import undraw from '../data/undraw'
import { auth, common, site as sites } from '../shared/api'
import {
  TemplateDataContext,
  TemplateDataProvider
} from '../shared/context/TemplateDataContext'
import { UserContext } from '../shared/context/UserContext'
import Sections from './Sections'
import Settings from './Settings'
import Site from './Site'
import './start.css'

export default function Start() {
  const [templateData, setTemplateData, getLatestData] = useContext(
    TemplateDataContext,
  )
  const {siteId} = useParams()

  const [activeDeleteModal, setActiveDeleteModal] = useState({})
  const [activeTab, setActiveTab] = useState('site')
  const [activeSection, setActiveSection] = useState(null)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [googleURL, setGoogleURL] = useState(null)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [serverSiteData, setServerSiteData] = useState(null)
  const [isTemplateTouched, setIsTemplateTouched] = useState(false)

  const history = useHistory()

  const [user, setUser] = useContext(UserContext)

  const loadSite = async id => {
    const {getSite} = sites
    const {data} = await getSite(id)
    setServerSiteData(data?.data?.data || data?.data) //FIX THIS
  }

  useEffect(() => {
    const isTemplateTouched = !isEqual(templateData, serverSiteData)
    console.log('isTemplateTouched 1', isTemplateTouched)
    console.log('isTemplateTouched 2', templateData)
    console.log('isTemplateTouched 3', serverSiteData)
    setIsTemplateTouched(isTemplateTouched)
  })

  useEffect(() => {
    // loose check for mongoDB ID
    if (siteId?.length === 24) {
      loadSite(siteId)
    }
  }, [])

  // console.log('sss', context)
  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const {me} = common
    const {data} = await me()

    if (data) {
      setUser(data)
    } else {
      setUser(null)
    }
    setIsPageLoading(false)
  }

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
        <>
          <meta charSet="utf-8" />
          <meta
            name="viewport"
            content="minimum-scale=1, initial-scale=1, width=device-width"
          />
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css"
          ></link>
        </>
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

  useEffect(() => {
    setupGoogle()
  }, [])

  const setupGoogle = async () => {
    const {getGoogleSigninURL} = auth

    const {url} = await getGoogleSigninURL()
    setGoogleURL(url)
  }

  const handleGoogleClick = () => {
    window.location = googleURL
  }

  const handleLogout = async () => {
    const {logout} = auth
    await logout()
    await checkUser()
  }

  const handleSaveSite = async () => {
    const {saveSite} = sites

    const dataToSend = {
      data: templateData,
    }

    if (siteId) {
      dataToSend._id = siteId
    }

    const {data} = await saveSite(dataToSend)

    if (data?._id) {
      history.push(`/site/${data._id}`)
    }
  }

  const handlePublishSite = async () => {
    const {publishSite} = sites
    const {data} = await publishSite({id: siteId, html: appHtml})
    console.log('puv', data)
    alert(
      `Your site is live at https://${data?.subdomain}.staging.pagebuildr.co`,
    )
  }

  if (!templateData || isPageLoading) return <p>Loading...</p>

  return (
    <>
      <div className="sticky top-0 bg-gray-100 z-10 border-b">
        <div className="pt-1 pb-2 px-8 mx-auto flex items-center justify-between">
          <a href="/" className="font-extrabold text-xl">
            PageBuildr.co
          </a>
          {user ? (
            <div className="flex items-center">
              <div className="flex flex-col items-center mx-4 ">
                <button
                  onClick={handlePublishSite}
                  className="bg-purple-500 px-4 py-1 text-white shadow-md rounded hover:shadow-lg"
                >
                  Publish Website
                </button>
                <button
                  disabled={!isTemplateTouched}
                  onClick={handleSaveSite}
                  className={`bg-purple-500 px-4 py-1 text-white shadow-md rounded hover:shadow-lg ${
                    !isTemplateTouched && 'opacity-50 cursor-not-allowed'
                  } ${isTemplateTouched && 'shake-animate'}`}
                >
                  Save Website
                </button>
                {!isTemplateTouched && (
                  <p className="text-xs">Site is saved!</p>
                )}
              </div>
              <div className="relative">
                <button
                  className="relative z-10 block px-3 py-1"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <div className="flex">
                    {/* <img src={user.picture} alt="your image" className="w-12 h-auto rounded-full mr-4" /> */}
                    <p className="text-sm text-gray-700 mr-2 font-semibold">
                      {user.firstName} {user.lastName}
                    </p>
                    <ChevronDown />
                  </div>
                </button>

                {isDropdownOpen && (
                  <>
                    <button
                      onClick={() => setIsDropdownOpen(false)}
                      tabIndex="-1"
                      className="fixed inset-0 h-full w-full bg-black opacity-25 cursor-default"
                    ></button>
                    <div className="absolute right-0 mr-2 mt-1 py-2 shadow-xl w-48 bg-white rounded-lg">
                      <a
                        href="#"
                        className="block py-2 px-4 text-gray-800 font-semibold hover:bg-indigo-500 hover:text-white"
                      >
                        Account Settings
                      </a>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left block py-2 px-4 text-gray-800 font-semibold hover:bg-indigo-500 hover:text-white"
                      >
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : (
            <input
              onClick={handleGoogleClick}
              type="image"
              src={googleButton}
              alt="Submit"
              width="200"
            ></input>
          )}
        </div>
      </div>
      <div className="flex flex-wrap">
        {/* {isSaving && <p>Saving......</p>} */}
        <div
          className="flex border border-t-0 shadow-lg"
          style={{width: '28rem'}}
        >
          <div className="bg-gray-200">
            <div
              onClick={() => setActiveTab('site')}
              className={`text-center cursor-pointer outline-none px-3 py-4 text-sm w-full flex flex-col items-center text-gray-900 hover:text-gray-600 ${
                activeTab === 'site' ? 'bg-white' : 'bg-gray-200'
              }`}
            >
              <Template className="w-10 mb-4" />
              Site
            </div>
            {/* <button
              onClick={() => setActiveTab('sections')}
              className={`outline-none px-3 py-4 text-sm w-full flex flex-col items-center text-gray-400 hover:text-white ${
                activeTab === 'sections' ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <Cube className="w-10 mb-4" />
              Search Components
            </button> */}
            <div
              onClick={() => setActiveTab('sections')}
              className={`text-center cursor-pointer outline-none px-3 py-4 text-sm w-full flex flex-col items-center text-gray-900 hover:text-gray-600 ${
                activeTab === 'sections' ? 'bg-white' : 'bg-gray-200'
              }`}
            >
              <Adjustments className="w-10 mb-4" />
              <span>Search Components</span>
            </div>
            {/* <button
              onClick={() => setActiveTab('order')}
              className={`outline-none px-3 py-4 text-sm w-full flex flex-col items-center text-gray-400 hover:text-white ${
                activeTab === 'order' ? 'bg-gray-800' : 'bg-gray-900'
              }`}
            >
              <ItemsOrder className="w-10 mb-4" />
              Sections Order
            </button> */}
            <div
              onClick={() => setActiveTab('settings')}
              className={`text-center cursor-pointer outline-none px-3 py-4 text-sm w-full flex flex-col items-center text-gray-900 hover:text-gray-600 ${
                activeTab === 'settings' ? 'bg-white' : 'bg-gray-200'
              }`}
            >
              <Adjustments className="w-10 mb-4" />
              Settings
            </div>
          </div>
          <div className="bg-white w-full">
            <div className="w-full rounded overflow-hidden px-2 py-6">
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
          className="sticky top-0 page-wrapper flex-grow bg-gray-200"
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
