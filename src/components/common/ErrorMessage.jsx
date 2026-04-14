const ErrorMessage = ({ error, onRetry }) => {
  const message =
    typeof error === 'string'
      ? error
      : error?.message || error?.data?.message || 'Something went wrong.';

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="text-red-500 text-4xl">⚠</div>
      <p className="text-sm text-red-600 font-medium">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-1.5 text-sm bg-red-600 text-white rounded hover:bg-red-700"
        >
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
