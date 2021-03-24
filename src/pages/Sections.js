import {
  ButtonBack,
  ButtonNext,
  CarouselProvider,
  Slide,
  Slider,
} from 'pure-react-carousel'
import 'pure-react-carousel/dist/react-carousel.es.css'
import React, {useState} from 'react'
import sections from '../../sections'

export default function Sections() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredHero = searchTerm
    ? sections?.hero?.filter(sec => sec.name.includes(searchTerm)) //TODO add tags to sections and then match with that and maybe move this to backend.
    : sections?.hero

  const filteredFeatures = searchTerm
    ? sections?.features?.filter(sec => sec.name.includes(searchTerm)) //TODO add tags to sections and then match with that and maybe move this to backend.
    : sections?.features

  return (
    <div className="mb-4 w-full">
      <label className="block text-gray-400  font-semibold mb-1 mt-2">
        Search
      </label>
      <input
        className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
        type="text"
        placeholder="Search website sections"
        name="search"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <div className="flex justify-between items-center mb-3 mt-4">
        <h3 className="text-gray-500 font-semibold">Hero</h3>
        <button className="text-gray-600 font-semibold text-sm">See all</button>
      </div>
      <div style={{width: '100%'}}>
        {filteredHero?.length > 0 && (
          <CarouselProvider
            className="mb-8"
            naturalSlideWidth={200}
            naturalSlideHeight={100}
            totalSlides={filteredHero?.length}
            dragEnabled={false}
            infinite
          >
            <div className="relative">
              <Slider>
                {filteredHero?.map((hero, index) => (
                  <Slide key={index} index={index} onClick={() => alert(index)}>
                    {/* onClick here, replace the type of section with the clicked section, or when user is adding a new section, keep in memory the location of that and insert there */}
                    <img
                      src={hero?.screenshot}
                      style={{maxWidth: '100%', maxHeight: '100%'}}
                    />
                    <p className="text-gray-200">{hero.name}</p>
                  </Slide>
                ))}
              </Slider>
              <ButtonBack
                className="absolute left-0 text-gray-300 font-black text-2xl bg-gray-800 py-2 px-4 bg-opacity-50"
                style={{top: '50%', transform: 'translateY(-50%)'}}
              >
                {'<'}
              </ButtonBack>
              <ButtonNext
                className="absolute right-0 text-gray-300 font-black text-2xl bg-gray-800 py-2 px-4 bg-opacity-50"
                style={{top: '50%', transform: 'translateY(-50%)'}}
              >
                {'>'}
              </ButtonNext>
            </div>
          </CarouselProvider>
        )}
        {filteredFeatures?.length > 0 && (
          <CarouselProvider
            className="mb-8"
            naturalSlideWidth={200}
            naturalSlideHeight={100}
            totalSlides={filteredFeatures?.length}
            dragEnabled={false}
            infinite
          >
            <div className="relative">
              <Slider>
                {filteredFeatures?.map((hero, index) => (
                  <Slide key={index} index={index} onClick={() => alert(index)}>
                    {/* onClick here, replace the type of section with the clicked section, or when user is adding a new section, keep in memory the location of that and insert there */}
                    <img
                      src={hero?.screenshot}
                      style={{maxWidth: '100%', maxHeight: '100%'}}
                    />
                    <p className="text-gray-200">{hero.name}</p>
                  </Slide>
                ))}
              </Slider>
              <ButtonBack
                className="absolute left-0 text-gray-300 font-black text-2xl bg-gray-800 py-2 px-4 bg-opacity-50"
                style={{top: '50%', transform: 'translateY(-50%)'}}
              >
                {'<'}
              </ButtonBack>
              <ButtonNext
                className="absolute right-0 text-gray-300 font-black text-2xl bg-gray-800 py-2 px-4 bg-opacity-50"
                style={{top: '50%', transform: 'translateY(-50%)'}}
              >
                {'>'}
              </ButtonNext>
            </div>
          </CarouselProvider>
        )}
      </div>
    </div>
  )
}
