interface Props {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onClose?: () => void;
}

export function ErrorMessage({
  title = "Error Occured",
  message = "It is not possible to load the data. Try again.",
  onRetry,
  onClose,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-sm bg-background border border-red-500/30 rounded-2xl p-6 shadow-2xl text-center">
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-500/15 text-red-400 flex items-center justify-center text-xl font-bold">
          !
        </div>

        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-sm text-gray mt-2">{message}</p>

        <div className="mt-6 flex items-center justify-center gap-3">
          {onClose && (
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray hover:text-white border border-white/10 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
          )}
          {onRetry && (
            <button
              onClick={onRetry}
              className="px-4 py-2 text-sm font-medium bg-brand-orange hover:bg-brand-orange-hover text-white rounded-lg transition-colors cursor-pointer"
            >
              Try again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
