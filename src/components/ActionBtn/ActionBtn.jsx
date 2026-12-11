import React from 'react';
import './action.scss';

const ActionBtn = ({ className, disabled, label, onClick }) => {
	return (
		<button disabled={disabled} className={className} onClick={onClick}>
			<img src='plus.svg' alt='Add' className='action-btn-icon' />
			<span>{label}</span>
		</button>
	);
};

export default ActionBtn;
