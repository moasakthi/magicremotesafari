import {useEffect} from 'react';
import PropTypes from 'prop-types';
import BodyText from '@enact/sandstone/BodyText';
import Button from '@enact/sandstone/Button';
import Heading from '@enact/sandstone/Heading';

import Confetti from '../Confetti';
import MascotGuide from '../MascotGuide';
import {playUnlock} from '../../utils/audioPlayer';

import css from './RewardOverlay.module.less';

/**
 * Rich reward overlay with confetti, mascot dance, and character unlock.
 */
const RewardOverlay = ({
	message,
	onDismiss,
	visible,
	unlockedCharacter,
	isRoundComplete
}) => {
	useEffect(() => {
		if (visible && isRoundComplete && unlockedCharacter) {
			playUnlock();
		}
	}, [visible, isRoundComplete, unlockedCharacter]);

	if (!visible) return null;

	const isUnlock = isRoundComplete && unlockedCharacter;

	return (
		<div className={css.rewardOverlay}>
			<Confetti active count={50} />
			<div className={css.rewardContent}>
				<Heading className={css.rewardHeading} size="large">
					{isUnlock ? 'Character Unlocked!' : 'Correct!'}
				</Heading>

				{isUnlock ? (
					<MascotGuide
						animate
						danceAnimation={unlockedCharacter.danceAnimation}
						emoji={unlockedCharacter.emoji}
						message={unlockedCharacter.tagline}
						size="large"
					/>
				) : (
					<div className={css.stickerPop}>🎉</div>
				)}

				<BodyText className={css.rewardMessage}>
					{isUnlock
						? `Meet ${unlockedCharacter.name}! ${message}`
						: message}
				</BodyText>

				<Button className={css.continueBtn} onClick={onDismiss} size="large">
					{isUnlock ? 'Awesome!' : 'Continue'}
				</Button>
			</div>
		</div>
	);
};

RewardOverlay.propTypes = {
	message: PropTypes.string,
	onDismiss: PropTypes.func,
	visible: PropTypes.bool,
	unlockedCharacter: PropTypes.object,
	isRoundComplete: PropTypes.bool
};

export default RewardOverlay;
