import {get} from './sendRequest'

const getEnums = () => get({url: '/enums'})

export default {getEnums}
