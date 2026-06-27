import { Mail, Award } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function OurPeople() {
  const team = [
    {
      name: "Arc. Fabiyi Temidayo",
      role: "Director",
      certifications: ["ARCON Registered", "Project Management Professional"],
      bio: "Strategic director overseeing operations and ensuring seamless project execution. Expert in client relations and project coordination.",
    },
    {
      name: "Engr. Martins Osaghale",
      role: "Structural Engineer",
      certifications: ["COREN Registered", "Structural Engineering Specialist"],
      bio: "Leading structural engineer with expertise in complex multi-level structures and innovative engineering solutions.",
    },
    {
      name: "Engr. O. Odulade",
      role: "Consultant Engineer",
      certifications: ["COREN Registered", "Engineering Consultant"],
      bio: "Experienced consulting engineer providing expert technical guidance and ensuring projects meet the highest engineering standards.",
    },
    {
      name: "QS Lasisi Eedris",
      role: "Quantity Surveyor",
      certifications: ["NIQS Member", "Cost Management Specialist"],
      bio: "Expert quantity surveyor ensuring accurate cost estimation, budget management, and value optimization for all projects.",
    },
  ];

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1769721209842-e46c60e7fbf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Our team"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">Our People</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            Meet the experienced professionals driving excellence at FT+D
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-[var(--grey-700)] max-w-2xl mx-auto">
              A dynamic team of certified professionals dedicated to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white border border-[var(--grey-200)] hover:shadow-xl transition-all group"
              >
                <div className="relative h-80 bg-gradient-to-br from-[var(--green-600)] to-[var(--green-800)] overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-40 h-40 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
                      <span className="text-6xl font-bold text-white">
                        {member.name.charAt(member.name.indexOf(" ") + 1)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-[var(--grey-900)] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-lg text-[var(--green-600)] font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-[var(--grey-700)] leading-relaxed mb-6">
                    {member.bio}
                  </p>
                  <div className="space-y-2">
                    {member.certifications.map((cert, certIndex) => (
                      <div
                        key={certIndex}
                        className="flex items-center gap-2 text-sm text-[var(--grey-600)]"
                      >
                        <Award size={16} className="text-[var(--green-600)]" />
                        <span>{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-50)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-4">
              Why Our Team Stands Out
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 text-center border border-[var(--grey-200)]">
              <div className="w-16 h-16 bg-[var(--green-100)] flex items-center justify-center mx-auto mb-6 text-[var(--green-600)]">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--grey-900)] mb-3">
                Certified Professionals
              </h3>
              <p className="text-[var(--grey-700)] leading-relaxed">
                All team members hold relevant certifications and memberships with professional bodies including ARCON, COREN, and NIQS.
              </p>
            </div>
            <div className="bg-white p-8 text-center border border-[var(--grey-200)]">
              <div className="w-16 h-16 bg-[var(--green-100)] flex items-center justify-center mx-auto mb-6 text-[var(--green-600)]">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--grey-900)] mb-3">
                Diverse Expertise
              </h3>
              <p className="text-[var(--grey-700)] leading-relaxed">
                Our interdisciplinary team brings together architecture, engineering, and project management expertise for comprehensive solutions.
              </p>
            </div>
            <div className="bg-white p-8 text-center border border-[var(--grey-200)]">
              <div className="w-16 h-16 bg-[var(--green-100)] flex items-center justify-center mx-auto mb-6 text-[var(--green-600)]">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--grey-900)] mb-3">
                Proven Track Record
              </h3>
              <p className="text-[var(--grey-700)] leading-relaxed">
                Years of combined experience delivering successful projects across Nigeria, Congo, and Cameroon.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--green-600)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 text-center">
          <Mail className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl text-[var(--green-100)] mb-8 max-w-2xl mx-auto">
            We're always looking for talented professionals to join our growing team
          </p>
          <a
            href="/career"
            className="inline-block px-8 py-4 bg-white text-[var(--green-600)] hover:bg-[var(--grey-100)] transition-colors font-medium"
          >
            View Career Opportunities
          </a>
        </div>
      </section>
    </div>
  );
}
