import React, { useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowRight, Send, HelpCircle, ChevronDown, CheckCircle } from 'lucide-react';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/95 to-emerald-950/20 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
          alt="Office Background"
          className="w-full h-full object-cover opacity-20 fixed"
        />
        {/* Animated Orbs */}
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">

        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20" data-aos="fade-up">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-ping"></span>
            <span className="text-green-400 text-sm font-medium tracking-widest uppercase">We're Here to Help</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Let's Start a <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Conversation
            </span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
            Whether you have a question about features, pricing, or need a demo, our team is ready to answer all your questions.
          </p>
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-24">

          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl" data-aos="fade-right">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Send a Message</h2>
                <p className="text-gray-400 text-sm">We usually respond within 24 hours</p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Service Interest</label>
                  <select className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-5 py-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all appearance-none">
                    <option className="bg-gray-900">General Inquiry</option>
                    <option className="bg-gray-900">Construction</option>
                    <option className="bg-gray-900">Interior Design</option>
                    <option className="bg-gray-900">Renovation</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300 ml-1">Your Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-gray-900/50 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all resize-none"
                  placeholder="Tell us about your project goals..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-600 hover:to-cyan-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Right: Contact Info & Map */}
          <div className="lg:col-span-5 space-y-8" data-aos="fade-left">
            {/* Info Cards */}
            <div className="grid gap-4">
              {[
                {
                  icon: <MapPin className="h-5 w-5 text-emerald-400" />,
                  title: 'Visit Our Office',
                  content: 'Plot No 48, Shirdhi Sai Nagar, Karmanghat, Ranga Reddy 500079',
                  action: 'Get Directions'
                },
                {
                  icon: <Phone className="h-5 w-5 text-cyan-400" />,
                  title: 'Call Us Directly',
                  content: '9666071639, 9154938049',
                  action: 'Call Now'
                },
                {
                  icon: <Mail className="h-5 w-5 text-purple-400" />,
                  title: 'Email Us',
                  content: 'info@lvpinfra.com',
                  action: 'Send Email'
                },
                {
                  icon: <Clock className="h-5 w-5 text-amber-400" />,
                  title: 'Working Hours',
                  content: 'Mon-Sat: 09:00 AM - 07:00 PM',
                  action: null
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors p-6 rounded-2xl flex items-start space-x-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-2">{item.content}</p>
                    {item.action && (
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center cursor-pointer hover:text-emerald-300">
                        {item.action} <ArrowRight className="h-3 w-3 ml-1" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Preview */}
            <div className="bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-white/10 h-[300px] relative group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3322.760982545317!2d78.5500064751635!3d17.32631658355044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDE5JzM0LjciTiA3OMKwMzMnMDkuMyJF!5e1!3m2!1sen!2sin!4v1765872134819!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale group-hover:grayscale-0 transition-all duration-700"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Emergency Banner */}
        <div className="w-full bg-gradient-to-r from-red-900/80 to-rose-900/80 backdrop-blur-xl border border-red-500/20 rounded-3xl p-8 md:p-12 text-center mb-24 relative overflow-hidden" data-aos="zoom-in">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Emergency Support</h2>
            <p className="text-red-100 max-w-2xl mx-auto mb-8">
              Need immediate assistance with an ongoing project? Our emergency support team is here to help with urgent construction issues 24/7.
            </p>
            <button className="bg-white text-red-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
              Call Emergency Hotline
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto mb-20" data-aos="fade-up">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-400">Everything you need to know about working with us</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "How long does a typical project take?", a: "Project timelines vary widely based on scope. A standard room renovation might take 2-4 weeks, while a full home construction can take 6-12 months." },
              { q: "Do you provide free estimates?", a: "Yes! We offer completely free, no-obligation consultations and detailed cost estimates for all qualified leads." },
              { q: "Are you licensed and insured?", a: "Absolutely. LVP Infra is fully licensed and carries comprehensive liability insurance for your peace of mind." },
              { q: "What areas do you serve?", a: "We primarily assist clients across Hyderabad and the greater Telangana region, with capacity for special projects in neighboring states." }
            ].map((faq, i) => (
              <div key={i} className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:bg-white/10 transition-colors cursor-pointer group">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition-colors">{faq.q}</h3>
                  <ChevronDown className="h-5 w-5 text-gray-500 group-hover:text-emerald-400" />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Ready to work"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/90 hover:bg-gray-900/80 transition-colors duration-500"></div>

          <div className="relative z-10 py-20 px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Build Your Dream?</h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Don't wait to bring your vision to life. Contact our expert team today and let's discuss how we can make your project a success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-full font-bold shadow-lg shadow-emerald-500/25 transition-all transform hover:scale-105">
                Get Your Free Quote
              </button>
              <button className="bg-transparent border border-white/30 hover:border-white text-white px-10 py-4 rounded-full font-bold transition-all hover:bg-white/5">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;