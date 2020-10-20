const template1 = `
/*Framework*/

body {
  font-family: 'Poppins', sans-serif;
  color: #4d4d4d;
  background-color: #ffffff;
  white-space: break-spaces;
}

h1,
h2,
h3,
h4,
h5,
h6,
p {
  margin: 0;
}

p {
  line-height: 1.625;
}

section {
  padding: 4rem 0;
}

.text-center {
  text-align: center;
}

input {
  border: 1px solid #e6e6e6;
  border-radius: 4px;
  padding: 10px 14px;
}

button {
  cursor: pointer;
  border: none;
  color: white;
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: bold;
}

img {
  max-width: 100%;
}

.container {
  width: 100%;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
}

.row {
  display: -ms-flexbox;
  display: flex;
  -ms-flex-wrap: wrap;
  flex-wrap: wrap;
  margin-right: -15px;
  margin-left: -15px;
  flex-direction: row;
}

.col {
  -ms-flex-preferred-size: 0;
  flex-basis: 100%;
  -ms-flex-positive: 1;
  flex-grow: 1;
  padding: 36px;
  max-width: 100%;
}

.p-0 {
  padding: 0
}

.col-half {
  -ms-flex-preferred-size: 0;
  flex-basis: 100%;
  -ms-flex-positive: 1;
  flex-grow: 1;
  padding: 36px;
  max-width: 100%;
}

@media (min-width: 576px) {
  .container {
    max-width: 540px;
  }
}

@media (min-width: 768px) {
  .container {
    max-width: 720px;
  }

  .col-half {
    max-width: 50%;
    flex-basis: 0;
    padding: 48px;
  }
}

@media (min-width: 992px) {
  .container {
    max-width: 960px;
  }
}

@media (min-width: 1200px) {
  .container {
    max-width: 1140px;
  }
}

@media (min-width: 1600px) {
  .container {
    max-width: 1200px;
  }
}
#header {
  padding: 12px 0;
}

.header__logo {
  font-weight: 600;
  font-size: 26px;
  text-decoration: none;
  color: #4d4d4d;
}

.d-flex {
  display: flex;
}

.justify-content-center {
  justify-content: center;
}

.justify-content-between {
  justify-content: space-between;
}

.align-items {
  align-items: center;
}

/* Template */
/*Hero */
.hero {
  align-items: center;
}

.hero .heading {
  font-weight: 600;
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero .subheading {
  font-size: 1.25rem;
  margin-bottom: 2rem;
}

.hero input,
.hero button {
  margin: 8px;
}

@media (min-width: 768px) {
  .hero {
    min-height: 75vh;
  }
}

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
}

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

/* CTA */
.cta {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.cta h2 {
  font-size: 1.875rem;
  margin-bottom: 1rem;
}

.cta input,
.cta button {
  margin: 8px;
}

.footer {
  background-color: #4d4d4d;
  padding: 3rem;
}

.footer p {
  color: #ffffff;
  text-align: center;
}

.built-on-pagebuildr {
  position: fixed !important;
  bottom: 12px !important;
  right: 10px !important;
  padding: 7px 10px !important;
  border-radius: 4px !important;
  z-index: 100000000000 !important;
  color: white !important;
  background-color: #8250e6 !important;
  letter-spacing: .5px !important;
  font-size: 14px !important;
  text-decoration: none !important;
  box-shadow: 0px 0px 18px 0 rgba(0,0,0,.33) !important;
}
`

export default template1
