import {useCallback} from 'react';
import BodyText from '@enact/sandstone/BodyText';
import {Panel, Header} from '@enact/sandstone/Panels';
import PropTypes from 'prop-types';

import FloatingDecor from '../../components/FloatingDecor';
import MascotGuide from '../../components/MascotGuide';
import SafeZone from '../../components/SafeZone';
import SceneBackground from '../../components/SceneBackground';
import SelectionCard from '../../components/SelectionCard';
import {HABITATS} from '../../constants/habitats';

import css from './HabitatSelectView.module.less';

/**
 * Habitat selection with immersive themed backgrounds.
 */
const HabitatSelectView = ({onSelect, ...rest}) => {
	const handleSelect = useCallback((ev) => {
		const id = ev.currentTarget.getAttribute('data-id');
		if (id) onSelect(id);
	}, [onSelect]);

	return (
		<Panel {...rest}>
			<Header subtitle="Where do you want to explore?" title="Choose a Habitat" />
			<SceneBackground theme="home">
				<FloatingDecor count={12} type="mixed" />
				<SafeZone className={css.habitatSelectView}>
					<MascotGuide
						emoji="🧭"
						message="Each habitat has unique challenges and a friend to unlock!"
						size="small"
					/>
					<BodyText className={css.instruction}>
						Pick a habitat to start your safari adventure!
					</BodyText>
					<div className={css.cardGrid}>
						{HABITATS.map((habitat) => (
							<SelectionCard
								key={habitat.id}
								accentColor={habitat.accentColor}
								data-id={habitat.id}
								emoji={habitat.emoji}
								onSelect={handleSelect}
								subtitle={habitat.description}
								theme={habitat.theme}
								title={habitat.label}
							/>
						))}
					</div>
				</SafeZone>
			</SceneBackground>
		</Panel>
	);
};

HabitatSelectView.propTypes = {
	onSelect: PropTypes.func
};

export default HabitatSelectView;
