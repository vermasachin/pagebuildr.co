import axios from 'axios'

export default async function mutation({method, url, data}) {
  try {
    const res = await axios({
      method,
      url: `/api${url}`,
      data,
    })
    if (!res.data?.ok) throw new Error(res?.data?.error?.text)
    return {data: res?.data?.data, total: res?.data?.total}
  } catch (error) {
    return {error: error.message}
  }
}
