import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { clientOrigins } from './config.js'
import { registerDocs } from './docs.js'
import { errorHandler } from './middleware/error-handler.js'
import { accountRoutes } from './routes/account.js'
import { applicationsRoutes } from './routes/applications.js'
import { authRoutes } from './routes/auth.js'
import { companiesRoutes } from './routes/companies.js'
import { conversationsRoutes } from './routes/conversations.js'
import { cvAnalysisRoutes } from './routes/cv-analysis.js'
import { favoritesRoutes } from './routes/favorites.js'
import { healthRoutes } from './routes/health.js'
import { myOffersRoutes } from './routes/my-offers.js'
import { offersRoutes } from './routes/offers.js'

const app = new Hono()

app.use('*', cors({
	origin: (origin) => (clientOrigins.includes(origin) ? origin : undefined),
	credentials: true
}))

app.route('/account', accountRoutes)
app.route('/applications', applicationsRoutes)
app.route('/auth', authRoutes)
app.route('/companies', companiesRoutes)
app.route('/conversations', conversationsRoutes)
app.route('/cv-analysis', cvAnalysisRoutes)
app.route('/favorites', favoritesRoutes)
app.route('/health', healthRoutes)
app.route('/my-offers', myOffersRoutes)
app.route('/offers', offersRoutes)
registerDocs(app)

app.notFound((c) => c.json({ error: 'Not found' }, 404))

app.onError(errorHandler)

export default app
