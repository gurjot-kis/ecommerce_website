type LoaderProps = {
  size?: number;
  className?: string;
};

export default function Loader({ size = 48, className = "" }: LoaderProps) {
  return (
    <div
      className={`d-flex justify-content-center align-items-center py-4 ${className}`}
      role="status"
      aria-label="Loading"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid"
        width={size}
        height={size}
        style={{ shapeRendering: "auto", display: "block" }}
      >
        <path
          stroke="none"
          fill="#16a34a"
          d="M10 50A40 40 0 0 0 90 50A40 42 0 0 1 10 50"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            dur="1s"
            repeatCount="indefinite"
            keyTimes="0;1"
            values="0 50 51;360 50 51"
          />
        </path>
      </svg>
    </div>
  );
}
