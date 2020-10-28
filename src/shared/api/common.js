import {get, post} from './sendRequest'

const getEnums = () => get({url: '/enums'})
const syncWebsite = data => post({url: '/sites/site', data})

export default {getEnums, syncWebsite}
