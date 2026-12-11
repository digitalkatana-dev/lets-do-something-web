import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setMenuView } from '../../../../redux/slices/appSlice';
import {
	setEmail,
	setPassword,
	userAuth,
	clearUserErrors,
} from '../../../../redux/slices/userSlice';
import LoginIcon from '@mui/icons-material/Login';
import TextInput from '../../../TextInput';
import Button from '../../../Button';

const Auth = () => {
	const { email, password, userErrors } = useSelector((state) => state.user);
	const dispatch = useDispatch();

	const handleFocus = () => {
		dispatch(clearUserErrors());
	};

	const handleChange = (input, value) => {
		const actionMap = {
			email: setEmail,
			pass: setPassword,
		};

		const action = actionMap[input];

		action && dispatch(action(value));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const data = {
			email,
			password,
		};
		dispatch(userAuth(data));
	};

	const handleForgot = () => {
		dispatch(setMenuView('forgot'));
	};

	return (
		<>
			<section>
				<h2>Login</h2>
				<LoginIcon htmlColor='green' fontSize='large' />
			</section>
			<form onSubmit={handleSubmit}>
				<TextInput
					center
					type='email'
					placeholder='Email'
					value={email}
					onFocus={handleFocus}
					onChange={(e) => handleChange('email', e.target.value)}
					error={userErrors?.email}
					helperText={userErrors?.email}
				/>
				<TextInput
					center
					type='password'
					placeholder='Password'
					value={password}
					onFocus={handleFocus}
					onChange={(e) => handleChange('pass', e.target.value)}
					error={userErrors?.password}
					helperText={userErrors?.password}
				/>
				<Button type='submit'>Submit</Button>
			</form>
			<h6 className='link' onClick={handleForgot}>
				Forgot Password
			</h6>
		</>
	);
};

export default Auth;
