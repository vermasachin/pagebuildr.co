import React from 'react'

export default function Test() {
  return (
    <>
      <Dropdown>
        <Dropdown.Toggle id="dropdown-basic">
          <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Button
          </button>
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
          <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
          <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </>
  )
}

const Dropdown = ({children}) => {
  return <>{children}</>
}

Dropdown.Toggle = Toggle
Dropdown.Menu = Menu
Dropdown.Item = Item

const Toggle = ({children}) => {
  return <>{children}</>
}

const Menu = ({children}) => {
  return <>{children}</>
}

const Item = () => ({children}) => {
  return <>{children}</>
}
