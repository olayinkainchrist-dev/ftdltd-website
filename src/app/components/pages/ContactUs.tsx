import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Address",
      content: "32, Williams Awodein Street, Oko-Oba GRA Scheme 1, Agege, Lagos, Nigeria",
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      content: "08023148419, 07032610303",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      content: "ftdlimited@gmail.com",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Business Hours",
      content: "Monday - Friday: 8:00 AM - 5:00 PM",
    },
  ];

  return (
    <div className="w-full">
      <section className="relative h-[400px] bg-[var(--grey-900)] flex items-center">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1766936587760-fcc13617ca3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Contact us"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <h1 className="text-5xl lg:text-6xl font-bold text-white">Contact Us</h1>
          <p className="text-xl text-[var(--grey-300)] mt-4 max-w-2xl">
            Let's discuss how we can bring your vision to life
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-[var(--grey-900)] mb-6">
                Get in Touch
              </h2>
              <p className="text-lg text-[var(--grey-700)] mb-8 leading-relaxed">
                Have a project in mind? We'd love to hear from you. Fill out the form and our team will get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[var(--green-100)] flex items-center justify-center flex-shrink-0 text-[var(--green-600)]">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--grey-900)] mb-1">
                        {info.title}
                      </h3>
                      <p className="text-[var(--grey-700)]">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-[var(--grey-50)] border-l-4 border-[var(--green-600)]">
                <h3 className="font-semibold text-[var(--grey-900)] mb-2">
                  Website
                </h3>
                <a
                  href="http://www.ftdltd.com.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--green-600)] hover:text-[var(--green-700)]"
                >
                  www.ftdltd.com.ng
                </a>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[var(--grey-900)] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[var(--grey-300)] focus:border-[var(--green-600)] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-[var(--grey-900)] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[var(--grey-300)] focus:border-[var(--green-600)] focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-[var(--grey-900)] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[var(--grey-300)] focus:border-[var(--green-600)] focus:outline-none transition-colors"
                    placeholder="+234 xxx xxx xxxx"
                  />
                </div>

                <div>
                  <label className="block text-[var(--grey-900)] mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-[var(--grey-300)] focus:border-[var(--green-600)] focus:outline-none transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="project">New Project</option>
                    <option value="career">Career Opportunities</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[var(--grey-900)] mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-[var(--grey-300)] focus:border-[var(--green-600)] focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[var(--green-600)] text-white hover:bg-[var(--green-700)] transition-colors flex items-center justify-center gap-2"
                >
                  Send Message <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--green-600)] text-white">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-[var(--green-100)] mb-8 max-w-2xl mx-auto">
            Whether you're planning a new construction, renovation, or need architectural services, we're here to help turn your vision into reality.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:08023148419"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[var(--green-600)] hover:bg-[var(--grey-100)] transition-colors font-medium"
            >
              <Phone size={20} />
              Call Us Now
            </a>
            <a
              href="mailto:ftdlimited@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[var(--green-600)] transition-colors font-medium"
            >
              <Mail size={20} />
              Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
