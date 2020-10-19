import axios from 'axios'

export default async function query(url) {
  try {
    const res = await axios.get(`/api${url}`)

    if (!res.data?.ok) throw new Error(res?.data?.error?.text)

    return {data: res?.data?.data, total: res?.data?.total}
  } catch (error) {
    return {error: error.message}
  }
}
