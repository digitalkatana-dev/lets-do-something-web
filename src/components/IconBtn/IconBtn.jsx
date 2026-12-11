import { IconButton, Tooltip } from '@mui/material';
import './iconBtn.scss';

const IconBtn = ({
  className,
  tooltip,
  placement,
  disabled,
  children,
  ...rest
}) => {
  const button = (
    <IconButton
      {...rest}
      disabled={disabled}
      className={['base-btn', className].filter(Boolean).join(' ')}
    >
      {children}
    </IconButton>
  );

  // MUI warns when a disabled button is a Tooltip child, so only wrap when enabled
  return disabled ? (
    button
  ) : (
    <Tooltip title={tooltip} placement={placement}>
      {button}
    </Tooltip>
  );
};

export default IconBtn;
