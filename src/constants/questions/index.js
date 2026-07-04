import preschoolJungle from './banks/preschool_jungle';
import preschoolOcean from './banks/preschool_ocean';
import preschoolSpace from './banks/preschool_space';
import earlyelementaryJungle from './banks/earlyelementary_jungle';
import earlyelementaryOcean from './banks/earlyelementary_ocean';
import earlyelementarySpace from './banks/earlyelementary_space';
import upperelementaryJungle from './banks/upperelementary_jungle';
import upperelementaryOcean from './banks/upperelementary_ocean';
import upperelementarySpace from './banks/upperelementary_space';
import {shuffleOptions, shuffleQuestions} from './helpers';

/** 15 questions per age group × habitat combination. */
export const QUESTIONS = {
	preschool: {
		jungle: preschoolJungle,
		ocean: preschoolOcean,
		space: preschoolSpace
	},
	'early-elementary': {
		jungle: earlyelementaryJungle,
		ocean: earlyelementaryOcean,
		space: earlyelementarySpace
	},
	'upper-elementary': {
		jungle: upperelementaryJungle,
		ocean: upperelementaryOcean,
		space: upperelementarySpace
	}
};

export const QUESTIONS_PER_ROUND = 15;

/** Returns all 15 questions shuffled for a round. */
export const getQuestionsForRound = (ageGroupId, habitatId) => {
	const habitatQuestions = QUESTIONS[ageGroupId]?.[habitatId];
	if (!habitatQuestions?.length) return [];

	return shuffleQuestions(habitatQuestions.map(shuffleOptions));
};
