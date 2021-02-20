import React from 'react'
import ReactDOM from 'react-dom'
import {BrowserRouter as Router} from 'react-router-dom'
import App from './components/App'
import './assets/main.css'
import {TemplateDataProvider} from './shared/context/TemplateDataContext'
import {UserProvider} from './shared/context/UserContext'

ReactDOM.render(
  <UserProvider>
    <TemplateDataProvider>
      <Router>
        <App />
      </Router>
    </TemplateDataProvider>
  </UserProvider>,
  document.getElementById('app'),
)
