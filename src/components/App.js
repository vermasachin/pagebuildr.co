import React, {createContext, useContext, useEffect} from 'react'
import {Redirect, Switch} from 'react-router-dom'
import regeneratorRuntime from 'regenerator-runtime'

import routes from '../routes'
import PublicRoute from './routes/PublicRoute'
import {TemplateDataProvider} from '../shared/context/TemplateDataContext'
import {common} from '../shared/api'

export default function App() {
  const {publicRoutes} = routes

  // const context = useContext(TemplateDataContext)

  // console.log('sss', context)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const {me} = common
    const {data} = await me()
  }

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
        <Redirect to="/404" />
      </Switch>
    </TemplateDataProvider>
  )
}
