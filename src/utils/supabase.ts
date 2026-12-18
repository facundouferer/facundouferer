// Browser-only Supabase client. Returns null when the site was built without
// the PUBLIC_SUPABASE_* variables, so every caller degrades to the old,
// login-free behaviour instead of failing.

//
// The SDK is imported lazily: the header runs on every page, and pages should
// not download it unless login is configured.

import type { SupabaseClient } from '@supabase/supabase-js';

let clientPromise: Promise<SupabaseClient | null> | undefined;

export function getSupabase(): Promise<SupabaseClient | null> {
	if (clientPromise) return clientPromise;

	const url = import.meta.env.PUBLIC_SUPABASE_URL;
	const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;
	clientPromise =
		url && key
			? import('@supabase/supabase-js').then(({ createClient }) => createClient(url, key))
			: Promise.resolve(null);
	return clientPromise;
}

export async function getCurrentUserId(supabase: SupabaseClient): Promise<string | null> {
	const { data, error } = await supabase.auth.getSession();
	if (error) return null;
	return data.session?.user.id ?? null;
}

export async function signInWithGitHub(supabase: SupabaseClient): Promise<void> {
	const { error } = await supabase.auth.signInWithOAuth({
		provider: 'github',
		options: { redirectTo: window.location.href },
	});
	if (error) throw error;
}

export async function signOut(supabase: SupabaseClient): Promise<void> {
	const { error } = await supabase.auth.signOut();
	if (error) throw error;
}
