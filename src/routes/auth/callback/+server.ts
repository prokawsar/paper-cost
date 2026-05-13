import type { RequestHandler } from '@sveltejs/kit'
import { redirect } from '@sveltejs/kit'

// Auth callback disabled — auth removed
export const GET: RequestHandler = async () => {
	throw redirect(303, '/')
}
