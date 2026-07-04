import kind from '@enact/core/kind';
import PropTypes from 'prop-types';

import env from '../../config/env';

import css from './SafeZone.module.less';

/**
 * Wraps content within TV overscan safe margins per BRD 10-foot UI guidelines.
 */
const SafeZone = kind({
	name: 'SafeZone',

	propTypes: {
		children: PropTypes.node,
		className: PropTypes.string
	},

	styles: {
		css,
		className: 'safeZone'
	},

	computed: {
		style: () => ({
			padding: env.safeZonePadding
		})
	},

	render: ({children, className, style, ...rest}) => (
		<div {...rest} className={className} style={style}>
			{children}
		</div>
	)
});

export default SafeZone;
