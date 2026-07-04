import {useMemo} from 'react';
import PropTypes from 'prop-types';
import BodyText from '@enact/sandstone/BodyText';
import Button from '@enact/sandstone/Button';
import Heading from '@enact/sandstone/Heading';
import {Panel, Header} from '@enact/sandstone/Panels';

import FloatingDecor from '../../components/FloatingDecor';
import MascotGuide from '../../components/MascotGuide';
import SafeZone from '../../components/SafeZone';
import SceneBackground from '../../components/SceneBackground';
import {getAgeGroupById} from '../../constants/ageGroups';
import {getHabitatById} from '../../constants/habitats';
import {getRankLabel, getRankMedal} from '../../utils/scoreStorage';

import css from './ScoreSummaryView.module.less';

/**
 * Post-round results with score, percentage, and leaderboard rank.
 */
const ScoreSummaryView = ({roundResult, onHome, onScoreboard, ...rest}) => {
	const ageGroup = getAgeGroupById(roundResult?.ageGroupId);
	const habitat = getHabitatById(roundResult?.habitatId);

	const message = useMemo(() => {
		if (!roundResult) return 'Great safari adventure!';
		const pct = roundResult.percentage;
		if (pct === 100) return 'Perfect score! You are a safari legend!';
		if (pct >= 80) return 'Amazing work, superstar explorer!';
		if (pct >= 60) return 'Good job! Keep exploring to climb the ranks!';
		return 'Nice try! Practice makes perfect — play again!';
	}, [roundResult]);

	if (!roundResult) {
		return (
			<Panel {...rest}>
				<Header title="Round Complete" />
				<SafeZone className={css.summary}>
					<BodyText>No score data. Heading home...</BodyText>
					<Button onClick={onHome}>Home</Button>
				</SafeZone>
			</Panel>
		);
	}

	return (
		<Panel {...rest}>
			<Header subtitle="Safari Complete!" title="Your Score" />
			<SceneBackground theme={habitat?.theme || 'home'}>
				<FloatingDecor count={16} type="mixed" />
				<SafeZone className={css.summary}>
					<MascotGuide
						animate
						emoji={habitat?.emoji || '🏆'}
						message={message}
						size="medium"
					/>

					<div className={css.scoreCard}>
						<span className={css.rankBadge}>
							{getRankMedal(roundResult.rank)} Rank {getRankLabel(roundResult.rank)}
						</span>
						<Heading className={css.scoreValue} size="large">
							{roundResult.score} / {roundResult.total}
						</Heading>
						<BodyText className={css.percentage}>
							{roundResult.percentage}% Correct
						</BodyText>
						<BodyText className={css.meta}>
							{ageGroup?.label} · {habitat?.emoji} {habitat?.label}
						</BodyText>
					</div>

					<div className={css.actions}>
						<Button className={css.primaryBtn} onClick={onScoreboard} size="large">
							View Scoreboard
						</Button>
						<Button onClick={onHome} size="large">
							Home
						</Button>
					</div>
				</SafeZone>
			</SceneBackground>
		</Panel>
	);
};

ScoreSummaryView.propTypes = {
	roundResult: PropTypes.object,
	onHome: PropTypes.func,
	onScoreboard: PropTypes.func
};

export default ScoreSummaryView;
