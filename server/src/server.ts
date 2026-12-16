import { serve } from '@hono/node-server'
import type { Server } from 'node:http'
import { attachConversationsSocket } from './conversations/socket.js'
import app from './index.js'
import { ensureBucket } from './storage/s3.js'

try {
	await ensureBucket()
} catch (error) {
	console.error('Could not prepare the S3 bucket', error)
	process.exit(1)
}

const port = Number(process.env.PORT ?? 4000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
	throw new Error('PORT must be an integer between 1 and 65535')
}

const server = serve({ fetch: app.fetch, port }, ({ port }) => {
	console.log(`API listening on http://localhost:${port}`)
})

server.on('error', (error) => {
	console.error(error)
	process.exit(1)
})

const closeSockets = attachConversationsSocket(server as Server)

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
	process.once(signal, () => {
		closeSockets()
		if ('closeAllConnections' in server) server.closeAllConnections()
		server.close((error) => {
			if (error) console.error(error)
			process.exit(error ? 1 : 0)
		})
	})
}
