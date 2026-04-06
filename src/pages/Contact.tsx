import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  const faqs = [
    {
      q: "How do I register as a farmer?",
      a: "Click on 'Get Started' or 'Register' at the top right, select 'Farmer' as your role, and fill in your basic details. It takes less than 2 minutes."
    },
    {
      q: "Is there any fee to join the platform?",
      a: "Registration is completely free for farmers. We charge a nominal transaction fee only when a successful trade happens."
    },
    {
      q: "How are payments handled?",
      a: "Payments are processed securely through our platform. Once the buyer confirms receipt of the produce, the funds are released to the farmer's linked bank account."
    },
    {
      q: "Can I rent equipment without being a registered farmer?",
      a: "No, to ensure security and trust within our ecosystem, all users must be registered and verified before accessing services."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-earth-900 mb-4">Contact & Support</h1>
        <p className="text-earth-600 text-lg">We're here to help. Reach out to us with any questions or concerns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl border border-earth-100 shadow-sm">
          <h2 className="text-2xl font-heading font-semibold text-earth-900 mb-6">Send us a message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-earth-800 mb-2">Your Name</label>
              <input
                type="text"
                required
                className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5 bg-earth-50/50"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-800 mb-2">Email Address</label>
              <input
                type="email"
                required
                className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5 bg-earth-50/50"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-earth-800 mb-2">Message</label>
              <textarea
                required
                rows={4}
                className="w-full border-earth-200 rounded-xl focus:ring-earth-500 focus:border-earth-500 py-2.5 bg-earth-50/50 resize-none"
                placeholder="How can we help you?"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 py-3 px-4 bg-earth-600 hover:bg-earth-700 text-white rounded-xl font-medium transition-colors shadow-sm"
            >
              Send Message <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Contact Info & FAQ */}
        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-heading font-semibold text-earth-900 mb-6">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-earth-50 rounded-xl text-earth-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-earth-900">Office Address</h3>
                  <p className="text-earth-600">123 Agri Hub, Tech Park<br />Bangalore, Karnataka 560001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-earth-50 rounded-xl text-earth-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-earth-900">Phone</h3>
                  <p className="text-earth-600">+91 98765 43210<br />Mon-Fri, 9am - 6pm</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-earth-50 rounded-xl text-earth-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-medium text-earth-900">Email</h3>
                  <p className="text-earth-600">support@bpatilagriconnect.com</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-semibold text-earth-900 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-xl border border-earth-100 shadow-sm">
                  <h3 className="font-medium text-earth-900 mb-2">{faq.q}</h3>
                  <p className="text-earth-600 text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
