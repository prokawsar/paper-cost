import { redirect } from '@sveltejs/kit'

// Login disabled — auth removed
export const load = () => {
	redirect(303, '/')
}

// export const actions: Actions = {
// 	login: async ({ request, locals: { supabase } }) => {
// 		const formData = await request.formData()
// 		const email = formData.get('email') as string
// 		const password = formData.get('password') as string
//
// 		const { error } = await supabase.auth.signInWithPassword({ email, password })
// 		if (error) {
// 			return fail(400, { email, message: error.message, code: error.code })
// 		} else {
// 			redirect(303, '/')
// 		}
// 	}
// }
