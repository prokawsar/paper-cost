import { redirect } from '@sveltejs/kit'

// History disabled — saving removed
export const load = () => {
	redirect(303, '/')
}
