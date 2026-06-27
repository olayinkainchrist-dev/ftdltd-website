import { Ruler, Building2, ClipboardCheck, Check, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function Services() {
  const mainServices = [
    {
      icon: <Ruler className="w-12 h-12" />,
      title: "Architecture",
      description: "Innovative architectural design that combines aesthetics, functionality, and sustainability. Our architects create spaces that inspire and endure.",
      features: [
        "Concept development & design",
        "3D visualization & modeling",
        "Building regulations compliance",
        "Sustainable design solutions",
        "Interior space planning",
      ],
      image: "https://images.unsplash.com/photo-1774979159518-7706ca7bb2e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Construction",
      description: "Professional construction services delivering projects on time and within budget. We handle everything from ground breaking to final handover.",
      features: [
        "Residential construction",
        "Commercial building",
        "Industrial facilities",
        "Renovation & refurbishment",
        "Quality assurance & control",
      ],
      image: "https://images.unsplash.com/photo-1766936587760-fcc13617ca3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      icon: <ClipboardCheck className="w-12 h-12" />,
      title: "Project Management",
      description: "Comprehensive project management ensuring seamless coordination from planning through completion. We keep your project on track and stakeholders informed.",
      features: [
        "Project planning & scheduling",
        "Budget management & control",
        "Contractor coordination",
        "Risk management",
        "Quality & safety oversight",
      ],
      image: "https://images.unsplash.com/photo-1763189158851-a12144e779b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  const specializations = [
    { name: "Residential Buildings", description: "Custom homes and multi-family developments" },
    { name: "Commercial Spaces", description: "Office buildings and retail centers" },
    { name: "Corporate Interiors", description: "Modern workplace design and fit-outs" },
    { name: "Multi-level Structures", description: "High-rise buildings and complexes" },
    { name: "Hotels & Hospitality", description: "Luxury accommodations and facilities" },
    { name: "Warehouses", description: "Industrial and logistics facilities" },
  ];

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761877676992-0c232a7920f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Our services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">Our Services</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            Comprehensive solutions for all your construction and architecture needs
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              Core Services
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              Integrated service delivery tailored to your specific needs
            </p>
          </div>

          <div className="space-y-20">
            {mainServices.map((service, index) => (
              <div key={index}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className={index % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
                    <div className="w-20 h-20 bg-[var(--green-100)] flex items-center justify-center text-[var(--green-600)] mb-6">
                      {service.icon}
                    </div>
                    <h3 className="text-3xl font-bold text-[var(--grey-900)] mb-4">
                      {service.title}
                    </h3>
                    <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-[var(--green-600)] flex items-center justify-center flex-shrink-0">
                            <Check className="text-white" size={16} />
                          </div>
                          <span className="text-[var(--grey-700)]">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={index % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
                    <div className="relative h-96">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-50)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              Project Specializations
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              Expertise across diverse building types and sectors
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specializations.map((spec, index) => (
              <div
                key={index}
                className="bg-white p-8 hover:shadow-lg transition-all border-l-4 border-[var(--green-600)]"
              >
                <h3 className="text-xl font-semibold text-[var(--grey-900)] mb-2">
                  {spec.name}
                </h3>
                <p className="text-[var(--grey-700)]">{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-6">
                Integrated Service Delivery
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                At FT+D Ltd, we offer integrated solutions that combine architecture, construction, and project management into a seamless delivery process. This approach ensures better coordination, reduced delays, and superior outcomes.
              </p>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Our interdisciplinary team works collaboratively from concept to completion, ensuring your vision is realized with precision and professionalism.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-[var(--green-600)] flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--grey-900)] mb-1">End-to-End Solutions</h4>
                    <p className="text-[var(--grey-700)]">Complete project delivery from initial design through final handover</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-[var(--green-600)] flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--grey-900)] mb-1">Client-Focused Approach</h4>
                    <p className="text-[var(--grey-700)]">Tailored solutions that align with your specific requirements and goals</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-[var(--green-600)] flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white" size={18} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[var(--grey-900)] mb-1">Quality Assurance</h4>
                    <p className="text-[var(--grey-700)]">Rigorous standards at every stage ensuring exceptional results</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1769721209842-e46c60e7fbf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Integrated services"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--green-600)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-[var(--green-100)] mb-8 max-w-2xl mx-auto">
            Let's discuss your project requirements and how our services can bring your vision to life
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--green-600)] hover:bg-[var(--grey-100)] transition-colors font-medium"
          >
            Contact Us Today <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
