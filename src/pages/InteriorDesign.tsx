import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Palette, Home, Building, Sofa, CheckCircle, ArrowRight, Lightbulb, Ruler, Paintbrush, Armchair, Heart, Star, Sparkles, MoveRight } from 'lucide-react';

const InteriorDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: <Home className="w-8 h-8 text-rose-400" />,
      title: 'Residential Interiors',
      desc: 'Complete home makeovers including living rooms, bedrooms, and modular kitchens.',
      features: ['Living Room', 'Bedroom Suites', 'Modern Kitchens']
    },
    {
      icon: <Building className="w-8 h-8 text-cyan-400" />,
      title: 'Commercial Spaces',
      desc: 'Inspiring office environments, retail outlets, and hospitality design solutions.',
      features: ['Office Layouts', 'Retail Stores', 'Hotels & Cafes']
    },
    {
      icon: <Sofa className="w-8 h-8 text-amber-400" />,
      title: 'Furniture & Decor',
      desc: 'Bespoke furniture selection, lighting design, and curated decorative sourcing.',
      features: ['Custom Furniture', 'Lighting Design', 'Art Selection']
    },
    {
      icon: <Paintbrush className="w-8 h-8 text-purple-400" />,
      title: 'Renovation Styling',
      desc: 'Transforming dated spaces into modern masterpieces with strategic styling.',
      features: ['Space Planning', 'Color Consulting', 'Style Updates']
    }
  ];

  const styles = [
    {
      name: 'Modern Contemporary',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      desc: 'Clean lines, minimalism, and functional elegance.'
    },
    {
      name: 'Traditional Fusion',
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
      desc: 'Rich textures, warm tones, and cultural heritage.'
    },
    {
      name: 'Scandinavian',
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600',
      desc: 'Airy spaces, natural materials, and neutral palettes.'
    },
    {
      name: 'Industrial Chic',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=600',
      desc: 'Raw aesthetics, exposed elements, and urban vibes.'
    }
  ];

  const process = [
    { step: '01', title: 'Consultation', desc: 'We listen to your needs, preferences, and budget.' },
    { step: '02', title: 'Concept', desc: 'Mood boards, color schemes, and initial layouts.' },
    { step: '03', title: 'Design', desc: '3D visualizations and detailed technical drawings.' },
    { step: '04', title: 'Execution', desc: 'Installation, styling, and final reveal.' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Interior Design Hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/60 to-gray-900"></div>
        </div>

        <div className="container mx-auto px-4 z-10 relative text-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm" data-aos="fade-down">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Award Winning Interiors</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight" data-aos="fade-up">
            Curating Spaces that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500">
              Tell Your Story
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
            From concept to creation, we design interiors that are structurally sound, aesthetically beautiful, and perfectly aligned with your lifestyle.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6" data-aos="fade-up" data-aos-delay="300">
            <Link to="/quote" className="px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-rose-500/25 flex items-center space-x-2">
              <span>Start Your Design Journey</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/projects" className="px-8 py-4 bg-transparent border border-gray-600 hover:border-white text-white rounded-full font-bold text-lg transition-all flex items-center space-x-2">
              <span>View Portfolio</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Design Services</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-rose-500 to-indigo-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex items-start space-x-6">
                  <div className="p-4 bg-gray-900 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">{service.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, fIndex) => (
                        <span key={fIndex} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Styles Showcase */}
      <section className="py-24 bg-gray-800/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4" data-aos="fade-up">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Signature Styles</h2>
              <p className="text-gray-400 max-w-lg">Explore a variety of design aesthetics that we specialize in.</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center space-x-2 text-rose-400 hover:text-rose-300 transition-colors">
              <span>View All Projects</span>
              <MoveRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {styles.map((style, index) => (
              <div
                key={index}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold mb-2">{style.name}</h3>
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {style.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Creative Process</h2>
            <p className="text-gray-400">Streamlined workflow for exceptional results</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative group text-center" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="w-20 h-20 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-6 group-hover:bg-rose-500/20 group-hover:text-rose-400 transition-colors border border-white/10 text-2xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed px-4">{item.desc}</p>

                {/* Connector Line (Desktop) */}
                {index !== process.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-gray-700 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-24 bg-gray-800/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Transformation Stories</h2>
            <p className="text-gray-400">Witness the magic of professional interior design</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group rounded-3xl overflow-hidden" data-aos="fade-right">
              <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold z-10 uppercase tracking-wider">Before</div>
              <img
                src="https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Before"
                className="w-full h-[300px] object-cover filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="p-6 bg-gray-800 rounded-b-3xl">
                <h4 className="text-xl font-bold mb-2">The Original Space</h4>
                <p className="text-gray-400 text-sm">Dark, cluttered, and lacking personality.</p>
              </div>
            </div>

            <div className="relative group rounded-3xl overflow-hidden transform lg:-translate-y-8 shadow-2xl shadow-rose-500/10" data-aos="fade-left">
              <div className="absolute top-4 left-4 bg-rose-500 px-4 py-1 rounded-full text-xs font-bold z-10 uppercase tracking-wider">After</div>
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="After"
                className="w-full h-[400px] object-cover"
              />
              <div className="p-6 bg-gray-800 rounded-b-3xl">
                <h4 className="text-xl font-bold mb-2 text-rose-400">The Transformation</h4>
                <p className="text-gray-400 text-sm">Bright, spacious, and elegantly furnished for modern living.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="CTA Background"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-rose-900/20"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 max-w-3xl leading-tight">
            Ready to Love Your Home Again?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl">
            Schedule a free consultation with our design experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact" className="px-10 py-5 bg-rose-500 hover:bg-rose-600 text-white rounded-full font-bold text-lg transition-colors shadow-xl flex items-center space-x-2">
              <span>Book Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default InteriorDesign;