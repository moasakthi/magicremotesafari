import {lazy, Suspense} from 'react';
import ThemeDecorator from '@enact/sandstone/ThemeDecorator';
import Panels from '@enact/sandstone/Panels';
import BodyText from '@enact/sandstone/BodyText';

import ErrorBoundary from '../components/ErrorBoundary';
import useGameState from '../hooks/useGameState';

import './attachErrorHandler';
import '../styles/theme.less';

import css from './App.module.less';

const HomeView = lazy(() => import('../views/HomeView'));
const AgeSelectView = lazy(() => import('../views/AgeSelectView'));
const HabitatSelectView = lazy(() => import('../views/HabitatSelectView'));
const GameView = lazy(() => import('../views/GameView'));
const ScoreSummaryView = lazy(() => import('../views/ScoreSummaryView'));
const ScoreboardView = lazy(() => import('../views/ScoreboardView'));

const LoadingFallback = () => (
	<BodyText className={css.loading}>Loading safari adventure...</BodyText>
);

const App = () => {
	const {
		state,
		goHome,
		openScoreboard,
		startPlay,
		selectAgeGroup,
		selectHabitat,
		answerQuestion,
		dismissReward
	} = useGameState();

	const renderScreen = () => {
		switch (state.screen) {
			case 'age-select':
				return <AgeSelectView onSelect={selectAgeGroup} />;
			case 'habitat-select':
				return <HabitatSelectView onSelect={selectHabitat} />;
			case 'game':
				return (
					<GameView
						currentIndex={state.currentIndex}
						habitatId={state.habitatId}
						lastReward={state.lastReward}
						lastUnlockedCharacter={state.lastUnlockedCharacter}
						onAnswer={answerQuestion}
						onDismissReward={dismissReward}
						questions={state.questions}
						roundComplete={state.roundComplete}
						score={state.score}
						showReward={state.showReward}
					/>
				);
			case 'score-summary':
				return (
					<ScoreSummaryView
						onHome={goHome}
						onScoreboard={openScoreboard}
						roundResult={state.lastRoundResult}
					/>
				);
			case 'scoreboard':
				return <ScoreboardView onHome={goHome} />;
			default:
				return (
					<HomeView
						onPlay={startPlay}
						onScoreboard={openScoreboard}
						unlockedCharacterIds={state.unlockedCharacters}
					/>
				);
		}
	};

	return (
		<ErrorBoundary>
			<Panels className={css.app}>
				<Suspense fallback={<LoadingFallback />}>
					{renderScreen()}
				</Suspense>
			</Panels>
		</ErrorBoundary>
	);
};

export default ThemeDecorator(App);
