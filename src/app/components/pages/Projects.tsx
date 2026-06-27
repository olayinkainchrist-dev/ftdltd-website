import { useState } from "react";
import { MapPin, Building } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function Projects() {
  const categories = ["All", "Commercial", "Residential", "Interior", "Industrial"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const projects = [
    {
      name: "X3M Ideas HQ",
      location: "Ikeja, Lagos",
      category: "Commercial",
      description: "Modern headquarters building featuring contemporary design and state-of-the-art facilities for a leading creative agency.",
      image: "https://images.unsplash.com/photo-1774979159518-7706ca7bb2e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Transmed Warehouse",
      location: "Lagos",
      category: "Industrial",
      description: "Large-scale warehouse facility designed for optimal logistics operations with efficient space utilization.",
      image: "https://images.unsplash.com/photo-1766936587760-fcc13617ca3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "First Bank Premium Lounge",
      location: "Lagos",
      category: "Interior",
      description: "Luxurious banking lounge interior designed to provide premium customer experience with elegant finishes.",
      image: "https://images.unsplash.com/photo-1763189158851-a12144e779b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Abbey Building Society Conversion",
      location: "Lagos",
      category: "Commercial",
      description: "Comprehensive renovation and conversion of existing building into modern banking facility.",
      image: "https://images.unsplash.com/photo-1769721209842-e46c60e7fbf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Phoenix Building - Insight Publicis",
      location: "Lagos",
      category: "Commercial",
      description: "Corporate office building with modern amenities and collaborative workspaces for advertising firm.",
      image: "https://images.unsplash.com/photo-1763189880933-8891f803608a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Residential Development - Nigeria",
      location: "Various Locations, Nigeria",
      category: "Residential",
      description: "Multiple high-quality residential properties across Nigeria featuring contemporary design and modern amenities.",
      image: "https://images.unsplash.com/photo-1762049297262-4eef6d6d4d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Residential Development - Congo",
      location: "Congo",
      category: "Residential",
      description: "Premium residential development in Congo delivering quality housing with international standards.",
      image: "https://images.unsplash.com/photo-1771834683942-a973fe0b5bf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Commercial Project - Cameroon",
      location: "Cameroon",
      category: "Commercial",
      description: "Commercial building project in Cameroon expanding our regional footprint with quality construction.",
      image: "https://images.unsplash.com/photo-1766157669142-b8724d7fdc36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      name: "Corporate Interior Fit-Out",
      location: "Lagos",
      category: "Interior",
      description: "Complete interior design and fit-out for corporate client featuring modern workspace solutions.",
      image: "https://images.unsplash.com/photo-1761877676992-0c232a7920f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1739599211500-74e04a9ca175?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Our projects"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">Our Projects</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            Showcasing our portfolio of exceptional projects across West and Central Africa
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 transition-colors font-medium ${
                  selectedCategory === category
                    ? "bg-[var(--green-600)] text-white"
                    : "bg-[var(--grey-100)] text-[var(--grey-700)] hover:bg-[var(--grey-200)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group cursor-pointer overflow-hidden bg-white border border-[var(--grey-200)] hover:shadow-xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[var(--green-600)] text-white text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[var(--grey-900)] mb-2">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-2 text-[var(--grey-600)] mb-4">
                    <MapPin size={16} />
                    <span className="text-sm">{project.location}</span>
                  </div>
                  <p className="text-[var(--grey-700)] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <Building className="w-16 h-16 text-[var(--grey-400)] mx-auto mb-4" />
              <p className="text-lg text-[var(--grey-600)]">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-50)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-6">
                Every Project Tells a Story
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                From concept to completion, each project in our portfolio represents our commitment to excellence, innovation, and client satisfaction.
              </p>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Whether it's a landmark commercial building, a luxury residential development, or a specialized industrial facility, we bring the same dedication and expertise to every project.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-4xl font-bold text-[var(--green-600)] mb-2">100+</div>
                  <p className="text-[var(--grey-700)]">Projects Delivered</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[var(--green-600)] mb-2">98%</div>
                  <p className="text-[var(--grey-700)]">Client Satisfaction</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[var(--green-600)] mb-2">3</div>
                  <p className="text-[var(--grey-700)]">Countries Served</p>
                </div>
                <div>
                  <div className="text-4xl font-bold text-[var(--green-600)] mb-2">50+</div>
                  <p className="text-[var(--grey-700)]">Corporate Clients</p>
                </div>
              </div>
            </div>
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1766936587760-fcc13617ca3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Project excellence"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
