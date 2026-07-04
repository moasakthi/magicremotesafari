import PropTypes from 'prop-types';

import css from './Confetti.module.less';

const COLORS = ['#ffd166', '#ff6b6b', '#4ecdc4', '#a78bfa', '#ff6b9d', '#52b788'];

/**
 * Celebratory confetti burst for reward moments.
 */
const Confetti = ({active = false, count = 40}) => {
	if (!active) return null;

	return (
		<div aria-hidden="true" className={css.confetti}>
			{Array.from({length: count}, (_, i) => (
				<span
					key={`confetti-${i}`}
					className={css.piece}
					style={{
						left: `${(i * 2.5) % 100}%`,
						backgroundColor: COLORS[i % COLORS.length],
						animationDelay: `${(i * 0.05) % 2}s`,
						animationDuration: `${2 + (i % 3) * 0.5}s`,
						width: `${0.8 + (i % 3) * 0.4}vmin`,
						height: `${1.2 + (i % 2) * 0.6}vmin`
					}}
				/>
			))}
		</div>
	);
};

Confetti.propTypes = {
	active: PropTypes.bool,
	count: PropTypes.number
};

export default Confetti;
