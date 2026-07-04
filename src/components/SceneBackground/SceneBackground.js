import {useEffect} from 'react';
import PropTypes from 'prop-types';

import {speakPrompt, stopSpeech} from '../../utils/audioPlayer';

import css from './SceneBackground.module.less';

const THEME_CLASS = {
	home: css.themeHome,
	jungle: css.themeJungle,
	ocean: css.themeOcean,
	space: css.themeSpace,
	preschool: css.themePreschool,
	elementary: css.themeElementary,
	advanced: css.themeAdvanced,
	default: css.themeHome
};

/**
 * Full-screen animated gradient backdrop themed per screen/habitat.
 */
const SceneBackground = ({theme = 'home', children}) => {
	const themeClass = THEME_CLASS[theme] || THEME_CLASS.default;

	return (
		<div className={`${css.sceneBackground} ${themeClass}`}>
			<div className={css.gradientOrb1} />
			<div className={css.gradientOrb2} />
			<div className={css.content}>{children}</div>
		</div>
	);
};

SceneBackground.propTypes = {
	theme: PropTypes.string,
	children: PropTypes.node
};

export default SceneBackground;

/** Speaks the prompt when a new question appears */
export const usePromptSpeech = (prompt, enabled = true) => {
	useEffect(() => {
		if (!enabled || !prompt) return undefined;

		const timer = setTimeout(() => speakPrompt(prompt), 400);
		return () => {
			clearTimeout(timer);
			stopSpeech();
		};
	}, [prompt, enabled]);
};

export {SceneBackground};
