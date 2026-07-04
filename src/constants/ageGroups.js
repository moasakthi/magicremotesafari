/**
 * Age group definitions aligned with BRD target audiences.
 */
export const AGE_GROUPS = [
	{
		id: 'preschool',
		label: 'Preschool',
		ageRange: 'Ages 3-5',
		description: 'Colors, shapes & animal sounds',
		emoji: '🎨',
		theme: 'preschool',
		accentColor: '#ff6b9d'
	},
	{
		id: 'early-elementary',
		label: 'Early Elementary',
		ageRange: 'Ages 6-8',
		description: 'Reading & simple math',
		emoji: '📚',
		theme: 'elementary',
		accentColor: '#4ecdc4'
	},
	{
		id: 'upper-elementary',
		label: 'Ages 9-10',
		ageRange: 'Ages 9-10',
		description: 'Multiplication, geography & timers',
		emoji: '🧠',
		theme: 'advanced',
		accentColor: '#a78bfa'
	}
];

export const getAgeGroupById = (id) =>
	AGE_GROUPS.find((group) => group.id === id) ?? null;
