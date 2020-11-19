import React, {useEffect, useRef, useState} from 'react'
import {auth} from '../shared/../../shared/api'
import googleImage from '../../assets/btn_google_signin_dark_normal_web@2x.png'
import {useHistory} from 'react-router-dom'

export default function SignupModal({show, onClose}) {
  const [googleURL, setGoogleURL] = useState(null)
  const history = useHistory()

  function useOutsideAlerter(ref) {
    useEffect(() => {
      /**
       * Alert if clicked on outside of element
       */
      function handleClickOutside(event) {
        if (ref.current && !ref.current.contains(event.target)) {
          onClose()
        }
      }

      // Bind the event listener
      document.addEventListener('mousedown', handleClickOutside)
      return () => {
        // Unbind the event listener on clean up
        document.removeEventListener('mousedown', handleClickOutside)
      }
    }, [ref])
  }

  const wrapperRef = useRef(null)
  useOutsideAlerter(wrapperRef)

  useEffect(() => {
    setupGoogle()
  }, [])

  const setupGoogle = async () => {
    const {getGoogleSigninURL} = auth

    const {url} = await getGoogleSigninURL()
    setGoogleURL(url)
  }

  const handleGoogleClick = () => {
    window.location = googleURL
  }
  return (
    <div className={`${!show && 'hidden'} fixed z-10 inset-0 overflow-y-auto`}>
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* <!--
      Background overlay, show/hide based on modal state.

      Entering: "ease-out duration-300"
        From: "opacity-0"
        To: "opacity-100"
      Leaving: "ease-in duration-200"
        From: "opacity-100"
        To: "opacity-0"
    --> */}
        <div className="fixed inset-0 transition-opacity">
          <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>

        {/* <!-- This element is to trick the browser into centering the modal contents. --> */}
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen"></span>
        <div
          ref={wrapperRef}
          className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-16 sm:align-middle sm:max-w-lg sm:w-full"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-headline"
        >
          <div className="text-center w-full bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <h3
              className="text-lg leading-6 font-medium text-gray-900"
              id="modal-headline"
            >
              Sign up
            </h3>
          </div>
          <div className="bg-gray-50 px-4 py-3 mb-6 flex justify-center">
            <input
              onClick={handleGoogleClick}
              type="image"
              src={googleImage}
              alt="Submit"
              width="200"
            ></input>
          </div>
        </div>
      </div>
    </div>
  )
}
