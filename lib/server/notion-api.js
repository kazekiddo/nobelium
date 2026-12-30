import { NotionAPI } from 'notion-client'

const { NOTION_ACCESS_TOKEN, NOTION_API_BASE_URL } = process.env

const client = new NotionAPI({
  apiBaseUrl: NOTION_API_BASE_URL || 'https://app.notion.com/api/v3',
  authToken: NOTION_ACCESS_TOKEN
})

const rawFetch = client.fetch.bind(client)
client.fetch = (opts = {}) =>
  rawFetch({
    ...opts,
    headers: {
      'user-agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      ...opts.headers
    }
  })

export default client
