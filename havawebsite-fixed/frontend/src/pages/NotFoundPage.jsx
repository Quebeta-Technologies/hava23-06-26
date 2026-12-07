import { Link, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
      <Header onQuoteClick={() => navigate("/contact")} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-hava-red font-bold text-sm uppercase tracking-wider mb-3">Error 404</p>
        <h1 className="text-4xl sm:text-5xl font-black text-charcoal mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          Page Not Found
        </h1>
        <p className="text-base text-slate-600 mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/" className="bg-hava-red hover:bg-hava-red/90 text-white font-bold px-6 py-3 rounded-xl">
            Go to Home
          </Link>
          <Link to="/products" className="border-2 border-hava-red text-hava-red hover:bg-hava-red/5 font-bold px-6 py-3 rounded-xl">
            View Products
          </Link>
          <Link to="/contact" className="border-2 border-slate-300 text-charcoal hover:bg-slate-50 font-bold px-6 py-3 rounded-xl">
            Contact Us
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
};
