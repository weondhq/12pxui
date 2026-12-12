import { forwardRef, type ButtonHTMLAttributes } from 'react';
import './button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';
export type ButtonRadius = '6' | '8' | '12';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Boş bırakılırsa global --ui-radius (12px) kullanılır */
  radius?: ButtonRadius;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      radius,
      loading = false,
      disabled,
      className,
      type = 'button',
      children,
      ...props
    },
    ref
  ) => {
    const classes = className ? `ui-btn ${className}` : 'ui-btn';

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        data-variant={variant}
        data-size={size}
        data-radius={radius}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <span className="ui-btn-spinner" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';