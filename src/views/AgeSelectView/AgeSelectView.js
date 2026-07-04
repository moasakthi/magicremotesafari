import {useCallback} from 'react';
import BodyText from '@enact/sandstone/BodyText';
import {Panel, Header} from '@enact/sandstone/Panels';
import PropTypes from 'prop-types';

import FloatingDecor from '../../components/FloatingDecor';
import MascotGuide from '../../components/MascotGuide';
import SafeZone from '../../components/SafeZone';
import SceneBackground from '../../components/SceneBackground';
import SelectionCard from '../../components/SelectionCard';
import {AGE_GROUPS} from '../../constants/ageGroups';

import css from './AgeSelectView.module.less';

/**
 * Age group picker with themed cards and mascot guide.
 */
const AgeSelectView = ({onSelect, ...rest}) => {
	const handleSelect = useCallback((ev) => {
		const id = ev.currentTarget.getAttribute('data-id');
		if (id) onSelect(id);
	}, [onSelect]);

	return (
		<Panel {...rest}>
			<Header subtitle="Pick your adventure level" title="Who is playing?" />
			<SceneBackground theme="home">
				<FloatingDecor count={10} type="stars" />
				<SafeZone className={css.ageSelectView}>
					<MascotGuide
						emoji="🦒"
						message="Choose the level that feels right for you!"
						size="small"
					/>
					<BodyText className={css.instruction}>
						Use arrow keys on your Magic Remote to pick
					</BodyText>
					<div className={css.cardGrid}>
						{AGE_GROUPS.map((group) => (
							<SelectionCard
								key={group.id}
								accentColor={group.accentColor}
								data-id={group.id}
								emoji={group.emoji}
								onSelect={handleSelect}
								subtitle={`${group.ageRange} — ${group.description}`}
								theme={group.theme}
								title={group.label}
							/>
						))}
					</div>
				</SafeZone>
			</SceneBackground>
		</Panel>
	);
};

AgeSelectView.propTypes = {
	onSelect: PropTypes.func
};

export default AgeSelectView;
