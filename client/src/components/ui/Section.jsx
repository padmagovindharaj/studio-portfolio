/** Standard content section with the site's max width and vertical rhythm. */
export default function Section({ id, className = '', style, children, as: Tag = 'section', ...rest }) {
  return (
    <Tag id={id} className={`in sec ${className}`.trim()} style={style} {...rest}>
      {children}
    </Tag>
  );
}
