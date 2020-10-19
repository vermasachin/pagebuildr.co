import React, {createContext, useContext} from 'react'
import {Redirect, Switch} from 'react-router-dom'
import regeneratorRuntime from 'regenerator-runtime'

import routes from '../routes'
import PublicRoute from './routes/PublicRoute'
import {TemplateDataProvider} from '../shared/context/TemplateDataContext'

export default function App() {
  const {publicRoutes} = routes

  // const context = useContext(TemplateDataContext)

  // console.log('sss', context)

  return (
    <TemplateDataProvider>
      <Switch>
        {publicRoutes.map((route, i) => {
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
        <Redirect to="/preview" />
      </Switch>
    </TemplateDataProvider>
  )
}
