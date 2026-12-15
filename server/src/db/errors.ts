import { DrizzleQueryError } from 'drizzle-orm'
import { DatabaseError } from 'pg'

export function isUniqueEmailViolation(error: unknown): boolean {
	const cause = error instanceof DrizzleQueryError ? error.cause : error
	return cause instanceof DatabaseError && cause.code === '23505' && cause.constraint === 'users_email_unique'
}
