/**
 * Local persistence for leaderboard, player profile, and unlocks.
 * Uses localStorage — supported on webOS TV browsers.
 */

const LEADERBOARD_KEY = 'magic-remote-safari-leaderboard';
const PROFILE_KEY = 'magic-remote-safari-profile';
const UNLOCKS_KEY = 'magic-remote-safari-unlocks';
const MAX_LEADERBOARD_ENTRIES = 100;
const DEFAULT_PLAYER_NAME = 'Safari Explorer';

const safeParse = (value, fallback) => {
	try {
		return value ? JSON.parse(value) : fallback;
	} catch {
		return fallback;
	}
};

const readStorage = (key) => {
	if (typeof window === 'undefined' || !window.localStorage) return null;
	return window.localStorage.getItem(key);
};

const writeStorage = (key, value) => {
	if (typeof window === 'undefined' || !window.localStorage) return;
	window.localStorage.setItem(key, value);
};

/** Sort by percentage, then score, then earliest timestamp. */
export const sortLeaderboard = (entries) =>
	[...entries].sort((a, b) => {
		if (b.percentage !== a.percentage) return b.percentage - a.percentage;
		if (b.score !== a.score) return b.score - a.score;
		return a.timestamp - b.timestamp;
	});

export const getPlayerName = () => {
	const profile = safeParse(readStorage(PROFILE_KEY), {});
	return profile.playerName || DEFAULT_PLAYER_NAME;
};

export const setPlayerName = (playerName) => {
	const trimmed = playerName?.trim();
	if (!trimmed) return getPlayerName();

	const profile = safeParse(readStorage(PROFILE_KEY), {});
	profile.playerName = trimmed;
	writeStorage(PROFILE_KEY, JSON.stringify(profile));
	return trimmed;
};

export const getLeaderboard = () =>
	sortLeaderboard(safeParse(readStorage(LEADERBOARD_KEY), []));

export const getUnlockedCharacters = () =>
	safeParse(readStorage(UNLOCKS_KEY), []);

export const saveUnlockedCharacters = (characterIds) => {
	writeStorage(UNLOCKS_KEY, JSON.stringify(characterIds));
};

/**
 * Saves a completed round and returns the entry with its global rank.
 */
export const saveRoundScore = ({
	score,
	total,
	ageGroupId,
	habitatId,
	playerName = getPlayerName()
}) => {
	const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
	const entry = {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		playerName,
		score,
		total,
		percentage,
		ageGroupId,
		habitatId,
		timestamp: Date.now()
	};

	const board = [...getLeaderboard(), entry];
	const sorted = sortLeaderboard(board).slice(0, MAX_LEADERBOARD_ENTRIES);
	writeStorage(LEADERBOARD_KEY, JSON.stringify(sorted));

	const rank = sorted.findIndex((item) => item.id === entry.id) + 1;
	return {...entry, rank};
};

export const getRankLabel = (rank) => {
	if (rank === 1) return '🥇 1st';
	if (rank === 2) return '🥈 2nd';
	if (rank === 3) return '🥉 3rd';
	return `#${rank}`;
};

export const getRankMedal = (rank) => {
	if (rank === 1) return '🥇';
	if (rank === 2) return '🥈';
	if (rank === 3) return '🥉';
	return '🏅';
};

export const clearLeaderboard = () => {
	writeStorage(LEADERBOARD_KEY, JSON.stringify([]));
};
