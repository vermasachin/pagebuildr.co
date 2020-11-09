import {get, post} from './sendRequest'

const getGoogleSigninURL = data => get({url: '/google/url'})

export default {getGoogleSigninURL}
