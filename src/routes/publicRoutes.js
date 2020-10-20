import React from 'react'
import PublicLayout from '../components/layouts/PublicLayout'

export default [
  {
    path: '/app',
    component: React.lazy(() => import('../pages/Start')),
    layout: PublicLayout,
  },
  // {
  //   path: '/preview',
  //   component: React.lazy(() => import('../components/Preview')),
  //   layout: PublicLayout,
  // },
  // {
  //   path: '/test',
  //   component: React.lazy(() => import('../components/Test')),
  //   layout: PublicLayout,
  // },
]
