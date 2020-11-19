import axios from 'axios'

export default async function query(url) {
  try {
    const res = await axios.get(`/api${url}`, {withCredentials: true})

    if (!res.data) throw new Error(res?.error?.text)

    return {...res?.data, total: res?.total}
  } catch (error) {
    return {error: error.message}
  }
}
