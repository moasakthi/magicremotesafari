/**
 * Centralized environment configuration.
 * Secrets and optional URLs are loaded from .env at build time.
 */
const env = {
	audioBaseUrl: process.env.REACT_APP_AUDIO_BASE_URL || '',
	appTitle: 'Magic Remote Safari',
	// TV overscan safe zone padding (10-foot UI guideline)
	safeZonePadding: '5vmin'
};

export default env;
