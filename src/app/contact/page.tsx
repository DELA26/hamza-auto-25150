"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: "+233 20 132 2740",
    desc: "Mon - Sat, 8am - 6pm GMT",
    action: "tel:+233201322740",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "+233 20 132 2740",
    desc: "Chat with us anytime",
    action: "https://wa.me/233201322740",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@hamzaauto.com",
    desc: "We reply within 24 hours",
    action: "mailto:info@hamzaauto.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Tema, Greater Accra",
    desc: "Ghana, West Africa",
    action: "https://maps.google.com/?q=Tema,Ghana",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Get in Touch"
          title="Contact Us"
          subtitle="Have questions about importing a car? We're here to help. Reach out to us through any of these channels."
        />

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {contactInfo.map((info, i) => (
            <motion.a
              key={info.title}
              href={info.action}
              target={info.action.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-6 bg-surface rounded-2xl border border-border hover:border-gold/40 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <info.icon className="w-6 h-6 text-background" />
              </div>
              <h4 className="font-bold text-foreground mb-1">{info.title}</h4>
              <p className="text-sm text-gold font-medium">{info.value}</p>
              <p className="text-xs text-muted mt-1">{info.desc}</p>
            </motion.a>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full p-12 bg-surface rounded-2xl border border-border text-center">
                <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-background" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted mb-6">
                  We&apos;ll get back to you within 24 hours. Check your email for our response.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                  }}
                  className="px-6 py-2.5 border border-gold/30 text-gold rounded-xl hover:bg-gold/10 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 bg-surface rounded-2xl border border-border space-y-4"
              >
                <h3 className="text-xl font-bold text-foreground mb-2">Send Us a Message</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted mb-1.5">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted mb-1.5">Subject *</label>
                  <select
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                  >
                    <option value="">Select a topic</option>
                    <option value="inquiry">General Inquiry</option>
                    <option value="order">Order Question</option>
                    <option value="custom">Custom Order Request</option>
                    <option value="payment">Payment Issue</option>
                    <option value="tracking">Tracking Help</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </motion.div>

          {/* Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-square sm:aspect-video lg:aspect-square rounded-2xl overflow-hidden border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127066.5768490085!2d-0.05508!3d5.6698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf834a16db1c35%3A0x6f84b38e1b5cf5b4!2sTema%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-6 bg-surface rounded-2xl border border-border">
              <h4 className="font-bold text-foreground mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold" /> Business Hours
              </h4>
              <div className="space-y-2">
                {[
                  { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
                  { day: "Saturday", hours: "9:00 AM - 4:00 PM" },
                  { day: "Sunday", hours: "Closed" },
                ].map((row) => (
                  <div key={row.day} className="flex justify-between text-sm">
                    <span className="text-muted">{row.day}</span>
                    <span className="text-foreground font-medium">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
