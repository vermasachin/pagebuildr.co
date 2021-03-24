import React from 'react'
import PublicLayout from '../components/layouts/PublicLayout'

export default [
  {
    path: '/site/:siteId',
    component: React.lazy(() => import('../pages/Start')),
    layout: PublicLayout,
  },
  {
    path: '/dashboard',
    component: React.lazy(() => import('../pages/Dashboard')),
    layout: PublicLayout,
  },
  {
    path: '/settings',
    component: React.lazy(() => import('../pages/UserSettings')),
    layout: PublicLayout,
  },
]
