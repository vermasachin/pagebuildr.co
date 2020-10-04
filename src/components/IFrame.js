import React, {useContext, useState} from 'react'
import {createPortal} from 'react-dom'
import {TemplateDataContext} from '../shared/context/TemplateDataContext'

export const IFrame = ({children, head, ...props}) => {
  const [contentRef, setContentRef] = useState(null)
  const [templateData] = useContext(TemplateDataContext)

  const {site} = templateData

  const mountNode = contentRef?.contentWindow?.document?.body
  const headNode = contentRef?.contentDocument?.head

  return (
    <iframe {...props} ref={setContentRef}>
      {headNode && createPortal(head, headNode)}
      {headNode &&
        site?.framework === 'bootstrap-4' &&
        createPortal(
          <link
            rel="stylesheet"
            href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css"
            integrity="sha384-JcKb8q3iqJ61gNV9KGb8thSsNjpSL0n8PARn9HuZOnIxN0hoP+VmmDGMN5t9UJ0Z"
            crossOrigin="anonymous"
          />,
          headNode,
        )}
      {mountNode && createPortal(children, mountNode)}
    </iframe>
  )
}
