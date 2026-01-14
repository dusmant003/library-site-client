import { Phone, Mail, MapPin, Clock } from "lucide-react";

const contactDetails = [
  { icon: <Phone size={32} />, label: "Phone", value: "+91 1234567890" },
  { icon: <Mail size={32} />, label: "Email", value: "support@library.com" },
  { icon: <MapPin size={32} />, label: "Address", value: "Bhubaneswar, India" },
  { icon: <Clock size={32} />, label: "Hours", value: "Mon - Sat, 9:00 AM - 6:00 PM" },
];

const ContactInfo = () => {
  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-5xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {contactDetails.map((item, i) => (
          <div
            key={i}
            data-aos="fade-up"
            data-aos-delay={i * 150}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition"
          >
            <div className="flex justify-center mb-4 text-blue-400">
              {item.icon}
            </div>
            <h3 className="text-lg font-semibold">{item.label}</h3>
            <p className="text-white/70 mt-1">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ContactInfo;
