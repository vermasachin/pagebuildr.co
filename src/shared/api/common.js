import {get, post} from './sendRequest'

const getEnums = () => get({url: '/enums'})
const syncWebsite = data => post({url: '/sites/site', data})
const me = data => get({url: '/me'})

export default {me, getEnums, syncWebsite}
