import {useState} from 'react'

// Hook
export default function useLocalStorage(key, initialValue) {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Get from local storage by key
      const item = window.localStorage.getItem(key)
      // Parse stored json or if none return initialValue

      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      // If error also return initialValue
      console.log(error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that ...
  // ... persists the new value to localStorage.
  const setValue = value => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value
      // Save state
      // setStoredValue(valueToStore)
      // Save to local storage

      window.localStorage.setItem(key, JSON.stringify(valueToStore))

      return setStoredValue(valueToStore)
    } catch (error) {
      // A more advanced implementation would handle the error case
      console.log(error)
    }
  }

  const item = window.localStorage.getItem(key)

  const getLatestData = () => {
    console.log('local', key)
    console.log('local2', window.localStorage.getItem(key))
    return JSON.parse(window.localStorage.getItem(key)) || initialValue
  }

  //
  if (item && JSON.parse(item)?.site?.version !== initialValue?.site?.version) {
    console.warn('Version mismatch, clearing data')

    window.localStorage.setItem(key, JSON.stringify(initialValue))
    location.reload() // hack for reloading window when I make a change in template from the backend and some data from old template already exists in client's local storage
  }

  return [storedValue, setValue, getLatestData]
}
