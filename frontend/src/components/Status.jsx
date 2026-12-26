export function Loading() {
  return (
    <div role="status" className="mx-auto max-w-6xl animate-pulse space-y-6 px-5 py-24">
      <span className="sr-only">Yuklanmoqda</span>
      <div className="h-14 w-64 bg-moss" /><div className="h-48 w-80 max-w-full rounded-t-full bg-moss" /><div className="h-32 bg-moss" />
    </div>
  );
}
export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="rise mx-auto max-w-6xl px-5 py-32">
      <h2 className="text-4xl">Ob-havo yuklanmadi</h2>
      <p className="my-4 text-beige">{message}</p>
      <button onClick={onRetry} className="bg-cream px-6 py-3 text-forest transition-transform duration-200 hover:-translate-y-0.5 hover:bg-beige active:translate-y-0">Qayta urinish</button>
    </div>
  );
}
