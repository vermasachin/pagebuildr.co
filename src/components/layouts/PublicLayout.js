import React, {Suspense} from 'react'

export default function PublicLayout({component: Component, routeData}) {
  return (
    <div className="mx-auto">
      <Suspense fallback={<div>Loading...</div>}>
        <Component routeData={routeData} />
      </Suspense>
    </div>
  )
}
