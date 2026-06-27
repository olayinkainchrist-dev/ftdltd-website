import { Link } from "react-router";
import { ArrowRight, Building2, Ruler, ClipboardCheck, Check } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function Home() {
  const services = [
    {
      icon: <Ruler className="w-8 h-8" />,
      title: "Architecture",
      description: "Innovative design solutions that blend aesthetics with functionality for modern living and working spaces.",
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Construction",
      description: "Expert construction services delivering quality projects on time, with precision and professionalism.",
    },
    {
      icon: <ClipboardCheck className="w-8 h-8" />,
      title: "Project Management",
      description: "End-to-end project oversight ensuring seamless execution from concept to completion.",
    },
  ];

  const expertise = [
    "Residential Development",
    "Commercial Buildings",
    "Corporate Interiors",
    "Multi-level Structures",
    "Hotels & Hospitality",
    "Warehouses & Industrial",
  ];

  const featuredProjects = [
    {
      name: "X3M Ideas HQ",
      location: "Ikeja, Lagos",
      category: "Commercial",
      image: "https://images.unsplash.com/photo-1774979159518-7706ca7bb2e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "First Bank Premium Lounge",
      location: "Lagos",
      category: "Interior Design",
      image: "https://images.unsplash.com/photo-1766936587760-fcc13617ca3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Phoenix Building",
      location: "Insight Publicis",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1769721209842-e46c60e7fbf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  const clients = [
    "First Bank of Nigeria",
    "Nigerian Breweries",
    "Etisalat",
    "British American Tobacco",
    "FCMB",
    "Nokia",
    "Insight Communications",
    "Troyka Group",
  ];

  return (
    <div className="w-full">
      <section className="relative h-[600px] lg:h-[700px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-30">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761877676992-0c232a7920f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Modern architecture"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Building Excellence, Shaping the Future
            </h1>
            <p className="text-xl text-[var(--grey-300)] mb-8">
              FT+D Ltd is a fully-fledged Nigerian company specialising in Architecture, Construction, and Project Management services.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="px-8 py-4 bg-[var(--green-600)] text-white hover:bg-[var(--green-700)] transition-colors flex items-center gap-2"
              >
                View Projects <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white text-[var(--grey-900)] hover:bg-[var(--grey-100)] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[var(--grey-900)] mb-6">
                About FT+D Ltd
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                First Trifecta Development Limited is an interdisciplinary company offering comprehensive solutions in architecture, construction, and project management. We pride ourselves on our flexible structure and client-focused approach.
              </p>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Our strategic alliances with leading consultants and weekly design collaboration sessions ensure we deliver exceptional results through proactive planning and innovative solutions.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[var(--green-600)] hover:text-[var(--green-700)] font-medium"
              >
                Learn more about us <ArrowRight size={20} />
              </Link>
            </div>
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1766157669142-b8724d7fdc36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Construction site"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-50)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--grey-900)] mb-4">
              Our Services
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              Comprehensive solutions tailored to your project needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 hover:shadow-xl transition-shadow group cursor-pointer border border-[var(--grey-200)]"
              >
                <div className="w-16 h-16 bg-[var(--green-100)] flex items-center justify-center mb-6 text-[var(--green-600)] group-hover:bg-[var(--green-600)] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-[var(--grey-900)] mb-4">
                  {service.title}
                </h3>
                <p className="text-[var(--grey-700)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[var(--green-600)] hover:text-[var(--green-700)] font-medium"
            >
              View all services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--grey-900)] mb-4">
              Our Expertise
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              Delivering excellence across diverse project types
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertise.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-6 bg-[var(--grey-50)] hover:bg-[var(--green-50)] transition-colors border border-[var(--grey-200)]"
              >
                <div className="w-10 h-10 bg-[var(--green-600)] flex items-center justify-center flex-shrink-0">
                  <Check className="text-white" size={20} />
                </div>
                <span className="text-lg font-medium text-[var(--grey-900)]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-900)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-[var(--grey-400)] max-w-2xl mx-auto">
              Showcasing our commitment to quality and innovation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <div
                key={index}
                className="group cursor-pointer overflow-hidden bg-[var(--grey-800)]"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-6">
                  <span className="text-sm text-[var(--green-400)] font-medium">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-semibold text-white mt-2 mb-1">
                    {project.name}
                  </h3>
                  <p className="text-[var(--grey-400)]">{project.location}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[var(--green-400)] hover:text-[var(--green-300)] font-medium"
            >
              View all projects <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--grey-900)] mb-4">
              Trusted by Leading Organizations
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {clients.map((client, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 bg-[var(--grey-50)] hover:bg-[var(--green-50)] transition-colors border border-[var(--grey-200)] min-h-[120px]"
              >
                <span className="text-center font-medium text-[var(--grey-700)]">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--green-600)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-[var(--green-100)] mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your vision to life with our expertise in architecture, construction, and project management.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--green-600)] hover:bg-[var(--grey-100)] transition-colors font-medium"
          >
            Get in Touch <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
