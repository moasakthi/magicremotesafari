import kind from '@enact/core/kind';
import BodyText from '@enact/sandstone/BodyText';
import Button from '@enact/sandstone/Button';
import Heading from '@enact/sandstone/Heading';
import PropTypes from 'prop-types';

import css from './SelectionCard.module.less';

const THEME_CLASS = {
	jungle: css.themeJungle,
	ocean: css.themeOcean,
	space: css.themeSpace,
	preschool: css.themePreschool,
	elementary: css.themeElementary,
	advanced: css.themeAdvanced,
	default: css.themeDefault
};

/**
 * Themed, glass-morphism selection card for age/habitat picks.
 */
const SelectionCard = kind({
	name: 'SelectionCard',

	propTypes: {
		title: PropTypes.string.isRequired,
		subtitle: PropTypes.string,
		emoji: PropTypes.string,
		theme: PropTypes.string,
		accentColor: PropTypes.string,
		onSelect: PropTypes.func
	},

	styles: {
		css,
		className: 'selectionCard'
	},

	render: ({title, subtitle, emoji, theme, accentColor, onSelect, ...rest}) => {
		const themeClass = THEME_CLASS[theme] || THEME_CLASS.default;
		const style = accentColor ? {'--card-accent': accentColor} : undefined;

		return (
			<Button
				{...rest}
				className={`${css.selectionCard} ${themeClass}`}
				onClick={onSelect}
				size="large"
				style={style}
			>
				{emoji && <span className={css.emoji}>{emoji}</span>}
				<Heading className={css.cardTitle} size="small">{title}</Heading>
				{subtitle && <BodyText className={css.subtitle}>{subtitle}</BodyText>}
				<span className={css.cardGlow} />
			</Button>
		);
	}
});

export default SelectionCard;
