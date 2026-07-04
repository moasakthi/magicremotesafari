import kind from '@enact/core/kind';
import ProgressBar from '@enact/sandstone/ProgressBar';
import PropTypes from 'prop-types';

import css from './GameProgress.module.less';

/**
 * Star-based progress tracker for quiz rounds.
 */
const GameProgress = kind({
	name: 'GameProgress',

	propTypes: {
		current: PropTypes.number.isRequired,
		total: PropTypes.number.isRequired,
		score: PropTypes.number
	},

	styles: {
		css,
		className: 'gameProgress'
	},

	computed: {
		progress: ({current, total}) => (total > 0 ? ((current + 1) / total) * 100 : 0)
	},

	render: ({progress, score, current, total, ...rest}) => (
		<div {...rest} className={css.gameProgress}>
			<div className={css.starRow}>
				{Array.from({length: total}, (_, i) => (
					<span
						key={`star-${i}`}
						className={i <= current ? css.starFilled : css.starEmpty}
					>
						{i < current ? '⭐' : i === current ? '🌟' : '☆'}
					</span>
				))}
			</div>
			<ProgressBar className={css.progressBar} progress={progress} />
			{typeof score === 'number' && (
				<span className={css.scoreLabel}>
					Score: {score} / {total}
				</span>
			)}
		</div>
	)
});

export default GameProgress;
