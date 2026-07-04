import kind from '@enact/core/kind';
import Button from '@enact/sandstone/Button';
import PropTypes from 'prop-types';

import css from './AnswerOption.module.less';

/**
 * Large colorful answer tile with shake feedback on wrong picks.
 */
const AnswerOption = kind({
	name: 'AnswerOption',

	propTypes: {
		label: PropTypes.string.isRequired,
		onSelect: PropTypes.func,
		isWrong: PropTypes.bool,
		index: PropTypes.number
	},

	styles: {
		css,
		className: 'answerOption'
	},

	computed: {
		colorClass: ({index = 0}) => css[`color${index % 4}`] || css.color0
	},

	render: ({label, onSelect, isWrong, colorClass, ...rest}) => (
		<Button
			{...rest}
			className={`${css.answerOption} ${colorClass} ${isWrong ? css.shake : ''}`}
			onClick={onSelect}
			size="large"
		>
			{label}
		</Button>
	)
});

export default AnswerOption;
