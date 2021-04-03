import React, { Suspense } from 'react'
import LoadingSpinner from '../LoadingSpinner'

export default function PublicLayout({component: Component, routeData}) {
  return (
    <div className="mx-auto">
      <Suspense fallback={<LoadingSpinner />}>
        <Component routeData={routeData} />
      </Suspense>
    </div>
  )
}
