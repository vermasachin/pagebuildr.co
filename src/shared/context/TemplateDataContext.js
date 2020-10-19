import React, {useState} from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const TemplateDataContext = React.createContext([{}, () => {}])

const initialValue = {
  site: {
    version: '0.0.1',
    template: 'template-1',
    name: 'My Site',
    title: '',
    description: '',
    logo: '',
    subdomain: '',
    headingFont: '',
    textFont: '',
    primaryColor: '#7661ee',
    buttonType: 'simple', // simple || shadow || round
    buttonTheme: 'light',
  },

  hero: {
    heading: 'The best messaging app for your phone',
    description:
      'Keep connected with your friends all the time. Send messages across platforms.',
    image: '',
    imageType: 'unDraw',
    button: 'Submit',
  },
  features: {
    heading: 'Why customers prefer our app',
    data: [
      {
        id: 1,
        heading: 'Higher deliverability',
        description:
          'With our services, rates of delivery are higest in the industry. 99.95% messages get delivered within 300 milliseconds.',
        image: 'https://svgur.com/i/QQ3.svg',
      },
      {
        id: 2,
        heading: 'Status receipts',
        description:
          'With sent receipts and read receipts, we make sure that you are up to date with the status of the individual messages.',
        image: 'https://svgur.com/i/QR1.svg',
      },
      {
        id: 3,
        heading: 'Group chats',
        description:
          'With sent receipts and read receipts, we make sure that you are up to date with the status of the individual messages.',
        image: 'https://svgur.com/i/QPL.svg',
      },
    ],
  },
  faqs: {
    title: 'FAQs',
    data: [
      {
        question: 'Do you use encryption?',
        answer: 'Yes we use end to end encryption.',
      },
      {
        question: 'Is your app available on iOS?',
        answer: 'Yes our app is available for both iOS and Android.',
      },
      {
        question: 'What happens if my account is hacked?',
        answer: `We make it mandatory for the users to use 2FA, so it's not possible to hack into anyone's account.`,
      },
      {
        question: 'Do you use encryption?',
        answer: 'Yes we use end to end encryption.',
      },
    ],
  },
  cta: {
    heading: `Our app in on it's way!`,
    description:
      'Stay tuned to get more updates. Enter your email to get the app first.',
    button: 'Submit',
  },
}

const TemplateDataProvider = ({children}) => {
  // const initialValue = {
  //   site: {
  //     version: '0.0.1',
  //     framework: 'bootstrap-4',
  //   },
  //   heroTitle: 'Hey this is your page!',
  //   heroText: 'This is sample text.',
  // }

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
