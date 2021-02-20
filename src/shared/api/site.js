import {postcss} from 'autoprefixer'
import {get, post, del} from './sendRequest'

const saveSite = data => post({url: '/sites/site', data})
const getSite = id => get({url: `/sites/site/${id}`})
const deleteSite = id => del({url: `/sites/site/${id}`})
const getAllSites = () => get({url: `/sites/sites`})
const publishSite = ({id, html}) =>
  post({url: `/sites/site/${id}/publish`, data: {html: html}})

export default {saveSite, getSite, getAllSites, publishSite, deleteSite}
