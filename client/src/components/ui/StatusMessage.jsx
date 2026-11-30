/** Loading / error placeholder for data-driven blocks. */
export default function StatusMessage({ loading, error, onRetry }) {
  if (loading) return <p className="state mono" role="status">Loading…</p>;
  if (error)
    return (
      <div className="state" role="alert">
        <p>{error.message}</p>
        {onRetry && (
          <button type="button" className="btn ol" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  return null;
}
