import PropTypes from 'prop-types';

import {getAllCharacters} from '../../constants/characters';

import css from './CharacterGallery.module.less';

/**
 * Shows unlocked safari characters on the home screen.
 */
const CharacterGallery = ({unlockedIds = []}) => {
	const characters = getAllCharacters();

	return (
		<div className={css.gallery}>
			<p className={css.galleryTitle}>Your Safari Friends</p>
			<div className={css.characterRow}>
				{characters.map((character) => {
					const isUnlocked = unlockedIds.includes(character.id);
					return (
						<div
							key={character.id}
							className={isUnlocked ? css.characterUnlocked : css.characterLocked}
						>
							<span className={css.characterEmoji}>
								{isUnlocked ? character.emoji : '❓'}
							</span>
							<span className={css.characterName}>
								{isUnlocked ? character.name : '???'}
							</span>
						</div>
					);
				})}
			</div>
		</div>
	);
};

CharacterGallery.propTypes = {
	unlockedIds: PropTypes.arrayOf(PropTypes.string)
};

export default CharacterGallery;
