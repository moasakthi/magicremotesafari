import {useCallback, useState} from 'react';

import {getCharacterByHabitat} from '../constants/characters';
import {getQuestionsForRound} from '../constants/questions';
import {
	getUnlockedCharacters,
	saveRoundScore,
	saveUnlockedCharacters
} from '../utils/scoreStorage';

const createInitialState = () => ({
	screen: 'home',
	ageGroupId: null,
	habitatId: null,
	questions: [],
	currentIndex: 0,
	score: 0,
	unlockedCharacters: getUnlockedCharacters(),
	showReward: false,
	lastReward: null,
	lastUnlockedCharacter: null,
	roundComplete: false,
	lastRoundResult: null
});

/**
 * Manages global game navigation, progress, and local score persistence.
 */
const useGameState = () => {
	const [state, setState] = useState(createInitialState);

	const goHome = useCallback(() => {
		setState((prev) => ({
			...createInitialState(),
			unlockedCharacters: prev.unlockedCharacters
		}));
	}, []);

	const openScoreboard = useCallback(() => {
		setState((prev) => ({...prev, screen: 'scoreboard'}));
	}, []);

	const startPlay = useCallback(() => {
		setState((prev) => ({...prev, screen: 'age-select', lastRoundResult: null}));
	}, []);

	const selectAgeGroup = useCallback((ageGroupId) => {
		setState((prev) => ({...prev, ageGroupId, screen: 'habitat-select'}));
	}, []);

	const selectHabitat = useCallback((habitatId) => {
		setState((prev) => {
			const questions = getQuestionsForRound(prev.ageGroupId, habitatId);
			return {
				...prev,
				habitatId,
				questions,
				currentIndex: 0,
				score: 0,
				showReward: false,
				lastReward: null,
				lastUnlockedCharacter: null,
				lastRoundResult: null,
				screen: questions.length > 0 ? 'game' : 'habitat-select'
			};
		});
	}, []);

	const answerQuestion = useCallback((isCorrect) => {
		setState((prev) => {
			const currentQuestion = prev.questions[prev.currentIndex];
			if (!isCorrect) {
				return prev;
			}

			const isLastQuestion = prev.currentIndex + 1 >= prev.questions.length;
			const nextIndex = isLastQuestion ? prev.currentIndex : prev.currentIndex + 1;
			const character = getCharacterByHabitat(prev.habitatId);
			const alreadyUnlocked = character
				? prev.unlockedCharacters.includes(character.id)
				: true;

			const newUnlocks = isLastQuestion && character && !alreadyUnlocked
				? [...prev.unlockedCharacters, character.id]
				: prev.unlockedCharacters;

			if (newUnlocks !== prev.unlockedCharacters) {
				saveUnlockedCharacters(newUnlocks);
			}

			return {
				...prev,
				score: prev.score + 1,
				showReward: true,
				lastReward: currentQuestion?.reward ?? '🎉 Great job!',
				lastUnlockedCharacter: isLastQuestion ? character : null,
				unlockedCharacters: newUnlocks,
				currentIndex: nextIndex,
				roundComplete: isLastQuestion
			};
		});
	}, []);

	const dismissReward = useCallback(() => {
		setState((prev) => {
			if (prev.roundComplete) {
				const result = saveRoundScore({
					score: prev.score,
					total: prev.questions.length,
					ageGroupId: prev.ageGroupId,
					habitatId: prev.habitatId
				});

				return {
					...prev,
					showReward: false,
					lastReward: null,
					lastUnlockedCharacter: null,
					roundComplete: false,
					lastRoundResult: result,
					screen: 'score-summary'
				};
			}

			return {
				...prev,
				showReward: false,
				lastReward: null,
				lastUnlockedCharacter: null
			};
		});
	}, []);

	return {
		state,
		goHome,
		openScoreboard,
		startPlay,
		selectAgeGroup,
		selectHabitat,
		answerQuestion,
		dismissReward
	};
};

export default useGameState;
