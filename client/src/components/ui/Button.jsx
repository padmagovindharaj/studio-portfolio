import { Link } from 'react-router';

/**
 * Gold pill button. `variant="outline"` gives the bordered style.
 * Internal paths use the router; http(s)/mailto links open normally.
 */
export default function Button({ to, variant = 'solid', children, className = '', ...rest }) {
  const cls = ['btn', variant === 'outline' && 'ol', className].filter(Boolean).join(' ');
  if (/^(https?:|mailto:)/.test(to)) {
    const external = to.startsWith('http');
    return (
      <a className={cls} href={to} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link className={cls} to={to} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonRow({ children, className = '' }) {
  return <div className={`cta ${className}`.trim()}>{children}</div>;
}
