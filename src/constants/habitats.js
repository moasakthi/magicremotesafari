/**
 * Safari habitat themes with visual styling tokens.
 */
export const HABITATS = [
	{
		id: 'jungle',
		label: 'Jungle',
		emoji: '🌴',
		description: 'Find animals in the wild!',
		theme: 'jungle',
		accentColor: '#52b788',
		decor: 'leaves'
	},
	{
		id: 'ocean',
		label: 'Ocean',
		emoji: '🌊',
		description: 'Dive deep and discover sea life!',
		theme: 'ocean',
		accentColor: '#00b4d8',
		decor: 'bubbles'
	},
	{
		id: 'space',
		label: 'Space',
		emoji: '🚀',
		description: 'Explore planets and stars!',
		theme: 'space',
		accentColor: '#c77dff',
		decor: 'stars'
	}
];

export const getHabitatById = (id) =>
	HABITATS.find((habitat) => habitat.id === id) ?? null;
