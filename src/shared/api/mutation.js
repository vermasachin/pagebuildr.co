import axios from 'axios'

export default async function mutation({method, url, data}) {
  console.log('213231321313213', data)
  try {
    const res = await axios({
      method,
      url: `http://192.168.1.11:3000/api${url}`,
      data,
    })
    if (res?.error) throw new Error(res?.error)

    return {data: res?.data?.data, total: res?.data?.total}
  } catch (error) {
    return {error: error.message}
  }
}
