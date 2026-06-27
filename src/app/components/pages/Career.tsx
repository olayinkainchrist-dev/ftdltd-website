import { Briefcase, TrendingUp, Users, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function Career() {
  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Career Growth",
      description: "Clear career progression paths with opportunities for advancement and professional development.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Collaborative Culture",
      description: "Work with talented professionals in a supportive, team-oriented environment.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Challenging Projects",
      description: "Engage with diverse, high-profile projects that push the boundaries of architecture and construction.",
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Competitive Package",
      description: "Attractive compensation and benefits package commensurate with experience.",
    },
  ];

  const openings = [
    {
      title: "Senior Architect",
      department: "Architecture",
      location: "Lagos, Nigeria",
      type: "Full-time",
      description: "We're seeking an experienced architect to lead design projects and mentor junior team members.",
    },
    {
      title: "Project Manager",
      department: "Project Management",
      location: "Lagos, Nigeria",
      type: "Full-time",
      description: "Experienced project manager needed to oversee multiple construction projects across Nigeria.",
    },
    {
      title: "Structural Engineer",
      department: "Engineering",
      location: "Lagos, Nigeria",
      type: "Full-time",
      description: "Join our engineering team to design and oversee structural systems for diverse building projects.",
    },
    {
      title: "Quantity Surveyor",
      department: "Construction",
      location: "Lagos, Nigeria",
      type: "Full-time",
      description: "Experienced QS needed for cost estimation, budget management, and project financial oversight.",
    },
  ];

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761877676992-0c232a7920f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Career at FT+D"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">Career</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            Join our team and build your future with FT+D Ltd
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-6">
                Why Work at FT+D?
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                At FT+D Ltd, we believe our people are our greatest asset. We foster a dynamic and challenging work environment where innovation thrives and excellence is the standard.
              </p>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Join a team of passionate professionals working on landmark projects across West and Central Africa. We offer opportunities for growth, learning, and making a real impact in the construction and architecture industry.
              </p>
              <p className="text-lg text-[var(--grey-700)] leading-relaxed">
                Whether you're an experienced professional or just starting your career, FT+D provides the platform to develop your skills, expand your expertise, and achieve your career goals.
              </p>
            </div>
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1763189880933-8891f803608a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Working at FT+D"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-50)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              Comprehensive benefits and opportunities for professional growth
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white p-8 text-center hover:shadow-lg transition-shadow border border-[var(--grey-200)]"
              >
                <div className="w-16 h-16 bg-[var(--green-100)] flex items-center justify-center mx-auto mb-6 text-[var(--green-600)]">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-[var(--grey-900)] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-[var(--grey-700)] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              Current Openings
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              Explore opportunities to join our team
            </p>
          </div>
          <div className="space-y-6">
            {openings.map((job, index) => (
              <div
                key={index}
                className="bg-white border border-[var(--grey-200)] p-8 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-[var(--grey-900)] mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-[var(--grey-600)] mb-4">
                      <span className="flex items-center gap-1">
                        <Briefcase size={16} />
                        {job.department}
                      </span>
                      <span>• {job.location}</span>
                      <span>• {job.type}</span>
                    </div>
                    <p className="text-[var(--grey-700)] leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="flex items-center gap-2 px-6 py-3 bg-[var(--green-600)] text-white hover:bg-[var(--green-700)] transition-colors whitespace-nowrap self-start lg:self-center"
                  >
                    Apply Now <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-900)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Culture</h2>
              <p className="text-lg text-[var(--grey-300)] mb-6 leading-relaxed">
                We cultivate a workplace that values innovation, collaboration, and excellence. Our team thrives on challenging projects, continuous learning, and a shared commitment to delivering exceptional results.
              </p>
              <p className="text-lg text-[var(--grey-300)] mb-6 leading-relaxed">
                At FT+D, diversity and inclusion are core values. We believe different perspectives drive innovation and create better solutions for our clients.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 p-6 backdrop-blur-sm">
                <h4 className="font-semibold text-xl mb-2">Innovation</h4>
                <p className="text-[var(--grey-300)]">
                  We encourage creative thinking and embrace new technologies to stay ahead in the industry.
                </p>
              </div>
              <div className="bg-white/10 p-6 backdrop-blur-sm">
                <h4 className="font-semibold text-xl mb-2">Excellence</h4>
                <p className="text-[var(--grey-300)]">
                  We maintain the highest standards in everything we do, from design to delivery.
                </p>
              </div>
              <div className="bg-white/10 p-6 backdrop-blur-sm">
                <h4 className="font-semibold text-xl mb-2">Growth</h4>
                <p className="text-[var(--grey-300)]">
                  We invest in our people through training, mentorship, and career development opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--green-600)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 text-center">
          <h2 className="text-4xl font-bold mb-6">Don't See the Right Role?</h2>
          <p className="text-xl text-[var(--green-100)] mb-8 max-w-2xl mx-auto">
            We're always interested in hearing from talented professionals. Send us your resume and let's talk about future opportunities.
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
