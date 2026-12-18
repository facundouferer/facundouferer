interface ImportMetaEnv {
	/** Supabase project URL. Optional: without it the site has no login. */
	readonly PUBLIC_SUPABASE_URL?: string;
	/** Supabase publishable (anon) key. Safe in the browser: RLS protects the data. */
	readonly PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
