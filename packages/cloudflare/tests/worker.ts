import { defineContract, response, route } from '@hulla/api'
import { defineServer } from '@hulla/api/server'
import { cloudflareAdapter } from '../dist/index'

const contract = defineContract({
  routes: { health: route.get('/health', { responses: { 200: response.json<string>() } }) },
})
const adapter = cloudflareAdapter<{ region: string }>()
const server = defineServer(contract, {
  context: adapter.context(({ env }) => ({ region: env.region })),
})
export default {
  fetch: adapter.mount(
    server.implement({
      health: ({ context, response }) => response(200, context.region),
    })
  ),
}
