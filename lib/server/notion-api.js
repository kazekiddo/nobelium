import { NotionAPI } from 'notion-client'

const { NOTION_ACCESS_TOKEN, NOTION_API_BASE_URL } = process.env

const client = new NotionAPI({
  apiBaseUrl: NOTION_API_BASE_URL || 'https://app.notion.com/api/v3',
  authToken: NOTION_ACCESS_TOKEN
})

function normalizeRecordMap (recordMap) {
  if (!recordMap || typeof recordMap !== 'object') return recordMap

  delete recordMap.__version__

  for (const table of Object.values(recordMap)) {
    if (!table || typeof table !== 'object') continue

    for (const [id, entry] of Object.entries(table)) {
      if (
        entry &&
        typeof entry === 'object' &&
        !('role' in entry) &&
        entry.value &&
        typeof entry.value === 'object' &&
        'role' in entry.value
      ) {
        table[id] = entry.value
      }
    }
  }

  return recordMap
}

const rawFetch = client.fetch.bind(client)
client.fetch = async (opts = {}) => {
  const res = await rawFetch({
    ...opts,
    headers: {
      'user-agent':
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      ...opts.headers
    }
  })

  if (res?.recordMap) normalizeRecordMap(res.recordMap)
  if (res?.recordMapWithRoles) normalizeRecordMap(res.recordMapWithRoles)

  return res
}

export default client
