import { Link, useNavigate } from "react-router";
import { Building2, Search, GitCompare, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { motion } from "motion/react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center transform group-hover:scale-105 transition-transform">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              ImmoVision
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/search"
              className="text-neutral-600 hover:text-blue-600 transition-colors flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              Rechercher
            </Link>
            <Link
              to="/compare"
              className="text-neutral-600 hover:text-blue-600 transition-colors flex items-center gap-2"
            >
              <GitCompare className="w-4 h-4" />
              Comparer
            </Link>
            <Button
              onClick={() => navigate("/search")}
              className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900"
            >
              Trouver mon bien
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-neutral-100"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 space-y-3"
          >
            <Link
              to="/search"
              className="block text-neutral-600 hover:text-blue-600 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Search className="w-4 h-4 inline mr-2" />
              Rechercher
            </Link>
            <Link
              to="/compare"
              className="block text-neutral-600 hover:text-blue-600 transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <GitCompare className="w-4 h-4 inline mr-2" />
              Comparer
            </Link>
            <Button
              onClick={() => {
                navigate("/search");
                setMobileMenuOpen(false);
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-blue-800"
            >
              Trouver mon bien
            </Button>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
