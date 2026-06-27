import { Check } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function OurHistory() {
  const timeline = [
    {
      year: "Foundation Years",
      title: "Establishing Excellence",
      description: "FT+D Ltd was founded with a vision to transform the Nigerian construction and architecture landscape. We started with a small team of dedicated professionals committed to delivering quality.",
      achievements: [
        "Company establishment in Lagos",
        "First major residential project",
        "Initial team assembly",
      ],
    },
    {
      year: "Growth Phase",
      title: "Expanding Horizons",
      description: "Our reputation for quality and reliability led to significant growth. We expanded our service offerings and began taking on larger, more complex projects across Nigeria.",
      achievements: [
        "First commercial building project",
        "Team expansion to include specialists",
        "Multiple successful project deliveries",
      ],
    },
    {
      year: "Regional Expansion",
      title: "Going International",
      description: "Building on our success in Nigeria, we expanded operations to Congo and Cameroon, delivering high-quality projects across West and Central Africa.",
      achievements: [
        "First international project in Congo",
        "Cameroon market entry",
        "Strategic partnerships established",
      ],
    },
    {
      year: "Industry Leadership",
      title: "Setting Standards",
      description: "Today, FT+D Ltd is recognized as a leader in construction and architecture, having delivered numerous landmark projects for prestigious clients including First Bank, Nigerian Breweries, and Nokia.",
      achievements: [
        "Portfolio of 100+ successful projects",
        "Partnership with major corporations",
        "Award-winning designs and construction",
      ],
    },
  ];

  const milestones = [
    {
      number: "100+",
      label: "Projects Completed",
    },
    {
      number: "15+",
      label: "Years Experience",
    },
    {
      number: "3",
      label: "Countries Served",
    },
    {
      number: "50+",
      label: "Major Clients",
    },
  ];

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1739599211500-74e04a9ca175?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Our history"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">Our History</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            A journey of growth, innovation, and excellence
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              From humble beginnings to regional leadership in construction and architecture
            </p>
          </div>

          <div className="space-y-16">
            {timeline.map((phase, index) => (
              <div key={index} className="relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div className={index % 2 === 0 ? "lg:order-1" : "lg:order-2"}>
                    <div className="inline-block px-4 py-2 bg-[var(--green-100)] text-[var(--green-600)] font-semibold mb-4">
                      {phase.year}
                    </div>
                    <h3 className="text-3xl font-bold text-[var(--grey-900)] mb-4">
                      {phase.title}
                    </h3>
                    <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                      {phase.description}
                    </p>
                    <div className="space-y-3">
                      {phase.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-[var(--green-600)] flex items-center justify-center flex-shrink-0">
                            <Check className="text-white" size={16} />
                          </div>
                          <span className="text-[var(--grey-700)]">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={index % 2 === 0 ? "lg:order-2" : "lg:order-1"}>
                    <div className="relative h-80 bg-gradient-to-br from-[var(--green-600)] to-[var(--green-800)]">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-8xl font-bold text-white/20">
                          {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {index < timeline.length - 1 && (
                  <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-8 w-0.5 h-16 bg-[var(--green-300)]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-900)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">By The Numbers</h2>
            <p className="text-lg text-[var(--grey-400)] max-w-2xl mx-auto">
              Our achievements speak for themselves
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl lg:text-6xl font-bold text-[var(--green-400)] mb-4">
                  {milestone.number}
                </div>
                <div className="text-lg text-[var(--grey-400)]">{milestone.label}</div>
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
                Diverse Portfolio Across Borders
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Our journey has taken us across multiple countries and sectors, from residential developments to large-scale commercial projects, warehouses to hotels.
              </p>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Each project has contributed to our expertise, refined our processes, and strengthened our commitment to excellence in architecture and construction.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[var(--grey-50)] p-6 border-l-4 border-[var(--green-600)]">
                  <h4 className="font-semibold text-[var(--grey-900)] mb-2">Nigeria</h4>
                  <p className="text-sm text-[var(--grey-700)]">Headquarters & major projects</p>
                </div>
                <div className="bg-[var(--grey-50)] p-6 border-l-4 border-[var(--green-600)]">
                  <h4 className="font-semibold text-[var(--grey-900)] mb-2">Congo</h4>
                  <p className="text-sm text-[var(--grey-700)]">Residential developments</p>
                </div>
                <div className="bg-[var(--grey-50)] p-6 border-l-4 border-[var(--green-600)]">
                  <h4 className="font-semibold text-[var(--grey-900)] mb-2">Cameroon</h4>
                  <p className="text-sm text-[var(--grey-700)]">Commercial projects</p>
                </div>
                <div className="bg-[var(--grey-50)] p-6 border-l-4 border-[var(--green-600)]">
                  <h4 className="font-semibold text-[var(--grey-900)] mb-2">Future</h4>
                  <p className="text-sm text-[var(--grey-700)]">Continued expansion</p>
                </div>
              </div>
            </div>
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763189880933-8891f803608a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Our projects"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
