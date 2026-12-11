import React from 'react';
import { CircularProgress } from '@mui/material';

const Loading = ({ size, style }) => {
	return <CircularProgress size={size} style={style} />;
};

export default Loading;
