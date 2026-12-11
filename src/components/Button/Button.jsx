import { CircularProgress } from '@mui/material';
import './button.scss';

const Button = ({
  loading,
  fullWidth,
  width,
  btnClass,
  type,
  disabled,
  children,
  linkTo,
  ext,
  onClick,
}) => {
  // A link takes priority over onClick.
  const handleClick = () => {
    if (linkTo && ext) {
      window.open(linkTo, '_blank');
    } else if (linkTo) {
      window.location.href = linkTo;
    } else {
      onClick?.();
    }
  };

  return (
    <button
      className={btnClass ? `btn ${btnClass}` : 'btn'}
      style={{ width: fullWidth ? '100%' : width || 'unset' }}
      type={type}
      disabled={disabled}
      onClick={handleClick}
    >
      {loading ? (
        <CircularProgress size={15} thickness={6} color='inherit' />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
