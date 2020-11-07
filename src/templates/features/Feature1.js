import React from 'react'

export default function Feature1({handleClick, site, features, action}) {
  return (
    <section
      id="features"
      className="features"
      onClick={e => handleClick(e, 'features')}
    >
      <h2 className="heading text-center">{features?.heading}</h2>
      {features?.data &&
        features.data.map((feature, index) => {
          if (index % 2 === 0) {
            return (
              <div className="feature row" key={feature.id}>
                <div className="col-half">
                  <h2 className="heading">{feature?.heading}</h2>
                  <p className="subheading">{feature?.description}</p>
                </div>
                <div className="col-half">
                  {feature?.imageType === 'unDraw' && (
                    <img src={`/static/images/undraw/${feature?.image}`} />
                  )}
                  {feature?.imageType === 'url' && <img src={feature?.image} />}
                </div>
              </div>
            )
          } else {
            return (
              <div className="feature row" key={feature.id}>
                <div className="col-half">
                  {feature?.imageType === 'unDraw' && (
                    <img src={`/static/images/undraw/${feature?.image}`} />
                  )}
                  {feature?.imageType === 'url' && <img src={feature?.image} />}
                </div>
                <div className="col-half">
                  <h2 className="heading">{feature?.heading}</h2>
                  <p className="subheading">{feature?.description}</p>
                </div>
              </div>
            )
          }
        })}
    </section>
  )
}

Feature1.css = `
/* Features */
.feature {
  align-items: center;
  display: flex;
}

/* Odd features must be reversed using flex */

.features .heading {
  font-size: 2.25rem;
  margin-bottom: 4rem;
}

.feature .heading {
  font-size: 1.875rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.feature .subheading {
  font-size: 1.125rem;
}

.feature:nth-child(2n) {
  flex-direction: column-reverse;
}

@media (min-width: 768px) {
  .feature:nth-child(2n) {
    flex-direction: row;
  }
}`
