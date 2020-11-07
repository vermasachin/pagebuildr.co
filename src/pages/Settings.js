import React from 'react'

export default function Settings({
  site,
  handleSiteSettings,
  handlebuttonThemeToggle,
  chooseButtonStyle,
}) {
  return (
    <>
      <div className="pt-6 pb-8 mb-4 w-full">
        <h3 className="block text-gray-200  font-bold text-xl mb-2 py-2">
          Site Settings
        </h3>
        <div className="mb-4 w-full">
          <label
            className="block text-gray-200  font-semibold mb-1 mt-2"
            htmlFor="inline-full-name"
          >
            Site Name
          </label>
          <input
            className="appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            id="site-name"
            type="text"
            value={site?.siteName}
            placeholder="Site Name"
            name="siteName"
            onChange={handleSiteSettings}
          />
          <label
            className="block text-gray-200  font-semibold mb-1 mt-2"
            htmlFor="inline-full-name"
          >
            Site Title (Meta Title)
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
            className="block text-gray-200  font-semibold mb-1 mt-2"
            htmlFor="inline-full-name"
          >
            Site Description (Meta Description)
          </label>
          <textarea
            className="resize-y appearance-none border-2 border-gray-300 rounded w-full py-2 px-4 mb-2 text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-purple-500"
            id="inline-full-name"
            type="text"
            value={site?.description}
            placeholder="Site Description"
            name="description"
            onChange={handleSiteSettings}
            rows="5"
          />
          <div className="flex flex-wrap items-start justify-between">
            <div>
              <label
                className="block text-gray-200  font-semibold mb-1 mt-2"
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
                className="block text-gray-200  font-semibold mb-1 mt-2"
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
              <label className="inline-block text-gray-200  font-semibold mx-2 my-1">
                {site?.buttonTheme === 'light' ? 'Light' : 'Dark'}
              </label>
            </div>
          </div>
          <label
            className="block text-gray-200  font-semibold mb-1 mt-2"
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
                  site?.buttonTheme === 'dark' ? 'text-gray-700' : 'text-white'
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
                  site?.buttonTheme === 'dark' ? 'text-gray-700' : 'text-white'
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
                  site?.buttonTheme === 'dark' ? 'text-gray-700' : 'text-white'
                } bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none`}
              >
                Round
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
