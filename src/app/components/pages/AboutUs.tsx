import { Target, Eye, Award, Users } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function AboutUs() {
  const values = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality",
      description: "We maintain the highest standards in every project, ensuring excellence in design and execution.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation",
      description: "Leveraging cutting-edge solutions and creative approaches to deliver exceptional results.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Reliability",
      description: "Building lasting relationships through consistent delivery and unwavering commitment.",
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Excellence",
      description: "Pursuing perfection in every detail, from initial concept to final completion.",
    },
  ];

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1763189158851-a12144e779b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="About FT+D"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">About Us</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            Building a legacy of excellence in Nigerian construction and architecture
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                First Trifecta Development Limited (FT+D Ltd) is a fully-fledged Nigerian company specialising in Architecture, Construction, and Project Management services. We are an interdisciplinary company offering comprehensive solutions across diverse sectors.
              </p>
              <p className="text-lg text-[var(--grey-700)] mb-6 leading-relaxed">
                Our flexible structure allows us to adapt to the unique needs of each client, delivering tailored solutions that exceed expectations. We pride ourselves on our client-focused delivery approach, ensuring every project receives the attention and expertise it deserves.
              </p>
              <p className="text-lg text-[var(--grey-700)] leading-relaxed">
                With successful projects spanning Nigeria, Congo, and Cameroon, we have established ourselves as a trusted partner for organizations seeking excellence in construction and architectural services.
              </p>
            </div>
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762049297262-4eef6d6d4d7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="FT+D building"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-50)]">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-12 text-center">
            Our Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border-l-4 border-[var(--green-600)]">
              <h3 className="text-2xl font-semibold text-[var(--grey-900)] mb-4">
                Strategic Alliances
              </h3>
              <p className="text-[var(--grey-700)] leading-relaxed">
                We collaborate with leading consultants and industry experts to bring world-class expertise to every project, ensuring the highest standards of delivery.
              </p>
            </div>
            <div className="bg-white p-8 border-l-4 border-[var(--green-600)]">
              <h3 className="text-2xl font-semibold text-[var(--grey-900)] mb-4">
                Design Collaboration
              </h3>
              <p className="text-[var(--grey-700)] leading-relaxed">
                Our weekly design collaboration sessions ensure continuous innovation and refinement, keeping projects aligned with client vision and industry best practices.
              </p>
            </div>
            <div className="bg-white p-8 border-l-4 border-[var(--green-600)]">
              <h3 className="text-2xl font-semibold text-[var(--grey-900)] mb-4">
                Proactive Planning
              </h3>
              <p className="text-[var(--grey-700)] leading-relaxed">
                We believe in anticipating challenges and opportunities, implementing forward-thinking strategies that ensure projects stay on track and exceed expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1771834683942-a973fe0b5bf8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Our vision"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-6">
                Our Mission & Vision
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--green-600)] mb-3">
                    Mission
                  </h3>
                  <p className="text-lg text-[var(--grey-700)] leading-relaxed">
                    To deliver exceptional architecture, construction, and project management services that transform spaces and exceed client expectations through innovation, quality, and unwavering commitment to excellence.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--green-600)] mb-3">
                    Vision
                  </h3>
                  <p className="text-lg text-[var(--grey-700)] leading-relaxed">
                    To be West Africa's most trusted and innovative construction and architecture firm, renowned for shaping the future of urban development and creating landmark structures that stand the test of time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--grey-900)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-[var(--grey-400)] max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-[var(--green-600)] flex items-center justify-center mx-auto mb-6 text-white">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                <p className="text-[var(--grey-400)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
