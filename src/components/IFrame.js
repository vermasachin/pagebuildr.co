import React, {useContext, useEffect, useState} from 'react'
import {createPortal} from 'react-dom'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'
import Preview from './Preview'

export const IFrame = ({children, head, ...props}) => {
  const [contentRef, setContentRef] = useState(null)
  const [templateData] = useContext(TemplateDataContext)

  const {site} = templateData

  const mountNode = contentRef?.contentWindow?.document?.body
  const headNode = contentRef?.contentDocument?.head

  // const node = document.getElementById('render')

  return (
    <iframe {...props} ref={setContentRef} id="render">
      {headNode && createPortal(head, headNode)}
      {headNode &&
        site?.framework === 'bootstrap-4' &&
        createPortal(
          <link
            href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;700&display=swap"
            rel="stylesheet"
          />,
          headNode,
        )}
      {mountNode && createPortal(<Preview />, mountNode)}
    </iframe>
  )
}
