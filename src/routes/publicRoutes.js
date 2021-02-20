import React from 'react'
import PublicLayout from '../components/layouts/PublicLayout'

export default [
  {
    path: '/site',
    component: React.lazy(() => import('../pages/Start')),
    layout: PublicLayout,
  },
  {
    path: '/404',
    component: React.lazy(() => import('../pages/NotFound')),
    layout: PublicLayout,
  },
]
