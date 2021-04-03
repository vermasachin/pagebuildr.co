import React, { useContext, useEffect, useState } from 'react'
import { Redirect, Switch } from 'react-router-dom'
import routes from '../routes'
import { common } from '../shared/api'
import { UserContext } from '../shared/context/UserContext'
import './app.css'
import LoadingSpinner from './LoadingSpinner'
import PublicRoute from './routes/PublicRoute'

export default function App() {
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [user, setUser] = useContext(UserContext)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const {me} = common
    const {data} = await me()
    if (data) {
      setUser(data)
    } else {
      setUser(null)
    }

    setIsPageLoading(false)
  }

  const {publicRoutes, privateRoutes} = routes
  // const context = useContext(TemplateDataContext)
  if (isPageLoading) return <LoadingSpinner />
  return (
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
      {user &&
        privateRoutes.map((route, i) => {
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
  )
}
