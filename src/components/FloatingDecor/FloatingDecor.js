import PropTypes from 'prop-types';

import css from './FloatingDecor.module.less';

const DECOR_ITEMS = {
	leaves: ['🍃', '🌿', '🍂', '🌴'],
	bubbles: ['🫧', '💧', '🐚', '✨'],
	stars: ['⭐', '✨', '🌟', '💫'],
	mixed: ['✨', '🌟', '🎈', '🎉']
};

/**
 * Ambient floating particles for visual delight on TV screens.
 */
const FloatingDecor = ({type = 'mixed', count = 12}) => {
	const items = DECOR_ITEMS[type] || DECOR_ITEMS.mixed;

	return (
		<div aria-hidden="true" className={css.floatingDecor}>
			{Array.from({length: count}, (_, i) => {
				const emoji = items[i % items.length];
				const animClass = type === 'bubbles' ? css.bubble
					: type === 'leaves' ? css.leaf
						: type === 'stars' ? css.star
							: css.star;

				return (
					<span
						key={`decor-${i}`}
						className={`${css.particle} ${animClass}`}
						style={{
							left: `${(i * 8.3) % 95}%`,
							animationDelay: `${(i * 0.7) % 5}s`,
							animationDuration: `${4 + (i % 4)}s`,
							fontSize: `${2 + (i % 3)}vmin`
						}}
					>
						{emoji}
					</span>
				);
			})}
		</div>
	);
};

FloatingDecor.propTypes = {
	type: PropTypes.oneOf(['leaves', 'bubbles', 'stars', 'mixed']),
	count: PropTypes.number
};

export default FloatingDecor;
