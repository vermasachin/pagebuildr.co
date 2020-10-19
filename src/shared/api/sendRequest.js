import query from './query'
import mutation from './mutation'
import fileUpload from './upload'

export const get = ({url}) => query(url)
export const post = ({url, data}) => mutation({method: 'post', url, data})
export const upload = ({url, data}) => fileUpload({method: 'post', url, data})
//   put: (...args) => useMutation("put", ...args),
//   patch: (...args) => useMutation("patch", ...args),
//   delete: (...args) => useMutation("delete", ...args),
