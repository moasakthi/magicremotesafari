/**
 * Lightweight audio feedback using Web Audio API and Speech Synthesis.
 * No external audio files required — safe for offline TV use.
 */

let audioContext = null;

const getAudioContext = () => {
	if (!audioContext && typeof window !== 'undefined') {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (AudioCtx) {
			audioContext = new AudioCtx();
		}
	}
	return audioContext;
};

const playTone = (frequency, duration, type = 'sine', volume = 0.15) => {
	const ctx = getAudioContext();
	if (!ctx) return;

	const oscillator = ctx.createOscillator();
	const gain = ctx.createGain();

	oscillator.type = type;
	oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
	gain.gain.setValueAtTime(volume, ctx.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

	oscillator.connect(gain);
	gain.connect(ctx.destination);
	oscillator.start(ctx.currentTime);
	oscillator.stop(ctx.currentTime + duration);
};

/** Cheerful ascending chime for correct answers */
export const playSuccess = () => {
	playTone(523, 0.12);
	setTimeout(() => playTone(659, 0.12), 100);
	setTimeout(() => playTone(784, 0.2), 200);
};

/** Gentle low tone for incorrect attempts */
export const playError = () => {
	playTone(220, 0.25, 'triangle', 0.12);
};

/** Fanfare when unlocking a character */
export const playUnlock = () => {
	[523, 659, 784, 1047].forEach((freq, i) => {
		setTimeout(() => playTone(freq, 0.25, 'sine', 0.18), i * 120);
	});
};

/** Read the question prompt aloud for accessibility */
export const speakPrompt = (text) => {
	if (typeof window === 'undefined' || !window.speechSynthesis || !text) return;

	const Utterance = window.SpeechSynthesisUtterance;
	if (!Utterance) return;

	window.speechSynthesis.cancel();
	const utterance = new Utterance(text);
	utterance.rate = 0.9;
	utterance.pitch = 1.1;
	window.speechSynthesis.speak(utterance);
};

export const stopSpeech = () => {
	if (typeof window !== 'undefined' && window.speechSynthesis) {
		window.speechSynthesis.cancel();
	}
};
