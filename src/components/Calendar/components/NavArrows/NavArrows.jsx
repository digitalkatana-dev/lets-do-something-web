import { IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import './navArrow.scss';

// Previous/next buttons. They have no click handlers yet, same as before.
const NavArrows = ({ rightClick, leftClick }) => (
  <div className='arrows'>
    <ChevronLeftIcon className='arrow-icon' onClick={leftClick} />
    <ChevronRightIcon className='arrow-icon' onClick={rightClick} />
  </div>
);

export default NavArrows;
