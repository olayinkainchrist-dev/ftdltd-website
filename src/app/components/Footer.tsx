import { Link } from "react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--grey-900)] text-white">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[var(--green-600)] flex items-center justify-center">
                <span className="text-white font-bold">FT+D</span>
              </div>
              <span className="font-semibold text-xl">FT+D Ltd.</span>
            </div>
            <p className="text-[var(--grey-400)] mb-6">
              Building Excellence, Shaping the Future
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-[var(--grey-400)] hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="/services" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Services
              </Link>
              <Link to="/projects" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Projects
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <div className="flex flex-col gap-3">
              <Link to="/people" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Our People
              </Link>
              <Link to="/history" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Our History
              </Link>
              <Link to="/career" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Career
              </Link>
              <Link to="/contact" className="text-[var(--grey-400)] hover:text-white transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <div className="flex flex-col gap-3 text-[var(--grey-400)]">
              <div className="flex items-start gap-2">
                <MapPin size={20} className="mt-0.5 flex-shrink-0" />
                <span>32, Williams Awodein Street, Oko-Oba GRA Scheme 1, Agege, Lagos</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={20} />
                <span>08023148419, 07032610303</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={20} />
                <span>ftdlimited@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--grey-800)] mt-12 pt-8 text-center text-[var(--grey-400)]">
          <p>© {currentYear} First Trifecta Development Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
