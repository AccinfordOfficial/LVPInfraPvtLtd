import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Home, Factory, Wrench, CheckCircle, ArrowRight, Video, HardHat, Hammer } from 'lucide-react';

const Construction = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: <Home className="w-10 h-10 text-emerald-400" />,
      title: 'Residential Construction',
      desc: 'Custom homes, villas, and modern residential complexes built to perfection.',
      features: ['Luxury Villas', 'Smart Apartments', 'Custom Homes']
    },
    {
      icon: <Building2 className="w-10 h-10 text-cyan-400" />,
      title: 'Commercial Projects',
      desc: 'State-of-the-art office spaces, retail complexes, and mixed-use developments.',
      features: ['Corporate Offices', 'Shopping Malls', 'Tech Parks']
    },
    {
      icon: <Factory className="w-10 h-10 text-amber-400" />,
      title: 'Industrial Facilities',
      desc: 'Robust manufacturing units, warehouses, and specialized industrial infrastructure.',
      features: ['Warehouses', 'Factories', 'Cold Storage']
    },
    {
      icon: <Wrench className="w-10 h-10 text-rose-400" />,
      title: 'Renovation & Upgrades',
      desc: 'Transforming existing structures with modern aesthetics and improved functionality.',
      features: ['Structural Repairs', 'Modern Facades', 'Interior Refits']
    }
  ];

  const process = [
    { step: '01', title: 'Consultation', desc: 'Understanding your vision and requirements.' },
    { step: '02', title: 'Design & Plan', desc: 'Creating blueprints and 3D models.' },
    { step: '03', title: 'Construction', desc: 'Executing the build with precision.' },
    { step: '04', title: 'Final Handover', desc: 'Delivering you the keys to your dream.' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Video/Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Construction"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 z-10 relative text-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md" data-aos="fade-down">
            <HardHat className="w-5 h-5 text-yellow-500" />
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Master Builders</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight" data-aos="fade-up">
            Constructing <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
              Tomorrow's World
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            We blend engineering excellence with architectural innovation to build spaces that inspire and endure.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6" data-aos="fade-up" data-aos-delay="400">
            <Link to="/quote" className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-emerald-500/20 flex items-center space-x-2 w-full sm:w-auto justify-center">
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/projects" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-lg transition-all backdrop-blur-sm flex items-center space-x-2 w-full sm:w-auto justify-center">
              <Video className="w-5 h-5" />
              <span>View Portfolio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Expertise</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-gray-800/50 border border-white/5 rounded-3xl p-8 hover:bg-gray-800 transition-all duration-500 hover:border-emerald-500/30 overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                  {service.icon}
                </div>

                <div className="relative z-10">
                  <div className="mb-6 p-4 bg-gray-900/50 rounded-2xl inline-block border border-white/5 group-hover:border-emerald-500/30 transition-colors">
                    {service.icon}
                  </div>

                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-gray-400 mb-8 leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-center space-x-2 text-sm text-gray-400">
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Dark Glassmorphism */}
      <section className="py-24 bg-gray-800/30 relative overflow-hidden">
        {/* Decorative Orbs */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How We Build</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Seamless execution from foundation to finish</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div
                key={index}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm group hover:-translate-y-2 transition-transform duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-6xl font-black text-white/5 absolute top-2 right-4 select-none group-hover:text-white/10 transition-colors">
                  {item.step}
                </div>
                <div className="relative z-10 pt-8">
                  <h3 className="text-xl font-bold mb-3 text-emerald-400">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Trust */}
      <section className="py-24 bg-gray-900 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div data-aos="zoom-in">
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">300+</div>
              <p className="text-emerald-500 font-medium">Projects Done</p>
            </div>
            <div data-aos="zoom-in" data-aos-delay="100">
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">15+</div>
              <p className="text-cyan-500 font-medium">Years Active</p>
            </div>
            <div data-aos="zoom-in" data-aos-delay="200">
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">100%</div>
              <p className="text-amber-500 font-medium">Satisfaction</p>
            </div>
            <div data-aos="zoom-in" data-aos-delay="300">
              <div className="text-4xl md:text-6xl font-bold text-white mb-2">50+</div>
              <p className="text-rose-500 font-medium">Awards Won</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modern CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="CTA Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-gray-900/90"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 max-w-3xl leading-tight">
            Ready to Start construction?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl">
            Let's discuss your project requirements and build something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/quote" className="px-10 py-5 bg-white text-emerald-900 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-2xl flex items-center space-x-2">
              <Hammer className="w-5 h-5" />
              <span>Get Free Quote</span>
            </Link>
            <Link to="/contact" className="px-10 py-5 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition-colors flex items-center space-x-2">
              <span>Contact Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Construction;