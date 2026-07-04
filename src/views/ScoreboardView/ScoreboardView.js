import {useCallback, useMemo, useState} from 'react';
import PropTypes from 'prop-types';
import BodyText from '@enact/sandstone/BodyText';
import Button from '@enact/sandstone/Button';
import Heading from '@enact/sandstone/Heading';
import {Panel, Header} from '@enact/sandstone/Panels';

import FloatingDecor from '../../components/FloatingDecor';
import SafeZone from '../../components/SafeZone';
import SceneBackground from '../../components/SceneBackground';
import {getAgeGroupById} from '../../constants/ageGroups';
import {getHabitatById} from '../../constants/habitats';
import {
	clearLeaderboard,
	getLeaderboard,
	getPlayerName,
	getRankMedal
} from '../../utils/scoreStorage';

import css from './ScoreboardView.module.less';

const formatDate = (timestamp) => {
	const date = new Date(timestamp);
	return date.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
};

/**
 * Local leaderboard with ranked safari scores.
 */
const ScoreboardView = ({onHome, ...rest}) => {
	const [entries, setEntries] = useState(() => getLeaderboard());
	const playerName = useMemo(() => getPlayerName(), []);

	const refreshBoard = useCallback(() => {
		setEntries(getLeaderboard());
	}, []);

	const handleClear = useCallback(() => {
		clearLeaderboard();
		refreshBoard();
	}, [refreshBoard]);

	return (
		<Panel {...rest}>
			<Header subtitle={`Player: ${playerName}`} title="Safari Scoreboard" />
			<SceneBackground theme="home">
				<FloatingDecor count={8} type="stars" />
				<SafeZone className={css.scoreboard}>
					<Heading className={css.heading} size="small">
						Top Explorers
					</Heading>

					{entries.length === 0 ? (
						<BodyText className={css.empty}>
							No scores yet! Play a safari round to get on the board.
						</BodyText>
					) : (
						<div className={css.list}>
							{entries.map((entry, index) => {
								const rank = index + 1;
								const age = getAgeGroupById(entry.ageGroupId);
								const habitat = getHabitatById(entry.habitatId);
								const isPlayer = entry.playerName === playerName;

								return (
									<div
										key={entry.id}
										className={isPlayer ? css.rowHighlight : css.row}
									>
										<span className={css.rank}>
											{getRankMedal(rank)} {rank}
										</span>
										<span className={css.name}>{entry.playerName}</span>
										<span className={css.score}>
											{entry.score}/{entry.total} ({entry.percentage}%)
										</span>
										<span className={css.detail}>
											{habitat?.emoji} {age?.label?.slice(0, 3)}
										</span>
										<span className={css.date}>{formatDate(entry.timestamp)}</span>
									</div>
								);
							})}
						</div>
					)}

					<div className={css.actions}>
						<Button onClick={onHome} size="large">Home</Button>
						<Button onClick={refreshBoard} size="large">Refresh</Button>
						{entries.length > 0 && (
							<Button onClick={handleClear} size="large">Clear Scores</Button>
						)}
					</div>
				</SafeZone>
			</SceneBackground>
		</Panel>
	);
};

ScoreboardView.propTypes = {
	onHome: PropTypes.func
};

export default ScoreboardView;
