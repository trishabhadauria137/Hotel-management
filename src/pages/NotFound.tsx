import { Link } from "react-router-dom";
import { FaHouse } from "react-icons/fa6";
import Layout from "../components/layout/Layout";
import Button from "../components/common/Button";

const NotFound = () => {
  return (
    <Layout>
      <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-6 text-center">
        <span className="font-display text-8xl font-extrabold text-brand-primary/15">
          404
        </span>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-light">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/" className="mt-8">
          <Button>
            <FaHouse className="text-xs" />
            Back to Home
          </Button>
        </Link>
      </div>
    </Layout>
  );
};

export default NotFound;
