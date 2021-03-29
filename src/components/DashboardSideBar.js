import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import BarChart from '../components/shared/icons/BarChart'
import Cog from '../components/shared/icons/Cog'
import LogoutIcon from '../components/shared/icons/LogoutIcon'
import { auth } from '../shared/api'
import { UserContext } from '../shared/context/UserContext'

export default function DashboardSidebar() {
  const [user] = useContext(UserContext)

  const handleLogout = async () => {
    const {logout} = auth
    await logout()

    history.push('/')
    // await checkUser()
  }

  return (
    <div className="sticky top-0 bg-white border-sr flex flex-col bottom-0 h-screen z-10 w-full md:w-80">
      <div className="flex flex-col items-center px-8 py-12 border-b border-gray-100">
        <img
          className="rounded-full w-20 border-gray-100 border-4 mb-6"
          src={user.picture}
          alt="your picture"
        />
        <p className="text-xl text-gray-500 select-none">
          Hey {user.firstName} {user.lastName} !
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
          className="flex items-center w-full text-gray-400"
          onClick={handleLogout}
        >
          <LogoutIcon className="w-6 mr-2" />{' '}
          <span className="font-medium text-lg">Logout</span>
        </button>
      </div>
    </div>
  )
}
