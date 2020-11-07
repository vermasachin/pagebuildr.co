import React from 'react'

export default function Footer1({footer, site, handleClick}) {
  return (
    <footer id="footer" className="footer">
      <p>&copy; 2020 All Rights Reserved</p>
    </footer>
  )
}

Footer1.css = `

.footer {
    padding: 3rem;
  }
  
  .footer p {
    text-align: center;
  }
`
