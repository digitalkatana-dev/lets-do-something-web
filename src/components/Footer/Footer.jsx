import React from 'react';
import { Link } from 'react-router-dom';
import EmailIcon from '@mui/icons-material/Email';
import CopyrightIcon from '@mui/icons-material/Copyright';
import './footer.scss';

const Footer = () => {
	return (
		<footer id='footer'>
			<section className='contact'>
				<h4>Contact Us At</h4>
				<div className='divider' />
				<div className='icon-row'>
					<EmailIcon className='footer-icon' />
					<p className='email'>
						<Link
							className='link footer-link'
							to='mailto:support@letsdosomething.net'
						>
							support@letsdosomething.net
						</Link>
					</p>
				</div>
			</section>
			<section className='info'>
				<h4>Information</h4>
				<div className='divider' />
				<p className='policy'>
					<Link
						className='link footer-link'
						to='https://www.privacypolicies.com/live/9bb39cf2-9349-4e2a-aa8c-1d1197c67a62'
						target='_blank'
					>
						Privacy Policy
					</Link>
				</p>
			</section>
			<section className='copyright'>
				<div className='icon-row'>
					<CopyrightIcon className='icon' />
					<p className='footer-link'>
						2026{' '}
						<Link
							className='link footer-link'
							to='mailto:support@digitalkatana.dev'
						>
							digitalkatana.dev
						</Link>{' '}
						All Rights Reserved.
					</p>
				</div>
			</section>
		</footer>
	);
};

export default Footer;
