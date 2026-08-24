import EmptyState from '../components/EmptyState';

export default function NotFound() {
  return (
    <div className="container-page py-20">
      <EmptyState
        title="Page not found"
        description="The page you are looking for has moved or no longer exists."
        actionTo="/"
        actionLabel="Back to Home"
      />
    </div>
  );
}
