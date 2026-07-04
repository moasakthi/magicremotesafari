/**
 * Helpers for building and shuffling question objects.
 */

export const buildQuestion = (id, prompt, correctLabel, wrongLabels, reward, timerSeconds) => ({
	id,
	prompt,
	options: [
		{label: correctLabel, value: `${id}-correct`, correct: true},
		...wrongLabels.map((label, index) => ({
			label,
			value: `${id}-wrong-${index}`,
			correct: false
		}))
	],
	reward,
	...(timerSeconds ? {timerSeconds} : {})
});

export const shuffleQuestions = (questions) =>
	[...questions].sort(() => Math.random() - 0.5);

export const shuffleOptions = (question) => ({
	...question,
	options: [...question.options].sort(() => Math.random() - 0.5)
});
