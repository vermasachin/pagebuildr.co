import { format } from 'date-fns'
import React, { useContext, useEffect, useState } from 'react'
import { matchPath, useHistory } from 'react-router-dom'
import DashboardSidebar from '../components/DashboardSideBar'
import { auth, site } from '../shared/api'
import { UserContext } from '../shared/context/UserContext'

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

  if (!sites || sites.length < 1) {
    return (
      <div className="flex flex-col md:flex-row">
        <DashboardSidebar />
        <div className="main-content flex-1 bg-gray-100  pb-24 md:pb-5 min-h-screen">
          <div className="container mx-auto mt-20 mb-12">
            <div className="flex flex-col mx-auto shadow-md rounded-lg max-w-xl bg-white px-10 py-8 mx-6 my-8 text-center">
              <h2 className="mb-6 text-4xl font-bold text-gray-700">
                Create your first website
              </h2>
              <p className="mb-6 text-gray-500">
                Get started and create your first website for FREE in minutes,
                without writing a single line of code.
              </p>
              <a
                className="w-52 mx-auto bg-purple-500 text-white py-2.5 px-6 rounded-md font-medium"
                href="/site"
              >
                Create website
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col md:flex-row">
      <DashboardSidebar />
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
                const siteDetails = site?.data?.find(
                  sec => sec?.name === 'site',
                )
                const siteName = siteDetails?.siteName

                return (
                  <div
                    className="shadow-xl bg-white w-72 rounded-lg mx-6 mb-16"
                    key={site?._id}
                  >
                    {/* <div className="flex justify-end items-centers">
                      <button className="py-1 px-3 cursor-pointer">
                        <ThreedotsHorizontal className="text-gray-400 text-sm w-6" />
                      </button>
                    </div> */}
                    <div className="px-6 pt-4 mb-8">
                      <div className="flex flex-col mb-8">
                        <div className="flex justify-between items-center mb-4">
                          <a
                            href={`https://${site?.subdomain}.staging.pagebuildr.co`}
                            target="_blank"
                            className="text-center text-lg font-semibold underline text-gray-600"
                          >
                            {siteName}
                          </a>
                          <p className="select-none bg-green-100 text-green-900 px-5 py-0.5 font-semibold rounded-full capitalize">
                            {site?.status}
                          </p>
                        </div>
                        <a
                          href={`https://${site?.subdomain}.staging.pagebuildr.co`}
                          target="_blank"
                          className="text-sm text-gray-400"
                        >
                          {site?.subdomain}.staging.pagebuildr.co
                        </a>
                      </div>
                      <p className="text-xs text-gray-400">Last updated</p>
                      <p className="text-xs font-semibold text-gray-600 mb-4">
                        {format(
                          new Date(site?.updatedAt),
                          'do MMM Y (hh:mm a)',
                        )}
                      </p>
                      <p className="text-xs text-gray-400">Created</p>
                      <p className="text-xs font-semibold text-gray-600 mb-4">
                        {format(
                          new Date(site?.createdAt),
                          'do MMM Y (hh:mm a)',
                        )}
                      </p>
                    </div>
                    <div className="flex w-full justify-between border-t select-none">
                      <a
                        href={`https://staging.pagebuildr.co/site/${site?._id}`}
                        target="_blank"
                        className="w-full text-center py-4 text-sm font-semibold text-gray-500"
                      >
                        Edit
                      </a>
                      <a
                        href={
                          'https://' +
                          site?.subdomain +
                          '.staging.pagebuildr.co'
                        }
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
            {draftSites
              ?.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
              ?.map(site => {
                const siteDetails = site?.data?.find(
                  sec => sec?.name === 'site',
                )
                const siteName = siteDetails?.siteName

                return (
                  <div
                    className="shadow-xl bg-white w-72 rounded-lg mx-6 mb-16"
                    key={site?._id}
                  >
                    {/* <div className="flex justify-end items-centers">
                    <button className="py-1 px-3 cursor-pointer">
                      <ThreedotsHorizontal className="text-gray-400 text-sm w-6" />
                    </button>
                  </div> */}
                    <div className="px-6 pt-4 mb-8">
                      <div className="flex flex-col mb-8">
                        <div className="flex justify-between items-center mb-4">
                          <a
                            href={`https://${site?.subdomain}.staging.pagebuildr.co`}
                            target="_blank"
                            className="text-center text-lg font-semibold underline text-gray-600"
                          >
                            {siteName}
                          </a>
                          <p className="select-none bg-yellow-100 text-yellow-900 px-5 py-0.5 font-semibold rounded-full capitalize">
                            {site?.status}
                          </p>
                        </div>
                        <a
                          href={`https://${site?.subdomain}.staging.pagebuildr.co`}
                          target="_blank"
                          className="text-sm text-gray-400"
                        >
                          {site?.subdomain}.staging.pagebuildr.co
                        </a>
                      </div>
                      <p className="text-xs text-gray-400">Last updated</p>
                      <p className="text-xs font-semibold text-gray-600 mb-4">
                        {format(
                          new Date(site?.updatedAt),
                          'do MMM Y (hh:mm a)',
                        )}
                      </p>
                      <p className="text-xs text-gray-400">Created</p>
                      <p className="text-xs font-semibold text-gray-600 mb-4">
                        {format(
                          new Date(site?.createdAt),
                          'do MMM Y (hh:mm a)',
                        )}
                      </p>
                    </div>
                    <div className="flex w-full justify-between border-t">
                      <a
                        href={`https://staging.pagebuildr.co/site/${site?._id}`}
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
