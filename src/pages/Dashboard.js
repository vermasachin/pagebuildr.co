import React, {useContext, useEffect, useState} from 'react'
import {matchPath, NavLink, useHistory} from 'react-router-dom'
import {format} from 'date-fns'
import BarChart from '../components/shared/icons/BarChart'
import Cog from '../components/shared/icons/Cog'
import {auth, site} from '../shared/api'
import {UserContext} from '../shared/context/UserContext'
import ChevronDown from '../components/shared/icons/ChevronDown'
import ThreedotsHorizontal from '../components/shared/icons/ThreedotsHorizontal'
import LogoutIcon from '../components/shared/icons/LogoutIcon'

export default function Dashboard() {
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [sites, setSites] = useState([])
  const [user] = useContext(UserContext)

  const history = useHistory()

  const isDashboardPage = matchPath('/dashboard')
  const isSettingsPage = matchPath('/settings')

  useEffect(() => {
    loadAllSites()
  }, [])

  const loadAllSites = async () => {
    const {getAllSites} = site
    const {data} = await getAllSites()

    setSites(data)
    setIsPageLoading(false)
  }

  const handleSiteDelete = async id => {
    const {deleteSite} = site

    await deleteSite(id)
    loadAllSites()
  }

  const handleLogout = async () => {
    const {logout} = auth
    await logout()

    history.push('/')
    // await checkUser()
  }

  if (isPageLoading) return <div>Loading...</div>

  const draftSites = sites?.filter(site => site?.status === 'draft')
  const liveSites = sites?.filter(site => site?.status === 'live')

  return (
    <div className="flex flex-col md:flex-row">
      <div className="bg-white border-sr fixed flex flex-col bottom-0 h-screen z-10 w-full md:w-80">
        <div className="px-8 py-12 border-b border-gray-100">
          <img
            className="rounded-full w-20 border-gray-100 border-4 mb-6"
            src={user.picture}
            alt="your picture"
          />
          <p className="text-xl font-normal text-gray-700 select-none">
            Welcome, {user.firstName} {user.lastName}
          </p>
        </div>
        <NavLink
          to="/dashboard"
          activeClassName="text-purple-500 bg-purple-50 border-r-4 border-purple-500"
          className="group flex items-center text-gray-400 px-6 py-8 cursor-pointer"
        >
          <BarChart className="w-8 mr-8 group-hover:text-purple-500 transition ease-in duration-150" />
          <p className="font-medium text-lg group-hover:text-purple-500 transition ease-in duration-150">
            Dashboard
          </p>
        </NavLink>
        <NavLink
          to="/settings"
          activeClassName="text-purple-500 bg-purple-50 border-r-4 border-purple-500"
          className="group flex items-center text-gray-400 px-6 py-8 cursor-pointer"
        >
          <Cog className="w-8 mr-8 group-hover:text-purple-500 transition ease-in duration-150" />
          <p className="font-medium text-lg group-hover:text-purple-500 transition ease-in duration-150">
            Settings
          </p>
        </NavLink>
        <div className="flex-grow"></div>
        <div className="px-6 py-8 ">
          <button
            className="flex items-center justify-center w-full text-gray-400"
            onClick={handleLogout}
          >
            <LogoutIcon className="w-6 mr-2" />{' '}
            <span className="font-medium text-lg">Logout</span>
          </button>
        </div>
      </div>
      <div className="main-content flex-1 bg-gray-100  pb-24 md:pb-5 min-h-screen">
        <div className="container mx-auto mt-20 mb-12">
          {liveSites?.length > 0 && (
            <h2 className="mx-6 my-8 text-2xl font-bold text-gray-700">
              Live Sites
            </h2>
          )}
          <div className="flex flex-wrap">
            {liveSites
              ?.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
              ?.map(site => {
                return (
                  <div
                    className="shadow-xl bg-white w-72 rounded-lg mx-6 mb-16"
                    key={site?._id}
                  >
                    <div className="flex justify-end items-centers">
                      <button className="py-1 px-3 cursor-pointer">
                        <ThreedotsHorizontal className="text-gray-400 text-sm w-6" />
                      </button>
                    </div>
                    <div className="px-6 pt-4 mb-8">
                      <div className="flex justify-between items-center mb-8">
                        <a
                          href={`https://${site?.subdomain}.vermasach.in`}
                          target="_blank"
                          className="text-center text-lg font-semibold underline text-gray-600"
                        >
                          {site?.subdomain}
                        </a>
                        <p className="select-none bg-green-100 text-green-900 px-5 py-0.5 font-semibold rounded-full capitalize">
                          {site?.status}
                        </p>
                      </div>
                      <p className="text-xs text-gray-400">Last updated</p>
                      <p className="text-xs font-semibold mb-4">
                        {format(
                          new Date(site?.updatedAt),
                          'do MMM Y (hh:mm a)',
                        )}
                      </p>
                      <p className="text-xs text-gray-400">Created</p>
                      <p className="text-xs font-semibold mb-4">
                        {format(
                          new Date(site?.createdAt),
                          'do MMM Y (hh:mm a)',
                        )}
                      </p>
                    </div>
                    <div className="flex w-full justify-between border-t select-none">
                      <a
                        href={`https://vermasach.in/site/${site?._id}`}
                        target="_blank"
                        className="w-full text-center py-4 text-sm font-semibold text-gray-500"
                      >
                        Edit
                      </a>
                      <a
                        href={'https://' + site?.subdomain + '.vermasach.in'}
                        target="_blank"
                        className="w-full text-center py-4 text-sm font-semibold text-gray-500 border-r border-l"
                      >
                        View
                      </a>
                      <button
                        onClick={() => handleSiteDelete(site?._id)}
                        className="w-full text-center py-4 text-sm font-semibold text-gray-500"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )
              })}
          </div>
          {draftSites?.length > 0 && (
            <h2 className="mx-6 my-8 text-2xl font-bold text-gray-700">
              Draft Sites
            </h2>
          )}
          <div className="flex flex-wrap">
            {draftSites?.map(site => {
              return (
                <div
                  className="shadow-xl bg-white w-72 rounded-lg mx-6 mb-16"
                  key={site?._id}
                >
                  <div className="flex justify-end items-centers">
                    <button className="py-1 px-3 cursor-pointer">
                      <ThreedotsHorizontal className="text-gray-400 text-sm w-6" />
                    </button>
                  </div>
                  <div className="px-6 pt-4 mb-8">
                    <div className="flex justify-between items-center mb-8">
                      <p className="text-center text-lg font-semibold underline text-gray-600">
                        {site?.subdomain}
                      </p>
                      <p className="select-none bg-yellow-100 text-yellow-900 px-5 py-0.5 font-semibold rounded-full capitalize">
                        {site?.status}
                      </p>
                    </div>
                    <p className="text-xs text-gray-400">Last updated</p>
                    <p className="text-xs font-semibold mb-4">
                      {format(new Date(site?.updatedAt), 'do MMM Y (hh:mm a)')}
                    </p>
                    <p className="text-xs text-gray-400">Created</p>
                    <p className="text-xs font-semibold mb-4">
                      {format(new Date(site?.createdAt), 'do MMM Y (hh:mm a)')}
                    </p>
                  </div>
                  <div className="flex w-full justify-between border-t">
                    <a
                      href={`https://vermasach.in/site/${site?._id}`}
                      target="_blank"
                      className="w-full text-center py-4 text-sm font-semibold text-gray-500 border-r"
                    >
                      Edit
                    </a>
                    <button
                      onClick={() => handleSiteDelete(site?._id)}
                      className="w-full text-center py-4 text-sm font-semibold text-gray-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
