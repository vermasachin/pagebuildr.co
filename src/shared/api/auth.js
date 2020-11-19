import {get, post} from './sendRequest'

const getGoogleSigninURL = () => get({url: '/users/google/url'})
const logout = () => get({url: '/logout'})

export default {getGoogleSigninURL, logout}
