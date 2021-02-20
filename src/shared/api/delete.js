import axios from 'axios'

export default async function del(url) {
  try {
    const res = await axios.delete(`/api${url}`, {withCredentials: true})

    if (!res.data) throw new Error(res?.error?.text)

    return {...res?.data, total: res?.total}
  } catch (error) {
    return {error: error.message}
  }
}
