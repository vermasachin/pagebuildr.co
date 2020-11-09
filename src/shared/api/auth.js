import {get, post} from './sendRequest'

const getGoogleSigninURL = data => get({url: '/users/google/url'})

export default {getGoogleSigninURL}
