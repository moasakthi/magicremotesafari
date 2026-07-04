import PropTypes from 'prop-types';

import css from './MascotGuide.module.less';

/**
 * Friendly safari mascot with optional speech bubble for prompts.
 */
const MascotGuide = ({
	emoji = '🦒',
	message,
	size = 'medium',
	animate = true,
	danceAnimation = 'danceBounce'
}) => {
	const sizeClass = css[size] || css.medium;
	const danceClass = animate ? css[danceAnimation] || css.danceBounce : '';

	return (
		<div className={css.mascotGuide}>
			{message && (
				<div className={css.speechBubble}>
					<p>{message}</p>
					<div className={css.bubbleTail} />
				</div>
			)}
			<div className={`${css.mascot} ${sizeClass} ${danceClass}`}>
				{emoji}
			</div>
		</div>
	);
};

MascotGuide.propTypes = {
	emoji: PropTypes.string,
	message: PropTypes.string,
	size: PropTypes.oneOf(['small', 'medium', 'large']),
	animate: PropTypes.bool,
	danceAnimation: PropTypes.string
};

export default MascotGuide;
