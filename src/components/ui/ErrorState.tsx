import { Button } from './Button';
export function ErrorState({ title = 'Something went wrong', message, onRetry }: { title?: string; message?: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="container-x py-24 text-center">
      <h2 className="h-section">{title}</h2>
      {message && <p className="lead mx-auto mt-4">{message}</p>}
      {onRetry && <Button className="mt-8" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
