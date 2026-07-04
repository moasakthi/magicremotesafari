import {Component} from 'react';
import PropTypes from 'prop-types';
import BodyText from '@enact/sandstone/BodyText';
import Button from '@enact/sandstone/Button';
import Heading from '@enact/sandstone/Heading';

import css from './ErrorBoundary.module.less';

/**
 * Catches runtime errors and shows a TV-friendly recovery screen.
 * Prevents the entire app from crashing on unexpected failures.
 */
class ErrorBoundary extends Component {
	constructor (props) {
		super(props);
		this.state = {hasError: false};
	}

	static getDerivedStateFromError () {
		return {hasError: true};
	}

	componentDidCatch (error, info) {
		console.error('Magic Remote Safari error:', error, info);
	}

	handleRetry = () => {
		this.setState({hasError: false});
		window.location.reload();
	};

	render () {
		if (this.state.hasError) {
			return (
				<div className={css.errorBoundary}>
					<Heading size="large">Oops! Something went wrong.</Heading>
					<BodyText>Let&apos;s try again — press the button below.</BodyText>
					<Button onClick={this.handleRetry} size="large">
						Try Again
					</Button>
				</div>
			);
		}

		return this.props.children;
	}
}

ErrorBoundary.propTypes = {
	children: PropTypes.node
};

export default ErrorBoundary;
