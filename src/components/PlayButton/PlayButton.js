import kind from '@enact/core/kind';
import Button from '@enact/sandstone/Button';
import PropTypes from 'prop-types';

import css from './PlayButton.module.less';

/**
 * Large, pulsing Play button with safari styling.
 */
const PlayButton = kind({
	name: 'PlayButton',

	propTypes: {
		onClick: PropTypes.func,
		children: PropTypes.node
	},

	styles: {
		css,
		className: 'playButtonWrapper'
	},

	render: ({onClick, children, ...rest}) => (
		<div {...rest} className={css.playButtonWrapper}>
			<div className={css.pulseRing} />
			<Button
				className={css.playButton}
				onClick={onClick}
				size="large"
			>
				<span className={css.playIcon}>▶</span>
				{children || 'Play'}
			</Button>
		</div>
	)
});

export default PlayButton;
