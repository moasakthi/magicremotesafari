import {useCallback, useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import BodyText from '@enact/sandstone/BodyText';
import Heading from '@enact/sandstone/Heading';
import {Panel, Header} from '@enact/sandstone/Panels';

import AnswerOption from '../../components/AnswerOption';
import FloatingDecor from '../../components/FloatingDecor';
import GameProgress from '../../components/GameProgress';
import MascotGuide from '../../components/MascotGuide';
import RewardOverlay from '../../components/RewardOverlay';
import SafeZone from '../../components/SafeZone';
import SceneBackground, {usePromptSpeech} from '../../components/SceneBackground';
import {getCharacterByHabitat} from '../../constants/characters';
import {getHabitatById} from '../../constants/habitats';
import {playError, playSuccess} from '../../utils/audioPlayer';

import css from './GameView.module.less';

/**
 * Single question round with audio, wrong-answer feedback, and speech prompts.
 */
const QuestionRound = ({
	question,
	showReward,
	lastReward,
	unlockedCharacter,
	isRoundComplete,
	habitatId,
	onAnswer,
	onDismissReward
}) => {
	const [timeLeft, setTimeLeft] = useState(question.timerSeconds ?? null);
	const [answered, setAnswered] = useState(false);
	const [wrongValue, setWrongValue] = useState(null);
	const [tryAgainVisible, setTryAgainVisible] = useState(false);

	const habitat = getHabitatById(habitatId);
	const mascot = getCharacterByHabitat(habitatId);

	usePromptSpeech(question.prompt, !showReward);

	useEffect(() => {
		if (timeLeft === null || answered || showReward) return undefined;
		if (timeLeft <= 0) return undefined;

		const timer = setInterval(() => {
			setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
		}, 1000);

		return () => clearInterval(timer);
	}, [timeLeft, answered, showReward]);

	const handleSelect = useCallback((option) => {
		if (answered || showReward) return;

		if (option.correct) {
			setAnswered(true);
			playSuccess();
			onAnswer(true);
		} else {
			setWrongValue(option.value);
			setTryAgainVisible(true);
			playError();
			setTimeout(() => {
				setWrongValue(null);
				setTryAgainVisible(false);
			}, 800);
		}
	}, [answered, showReward, onAnswer]);

	const handleOptionSelect = useCallback((ev) => {
		const value = ev.currentTarget.getAttribute('data-value');
		const isCorrect = ev.currentTarget.getAttribute('data-correct') === 'true';
		handleSelect({value, correct: isCorrect});
	}, [handleSelect]);

	return (
		<>
			<div className={css.mascotRow}>
				<MascotGuide
					animate={showReward}
					danceAnimation={mascot?.danceAnimation}
					emoji={mascot?.emoji || habitat?.emoji || '🦒'}
					message={question.prompt}
					size="small"
				/>
			</div>

			{timeLeft !== null && (
				<BodyText className={`${css.timer} ${timeLeft <= 5 ? css.timerUrgent : ''}`}>
					⏱️ {timeLeft}s
				</BodyText>
			)}

			{tryAgainVisible && (
				<BodyText className={css.tryAgain}>Try again! You can do it!</BodyText>
			)}

			<Heading className={css.prompt} size="large">
				{question.prompt}
			</Heading>

			<div className={css.optionsGrid}>
				{question.options.map((option, index) => (
					<AnswerOption
						key={option.value}
						data-correct={String(option.correct)}
						data-value={option.value}
						index={index}
						isWrong={wrongValue === option.value}
						label={option.label}
						onSelect={handleOptionSelect}
					/>
				))}
			</div>

			<RewardOverlay
				isRoundComplete={isRoundComplete}
				message={lastReward}
				onDismiss={onDismissReward}
				unlockedCharacter={unlockedCharacter}
				visible={showReward}
			/>
		</>
	);
};

QuestionRound.propTypes = {
	question: PropTypes.object.isRequired,
	showReward: PropTypes.bool,
	lastReward: PropTypes.string,
	unlockedCharacter: PropTypes.object,
	isRoundComplete: PropTypes.bool,
	habitatId: PropTypes.string,
	onAnswer: PropTypes.func,
	onDismissReward: PropTypes.func
};

/**
 * Core matching game with habitat-themed immersive visuals.
 */
const GameView = ({
	questions = [],
	currentIndex = 0,
	score = 0,
	showReward,
	lastReward,
	lastUnlockedCharacter,
	roundComplete,
	habitatId,
	onAnswer,
	onDismissReward,
	...rest
}) => {
	const question = questions[currentIndex];
	const habitat = getHabitatById(habitatId);

	if (!question) {
		return (
			<Panel {...rest}>
				<Header title="Safari Complete!" />
				<SceneBackground theme={habitat?.theme || 'home'}>
					<SafeZone className={css.gameView}>
						<MascotGuide emoji="🏆" message="Amazing job, explorer!" size="large" />
						<BodyText className={css.completeText}>
							You finished the safari! Play again to explore more.
						</BodyText>
					</SafeZone>
				</SceneBackground>
			</Panel>
		);
	}

	return (
		<Panel {...rest}>
			<Header
				subtitle={habitat ? `${habitat.emoji} ${habitat.label}` : 'Safari'}
				title="Magic Remote Safari"
			/>
			<SceneBackground theme={habitat?.theme || 'jungle'}>
				<FloatingDecor count={10} type={habitat?.decor || 'mixed'} />
				<SafeZone className={css.gameView}>
					<GameProgress
						current={currentIndex}
						score={score}
						total={questions.length}
					/>

					<QuestionRound
						key={question.id}
						habitatId={habitatId}
						isRoundComplete={roundComplete && showReward}
						lastReward={lastReward}
						onAnswer={onAnswer}
						onDismissReward={onDismissReward}
						question={question}
						showReward={showReward}
						unlockedCharacter={lastUnlockedCharacter}
					/>
				</SafeZone>
			</SceneBackground>
		</Panel>
	);
};

GameView.propTypes = {
	questions: PropTypes.array,
	currentIndex: PropTypes.number,
	score: PropTypes.number,
	showReward: PropTypes.bool,
	lastReward: PropTypes.string,
	lastUnlockedCharacter: PropTypes.object,
	roundComplete: PropTypes.bool,
	habitatId: PropTypes.string,
	onAnswer: PropTypes.func,
	onDismissReward: PropTypes.func
};

export default GameView;
