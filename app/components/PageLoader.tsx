import Loader from "./Loader";

type PageLoaderProps = {
  show: boolean;
};

export default function PageLoader({ show }: PageLoaderProps) {
  if (!show) return null;

  return (
    <div className="page-loader-overlay" aria-live="polite" aria-busy="true">
      <Loader size={72} className="py-0" />
    </div>
  );
}
