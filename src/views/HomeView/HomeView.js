import BodyText from '@enact/sandstone/BodyText';
import Button from '@enact/sandstone/Button';
import Heading from '@enact/sandstone/Heading';
import {Panel, Header} from '@enact/sandstone/Panels';
import PropTypes from 'prop-types';

import CharacterGallery from '../../components/CharacterGallery';
import FloatingDecor from '../../components/FloatingDecor';
import MascotGuide from '../../components/MascotGuide';
import PlayButton from '../../components/PlayButton';
import SafeZone from '../../components/SafeZone';
import SceneBackground from '../../components/SceneBackground';
import env from '../../config/env';
import {getLeaderboard, getPlayerName, getRankMedal} from '../../utils/scoreStorage';

import css from './HomeView.module.less';

/**
 * Home screen with play, scoreboard access, and best rank display.
 */
const HomeView = ({onPlay, onScoreboard, unlockedCharacterIds = [], ...rest}) => {
	const board = getLeaderboard();
	const player = getPlayerName();
	const playerIndex = board.findIndex((entry) => entry.playerName === player);
	const bestRank = playerIndex >= 0 ? playerIndex + 1 : null;

	return (
		<Panel {...rest}>
			<Header title={env.appTitle} />
			<SceneBackground theme="home">
				<FloatingDecor count={14} type="mixed" />
				<SafeZone className={css.homeView}>
					<MascotGuide
						animate
						emoji="🦒"
						message="Welcome, explorer! 15 questions await in every safari!"
						size="medium"
					/>

					<Heading className={css.title} size="large">
						Magic Remote Safari
					</Heading>
					<BodyText className={css.subtitle}>
						Explore jungles, oceans &amp; space — climb the leaderboard!
					</BodyText>

					{bestRank && (
						<BodyText className={css.bestRank}>
							{getRankMedal(bestRank)} Your best rank: #{bestRank}
						</BodyText>
					)}

					<div className={css.buttonRow}>
						<PlayButton onClick={onPlay}>Play</PlayButton>
						<Button className={css.scoreboardBtn} onClick={onScoreboard} size="large">
							🏆 Scoreboard
						</Button>
					</div>

					<CharacterGallery unlockedIds={unlockedCharacterIds} />
				</SafeZone>
			</SceneBackground>
		</Panel>
	);
};

HomeView.propTypes = {
	onPlay: PropTypes.func,
	onScoreboard: PropTypes.func,
	unlockedCharacterIds: PropTypes.array
};

export default HomeView;
