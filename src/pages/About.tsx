import { useEffect } from 'react';
import { Target, Eye, Building2, Zap, Shield, Clock, Users, ArrowRight, GraduationCap, Globe2, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const stats = [
    { label: 'Years of Experience', value: '20+' },
    { label: 'Projects Executed', value: '100+' },
    { label: 'Happy Clients', value: '500+' }, // Adjusted to be conservative yet impressive for a new firm with experienced founder
    { label: 'Quality Promise', value: '100%' },
  ];

  const values = [
    {
      icon: <Building2 className="w-8 h-8 text-green-400" />,
      title: 'Quality First',
      desc: 'Uncompromising quality using premium materials and proven construction methods.'
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-400" />,
      title: 'Timely Delivery',
      desc: 'We respect your time. Punctuality and adherence to schedules are our core promises.'
    },
    {
      icon: <Shield className="w-8 h-8 text-purple-400" />,
      title: 'Trust & Transparency',
      desc: 'Clear communication, honest pricing, and ethical business practices.'
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: 'Sustainable Innovation',
      desc: 'Integrating green building concepts and modern technology for future-ready spaces.'
    }
  ];

  const highlights = [
    {
      icon: <GraduationCap className="w-6 h-6 text-green-400" />,
      text: "B.Tech in Civil Engineering"
    },
    {
      icon: <Clock className="w-6 h-6 text-blue-400" />,
      text: "20+ Years of Industry Experience"
    },
    {
      icon: <Globe2 className="w-6 h-6 text-purple-400" />,
      text: "Ex-CBRE (Multinational Exposure)"
    },
    {
      icon: <Building2 className="w-6 h-6 text-yellow-400" />,
      text: "Expertise in High-Rise & Villas"
    },
    {
      icon: <Users className="w-6 h-6 text-red-400" />,
      text: "Strong Local Network in Hyderabad"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Modern Construction"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/90 to-gray-900"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Est. 2025</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight">
              Building Trust <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                Delivering Excellence
              </span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-12 max-w-2xl mx-auto">
              LVP Infra Pvt Ltd is driven by a vision to deliver reliable, eco-conscious, and client-centric
              infrastructure solutions that stand the test of time.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto mt-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-mono">{stat.value}</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Profile Section */}
      <section className="py-24 bg-gray-800/30 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Text Content */}

            {/* Text Content */}
            <div data-aos="fade-right">
              <div className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-semibold mb-6">
                Founder's Profile
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-2">Bhushan Kolukula</h2>
              <h3 className="text-xl text-gray-400 mb-8 font-light">Founder & Director | LVP Infra Pvt Ltd</h3>

              <div className="space-y-8 text-gray-300 leading-relaxed text-lg">

                {/* Brand Alignment */}
                <div className="p-6 bg-white/5 border-l-4 border-green-500 rounded-r-xl italic text-gray-200">
                  "LVP Infra blends global standards with local execution, delivering high-rise, villa, and green building projects that reflect both technical precision and environmental responsibility."
                </div>

                {/* Background & Experience */}
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-green-400" /> Background & Experience
                  </h4>
                  <p>
                    Bhushan Kolukula is the driving force behind LVP Infra Pvt Ltd. With a <span className="text-white font-medium">B.Tech in Civil Engineering</span> and over <span className="text-white font-medium">20 years of rich experience</span>, he brings deep expertise and strategic insight to Hyderabad’s evolving construction landscape.
                  </p>
                  <p className="mt-4">
                    His career includes significant tenures with leading multinational organizations like <span className="text-white font-medium">CBRE</span>, where he successfully managed complex projects ranging from high-rise buildings and commercial spaces to premium residential villa communities. This exposure has instilled a deep understanding of global best practices.
                  </p>
                </div>

                {/* Vision for LVP Infra */}
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-400" /> Vision for LVP Infra
                  </h4>
                  <p>
                    Founded in 2025, <span className="text-white font-medium">LVP Infra Pvt Ltd</span> embodies Bhushan's vision of technical excellence combined with practical insights. His approach emphasizes efficiency, sustainability, and green building concepts, ensuring every project is not just a structure, but a lasting legacy.
                  </p>
                </div>

                {/* Core Values */}
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple-400" /> Core Values
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-3 bg-gray-900/50 p-3 rounded-lg border border-white/5">
                        <div className="flex-shrink-0">{item.icon}</div>
                        <span className="text-sm font-medium text-gray-300">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>


              <div className="mt-10">
                <a
                  href="https://wa.me/919666071639"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-green-500/20"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Chat on WhatsApp</span>
                </a>
                <p className="mt-3 text-sm text-gray-500 ml-2">Direct access for project inquiries</p>
              </div>
            </div>

            {/* Founder Image / Visual */}
            <div className="relative" data-aos="fade-left">
              <div className="absolute -inset-4 bg-gradient-to-tr from-green-500 via-emerald-600 to-blue-600 rounded-[2rem] opacity-20 blur-2xl"></div>
              <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[700px]">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10"></div>
                <img
                  src="/founder-bhushan.jpg"
                  alt="Bhushan Kolukula - Founder"
                  className="w-full h-full object-cover"
                />
                {/* Floating Quote Card */}
                <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
                    <div className="text-4xl text-green-400 font-serif mb-2">"</div>
                    <p className="text-lg text-white font-light italic mb-4 -mt-6">
                      Building Trust, Delivering Excellence. We remain dedicated to developing eco-conscious, durable, and client-centric projects that stand the test of time.
                    </p>
                    <p className="text-green-400 font-medium text-sm border-t border-white/10 pt-4 inline-block">
                      — Bhushan Kolukula
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Vision & Mission - Updated Layout */}
      <section className="py-24 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Philosophy</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Mission */}
            <div className="group bg-gray-800 p-8 md:p-12 rounded-3xl border border-white/5 hover:border-green-500/30 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl group-hover:bg-green-500/10 transition-all"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mb-8">
                  <Target className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  To revolutionize the construction industry by integrating technical excellence with practical insights. We aim to deliver spaces that are efficient, sustainable, and uncompromising in quality, elevating the standard of living for our clients.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="group bg-gray-800 p-8 md:p-12 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-all"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8">
                  <Eye className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-3xl font-bold mb-6">Our Vision</h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  To deliver reliable and future-ready infrastructure solutions. We strive to be recognized for our commitment to "Building Trust, Delivering Excellence" through eco-conscious and client-centric projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 relative overflow-hidden bg-gray-800/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              The principles that guide every decision we make at LVP Infra.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-white/5 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 hover:border-green-500/20 shadow-lg hover:shadow-green-500/10"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="bg-gray-800 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {val.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{val.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-e32cbb7e3240?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Modern Luxury Real Estate"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/70 to-gray-900/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 max-w-3xl mx-auto leading-tight" data-aos="fade-up">
            Ready to Build Your Dream Project?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            Partner with LVP Infra for excellence in construction and project execution.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4" data-aos="fade-up" data-aos-delay="200">
            <Link
              to="/quote"
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-green-500/25 flex items-center space-x-2"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/projects"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white rounded-full font-bold text-lg transition-all flex items-center space-x-2"
            >
              <span>View Projects</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;