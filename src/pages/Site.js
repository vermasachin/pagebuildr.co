import React, {useState, useCallback, useContext} from 'react'
import {DndProvider} from 'react-dnd'
import update from 'immutability-helper'
import {HTML5Backend} from 'react-dnd-html5-backend'
// import AddIcon from '../components/shared/icons/AddIcon'
import TrashIcon from '../components/shared/icons/TrashIcon'
import Card from './Card'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'
const style = {
  width: '100%',
}

const GoBackButton = ({handleClick}) => (
  <button
    className="self-start bg-transparent hover:text-gray-700 font-bold py-1 px-0 rounded"
    onClick={handleClick}
  >
    {'< Go Back'}
  </button>
)

export default function Site({
  handleHero,
  handleFeatureTitle,
  handleFaqTitle,
  updateHeroImage,
  setActiveDeleteModal,
  activeDeleteModal,
  handleFeature,
  updateFeatureImage,
  handleFaq,
  handleCTA,
}) {
  const [templateData, setTemplateData] = useContext(TemplateDataContext)

  if (!templateData) return <p>Loading...</p>

  const [activeSection, setActiveSection] = useState(null)

  const hero = templateData?.find(sec => sec?.name === 'hero')
  const features = templateData?.find(sec => sec?.name === 'features')
  const faqs = templateData?.find(sec => sec?.name === 'faqs')
  const cta = templateData?.find(sec => sec?.name === 'cta')

  if (!activeSection) {
    return <Card handleSectionClick={id => setActiveSection(id)} />
  }

  const section = templateData.find(s => s.id === activeSection)

  if (section?.name === 'hero') {
    return (
      <>
        <GoBackButton handleClick={() => setActiveSection(null)} />
        <h3
          className="block text-gray-900  font-bold text-xl mb-2 py-2"
          // ref={heroRef}
        >
          Hero Area
        </h3>
        <div className="mb-4 w-full">
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            Hero Heading
          </label>
          <textarea
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            type="text"
            value={hero?.heading}
            placeholder="Hero Heading"
            name="heading"
            onChange={handleHero}
            rows="2"
          />
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            Hero Description
          </label>
          <textarea
            className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            type="text"
            value={hero?.description}
            placeholder="Hero Description"
            name="description"
            onChange={handleHero}
            rows="4"
          />
          <div className="flex flex-wrap items-start justify-between">
            <label className="block text-gray-900  font-semibold mb-1 mt-2">
              Button Text
            </label>
            <input
              className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
              type="text"
              value={hero?.button}
              placeholder="Hero Button Text"
              name="button"
              onChange={handleHero}
            />
          </div>
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            Hero Image URL
          </label>
          <input
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            type="text"
            value={hero?.imageType === 'url' ? hero?.image : ''}
            placeholder="Hero Image URL"
            name="image"
            onChange={handleHero}
          />
          <p className="text-gray-900 text-xs italic">
            Get{' '}
            <a
              href="https://undraw.co/illustrations"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400"
            >
              free illustrations
            </a>{' '}
            or{' '}
            <a
              href="https://unsplash.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-400"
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
      </>
    )
  }

  if (section?.name === 'features') {
    return (
      <>
        <GoBackButton handleClick={() => setActiveSection(null)} />

        <h3
          className="block text-gray-900  font-bold text-xl mb-2 py-2"
          // ref={featuresRef}
        >
          Features
        </h3>
        <div className="mb-4 w-full">
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            Features Title
          </label>
          <textarea
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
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
                <h3 className="inline-block text-gray-900  font-bold text-md">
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
              <label className="block text-gray-900  font-semibold mb-1 mt-2">
                Feature {feature?.id} Heading
              </label>
              <textarea
                className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                type="text"
                value={feature?.heading}
                placeholder={`${feature?.id} Heading`}
                name="heading"
                onChange={e => handleFeature(e, feature?.id)}
                rows="1"
              />
              <label className="block text-gray-900  font-semibold mb-1 mt-2">
                Feature {feature?.id} Description
              </label>
              <textarea
                className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                type="text"
                value={feature?.description}
                onChange={e => handleFeature(e, feature?.id)}
                placeholder={`${feature?.id} Description`}
                name="description"
                rows="5"
              />
              <p className="text-gray-900 text-xs italic">
                Get{' '}
                <a
                  href="https://undraw.co/illustrations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400"
                >
                  free illustrations
                </a>{' '}
                or{' '}
                <a
                  href="https://unsplash.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400"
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
          {/* <div className="flex justify-center">
            <button onClick={e => addSection(e, 'features')}>
              <AddIcon />
            </button>
          </div> */}
        </div>
      </>
    )
  }

  if (section?.name === 'faqs') {
    return (
      <>
        <GoBackButton handleClick={() => setActiveSection(null)} />
        <h3
          className="block text-gray-900  font-bold text-xl mb-2 py-2"
          // ref={faqsRef}
        >
          FAQs
        </h3>
        <div className="mb-4 w-full">
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            FAQs Title
          </label>
          <textarea
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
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
                <h3 className="inline-block text-gray-900  font-bold text-md">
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
              <label className="block text-gray-900  font-semibold mb-1 mt-2">
                FAQ {faq?.id} Question
              </label>
              <textarea
                className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                type="text"
                value={faq?.question}
                placeholder={`${faq?.id} Question`}
                name="question"
                onChange={e => handleFaq(e, faq?.id)}
                rows="1"
              />
              <label className="block text-gray-900  font-semibold mb-1 mt-2">
                FAQ {faq?.id} Answer
              </label>
              <textarea
                className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
                type="text"
                value={faq?.answer}
                onChange={e => handleFaq(e, faq?.id)}
                placeholder={`${faq?.id} Answer`}
                name="answer"
                rows="3"
              />
            </div>
          ))}
          {/* <div className="flex justify-center">
            <button onClick={e => addSection(e, 'faqs')}>
              <AddIcon />
            </button>
          </div> */}
        </div>
      </>
    )
  }

  if (section?.name === 'cta') {
    return (
      <>
        <GoBackButton handleClick={() => setActiveSection(null)} />
        <h3
          className="block text-gray-900  font-bold text-xl mb-2 py-2"
          // ref={heroRef}
        >
          CTA
        </h3>
        <div className="mb-4 w-full">
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            CTA Heading
          </label>
          <input
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            type="text"
            value={cta?.heading}
            placeholder="CTA Heading"
            name="heading"
            onChange={handleCTA}
          />
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            CTA Description
          </label>
          <textarea
            className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            type="text"
            value={cta?.description}
            placeholder="Hero Description"
            name="description"
            onChange={handleCTA}
            rows="4"
          />
          <label className="block text-gray-900  font-semibold mb-1 mt-2">
            Button Text
          </label>
          <input
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            type="text"
            value={cta?.button}
            placeholder="Hero Button Text"
            name="button"
            onChange={handleCTA}
          />
        </div>
      </>
    )
  }

  return (
    <>
      <GoBackButton handleClick={() => setActiveSection(null)} />
    </>
  )
}
