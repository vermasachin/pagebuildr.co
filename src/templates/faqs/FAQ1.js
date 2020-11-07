import React from 'react'

export default function FAQ1({faqs, handleClick}) {
  return (
    <section id="faqs" className="faqs" onClick={e => handleClick(e, 'faqs')}>
      <div>
        <h2>{faqs?.heading}</h2>
        {faqs?.data &&
          faqs.data.map(faq => {
            return (
              <div className="faq" key={faq.id}>
                <p className="question">{faq.question}</p>
                <p className="answer">{faq.answer}</p>
              </div>
            )
          })}
      </div>
    </section>
  )
}

FAQ1.css = `
/* FAQs */

.faqs {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.faqs > div {
  max-width: 720px;
}

.faqs h2 {
  font-size: 1.25rem;
  text-align: center;
  margin-bottom: 2rem;
}

.faq {
  margin-bottom: 1rem;
}

.faq .question {
  font-weight: bold;
}
`
