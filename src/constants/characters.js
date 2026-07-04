/**
 * Unlockable safari guide characters — one per habitat.
 */
export const CHARACTERS = {
	jungle: {
		id: 'leo-lion',
		name: 'Leo the Lion',
		emoji: '🦁',
		tagline: 'King of the Jungle!',
		danceAnimation: 'danceBounce'
	},
	ocean: {
		id: 'dash-dolphin',
		name: 'Dash the Dolphin',
		emoji: '🐬',
		tagline: 'Ocean Explorer!',
		danceAnimation: 'danceWave'
	},
	space: {
		id: 'astro-fox',
		name: 'Astro Fox',
		emoji: '🦊',
		tagline: 'Stellar Navigator!',
		danceAnimation: 'danceFloat'
	}
};

export const getCharacterByHabitat = (habitatId) =>
	CHARACTERS[habitatId] ?? null;

export const getAllCharacters = () => Object.values(CHARACTERS);
