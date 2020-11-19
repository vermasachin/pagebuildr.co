import axios from 'axios'

export default async function mutation({method, url, data}) {
  try {
    const res = await axios(
      {
        method,
        url: `/api${url}`,
        data,
      },
      {withCredentials: true},
    )
    if (res?.error) throw new Error(res?.error)

    return {data: res?.data?.data, total: res?.data?.total}
  } catch (error) {
    return {error: error.message}
  }
}
