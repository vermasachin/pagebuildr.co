import React, {useContext, useEffect, useState} from 'react'
import {createPortal} from 'react-dom'
import Preview from './Preview'

export const IFrame = ({handleClick, children, head, ...props}) => {
  const [contentRef, setContentRef] = useState(null)

  const mountNode = contentRef?.contentWindow?.document?.body
  const headNode = contentRef?.contentDocument?.head

  return (
    <iframe {...props} ref={setContentRef} id="render">
      {headNode && createPortal(head, headNode)}
      {headNode &&
        createPortal(
          <>
            <meta charSet="utf-8" />
            <meta
              name="viewport"
              content="minimum-scale=1, initial-scale=1, width=device-width"
            />
            <link
              href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
              rel="stylesheet"
            />
            <link
              rel="stylesheet"
              href="https://cdnjs.cloudflare.com/ajax/libs/normalize/8.0.1/normalize.min.css"
            ></link>
          </>,
          headNode,
        )}
      {mountNode &&
        createPortal(<Preview handleClick={handleClick} />, mountNode)}
    </iframe>
  )
}
