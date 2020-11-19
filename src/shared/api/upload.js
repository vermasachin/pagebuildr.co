import axios from 'axios'

export default async function upload({method, url, data}) {
  try {
    const file = new FormData()
    file.append('filename', data)

    const res = await axios(
      {
        method,
        url: `/api${url}`,
        data: file,
      },
      {withCredentials: true},
    )
    if (!res.data?.ok) throw new Error(res?.data?.error?.text)
    return {data: res?.data?.data}
  } catch (error) {
    return {error: error.message}
  }
}
