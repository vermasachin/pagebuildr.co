import React from 'react'
import DashboardSidebar from '../components/DashboardSideBar'

export default function UserSettings() {
  return (
    <>
      <div className="flex flex-col md:flex-row">
        <DashboardSidebar />
        <div className="main-content flex-1 bg-gray-100  pb-24 md:pb-5 min-h-screen">
          <div className="container mx-auto mt-20 mb-12">test</div>
        </div>
      </div>
    </>
  )
}
