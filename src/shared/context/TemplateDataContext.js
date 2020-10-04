import React, {useState} from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const TemplateDataContext = React.createContext([{}, () => {}])

const TemplateDataProvider = ({children}) => {
  const initialValue = {
    site: {
      version: '0.0.1',
      framework: 'bootstrap-4',
    },
    heroTitle: 'Hey this is your page!',
    heroText: 'This is sample text.',
  }

  const [templateData, setTemplateData] = useLocalStorage(
    'temporarySite',
    initialValue,
  )

  // const [templateData, setTemplateData] = useState(initialValue)

  return (
    <TemplateDataContext.Provider value={[templateData, setTemplateData]}>
      {children}
    </TemplateDataContext.Provider>
  )
}

export {TemplateDataContext, TemplateDataProvider}
