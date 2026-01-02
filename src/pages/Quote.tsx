import QuoteForm from '../components/QuoteForm';
import { Phone, Mail, Clock, CheckCircle, Shield, Star, Zap } from 'lucide-react';

const Quote = () => {
  const benefits = [
    {
      icon: <Zap className="h-5 w-5 text-yellow-400" />,
      title: "Fast Response",
      desc: "Get a detailed quote within 24 hours"
    },
    {
      icon: <Shield className="h-5 w-5 text-green-400" />,
      title: "Price Guarantee",
      desc: "Transparent pricing, no hidden costs"
    },
    {
      icon: <Star className="h-5 w-5 text-purple-400" />,
      title: "Expert Team",
      desc: "Consultation with industry veterans"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900/95 to-gray-800/90 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Luxury Architecture"
          className="w-full h-full object-cover opacity-40 fixed"
        />
        {/* Animated Orbs */}
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left Column: Content */}
          <div className="space-y-12 pt-8" data-aos="fade-right">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-green-400 animate-ping"></span>
                <span className="text-gray-300 text-sm font-medium">Accepting New Projects</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6 tracking-tight">
                Let's Build <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                  Something Extraordinary
                </span>
              </h1>
              <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
                Ready to transform your space? Get a personalized, comprehensive quote for your construction or interior design project today.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors duration-300">
                  <div className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-white font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-gray-400 text-xs">{benefit.desc}</p>
                </div>
              ))}
            </div>

            {/* Contact Details & Map Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Details Card */}
              <div className="bg-gradient-to-r from-gray-800/90 to-gray-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl h-full flex flex-col justify-center">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                  Contact Info <div className="h-px flex-1 bg-white/10 ml-4"></div>
                </h3>
                <div className="space-y-6">
                  <a href="tel:+919666071639" className="flex items-center space-x-4 group">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center group-hover:bg-green-500/20 transition-colors flex-shrink-0">
                      <Phone className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Call Us</p>
                      <p className="text-sm text-white font-medium group-hover:text-green-400 transition-colors">9666071639</p>
                    </div>
                  </a>

                  <a href="mailto:bushan@lvpinfra.com" className="flex items-center space-x-4 group">
                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors flex-shrink-0">
                      <Mail className="h-5 w-5 text-blue-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-gray-400">Email</p>
                      <p className="text-sm text-white font-medium group-hover:text-blue-400 transition-colors truncate">bushan@lvpinfra.com</p>
                    </div>
                  </a>

                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-5 w-5 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Hours</p>
                      <p className="text-sm text-white font-medium">9:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Map */}
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[320px] md:h-auto grayscale hover:grayscale-0 transition-all duration-500">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3322.760982545317!2d78.5500064751635!3d17.32631658355044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDE5JzM0LjciTiA3OMKwMzMnMDkuMyJF!5e1!3m2!1sen!2sin!4v1765872134819!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '300px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:pl-8" data-aos="fade-left">
            <div className="relative">
              {/* Decor elements behind form */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-3xl blur opacity-20"></div>

              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">Request a Quote</h2>
                  <p className="text-gray-400 text-sm">Fill out the form below and our team will get back to you within 24 hours.</p>
                </div>

                <QuoteForm />
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2 text-gray-500 text-sm justify-center">
                <CheckCircle className="h-4 w-4" />
                <span>Verified Professionals</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500 text-sm justify-center">
                <CheckCircle className="h-4 w-4" />
                <span>Licensed & Insured</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Quote;