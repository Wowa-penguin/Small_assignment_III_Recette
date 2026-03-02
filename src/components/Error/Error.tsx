import "./error.css";

interface ErrorProps {
  message?: string;
}

const ErrorComponent = ({ message = "Something went wrong." }: ErrorProps) => {
  return (
    <div className="error-container">
      <div className="error-box">
        <h2>⚠️ Oops!</h2>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default ErrorComponent;
