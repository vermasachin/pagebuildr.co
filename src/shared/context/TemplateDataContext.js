import React, {useState} from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const TemplateDataContext = React.createContext([{}, () => {}, () => {}])

const initialValue = [
  {
    name: 'site',
    version: '1.0.0',
    template: 'template-beta-1',
    siteName: 'My Site',
    title: 'Poco - The best messaging app',
    description:
      'The best messaging app for your phone. Keep connected with your friends all the time. Send messages across platforms.',
    logo: '',
    subdomain: '',
    headingFont: '',
    textFont: '',
    primaryColor: '#9f7aea',
    buttonType: 'simple', // simple || shadow || round
    buttonTheme: 'light',
    free: true,
    id: '000',
  },
  {
    id: '123',
    name: 'hero',
    heading: 'The best messaging app for your phone',
    description:
      'Keep connected with your friends all the time. Send messages across platforms.',
    image: '',
    imageType: 'unDraw',
    button: 'Submit',
  },
  {
    id: '124',
    name: 'features',
    heading: 'Why customers prefer our app',
    data: [
      {
        id: 1,
        heading: 'Higher deliverability',
        description:
          'With our services, rates of delivery are higest in the industry. 99.95% messages get delivered within 300 milliseconds.',
        image: '',
        imageType: 'unDraw',
      },
      {
        id: 2,
        heading: 'Status receipts',
        description:
          'With sent receipts and read receipts, we make sure that you are up to date with the status of the individual messages.',
        image: '',
        imageType: 'unDraw',
      },
      {
        id: 3,
        heading: 'Group chats',
        description:
          'With sent receipts and read receipts, we make sure that you are up to date with the status of the individual messages.',
        image: '',
        imageType: 'unDraw',
      },
    ],
  },
  {
    id: '125',
    name: 'faqs',
    heading: 'FAQs',
    data: [
      {
        id: 1,
        question: 'Do you use encryption?',
        answer: 'Yes we use end to end encryption.',
      },
      {
        id: 2,
        question: 'Is your app available on iOS?',
        answer: 'Yes our app is available for both iOS and Android.',
      },
      {
        id: 3,
        question: 'What happens if my account is hacked?',
        answer: `We make it mandatory for the users to use 2FA, so it's not possible to hack into anyone's account.`,
      },
      {
        id: 4,
        question: 'Do you use encryption?',
        answer: 'Yes we use end to end encryption.',
      },
    ],
  },
  {
    id: '126',
    name: 'cta',
    heading: `Our app in on it's way!`,
    description:
      'Stay tuned to get more updates. Enter your email to get the app first.',
    button: 'Submit',
  },
  {
    id: '127',
    name: 'footer',
  },
]

const old = {
  data: {
    site: {
      version: '0.0.1',
      template: 'template-1',
      name: 'My Site',
      title: 'Poco - The best messaging app',
      description:
        'The best messaging app for your phone. Keep connected with your friends all the time. Send messages across platforms.',
      logo: '',
      subdomain: '',
      headingFont: '',
      textFont: '',
      primaryColor: '#9f7aea',
      buttonType: 'simple', // simple || shadow || round
      buttonTheme: 'light',
      free: true,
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
          image: '',
          imageType: 'unDraw',
        },
        {
          id: 2,
          heading: 'Status receipts',
          description:
            'With sent receipts and read receipts, we make sure that you are up to date with the status of the individual messages.',
          image: '',
          imageType: 'unDraw',
        },
        {
          id: 3,
          heading: 'Group chats',
          description:
            'With sent receipts and read receipts, we make sure that you are up to date with the status of the individual messages.',
          image: '',
          imageType: 'unDraw',
        },
      ],
    },
    faqs: {
      heading: 'FAQs',
      data: [
        {
          id: 1,
          question: 'Do you use encryption?',
          answer: 'Yes we use end to end encryption.',
        },
        {
          id: 2,
          question: 'Is your app available on iOS?',
          answer: 'Yes our app is available for both iOS and Android.',
        },
        {
          id: 3,
          question: 'What happens if my account is hacked?',
          answer: `We make it mandatory for the users to use 2FA, so it's not possible to hack into anyone's account.`,
        },
        {
          id: 4,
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

  const [templateData, setTemplateData, getLatestData] = useLocalStorage(
    'temporarySite',
    initialValue,
  )

  // const [templateData, setTemplateData] = useState(initialValue)

  return (
    <TemplateDataContext.Provider
      value={[templateData, setTemplateData, getLatestData]}
    >
      {children}
    </TemplateDataContext.Provider>
  )
}

export {TemplateDataContext, TemplateDataProvider}
