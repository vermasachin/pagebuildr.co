import {postcss} from 'autoprefixer'
import {get, post} from './sendRequest'

const saveSite = data => post({url: '/sites/site', data})
const getSite = id => get({url: `/sites/site/${id}`})
const publishSite = ({id, html}) =>
  post({url: `/sites/site/${id}/publish`, data: {html: html}})

export default {saveSite, getSite, publishSite}
