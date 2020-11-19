import React, {createContext, useContext, useEffect, useState} from 'react'
import {Redirect, Switch} from 'react-router-dom'
import regeneratorRuntime from 'regenerator-runtime'

import routes from '../routes'
import PublicRoute from './routes/PublicRoute'
import {TemplateDataProvider} from '../shared/context/TemplateDataContext'
import {UserProvider, UserContext} from '../shared/context/UserContext'
import {common} from '../shared/api'

export default function App() {
  const {publicRoutes, privateRoutes} = routes
  // const context = useContext(TemplateDataContext)

  return (
    <UserProvider>
      <TemplateDataProvider>
        <Switch>
          {publicRoutes.map((route, i) => {
            console.log('route', route)
            const {component, path, layout: Layout} = route
            return (
              <PublicRoute
                key={i}
                exact
                path={path}
                render={() => <Layout component={component} />}
              />
            )
          })}
          {privateRoutes.map((route, i) => {
            console.log('route2', route)
            const {component, path, layout: Layout} = route
            return (
              <PublicRoute
                key={i}
                exact
                path={path}
                render={() => <Layout component={component} />}
              />
            )
          })}
          <Redirect to="/404" />
        </Switch>
      </TemplateDataProvider>
    </UserProvider>
  )
}
