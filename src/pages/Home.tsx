import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Users, Award, Clock, Building2, Palette, Wrench } from 'lucide-react';
import HeroCarousel from '../components/HeroCarousel';

const Home = () => {
  const services = [
    {
      icon: Building2,
      title: 'Construction',
      description: 'End-to-end construction solutions for residential and commercial projects',
      link: '/construction'
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Bespoke interiors that blend aesthetics with functionality',
      link: '/interior-design'
    },
    {
      icon: Wrench,
      title: 'Project Management',
      description: 'Complete project oversight from conception to completion',
      link: '/projects'
    }
  ];

  const stats = [
    { icon: Building2, number: '500+', label: 'Projects Completed' },
    { icon: Users, number: '250+', label: 'Happy Clients' },
    { icon: Award, number: '15+', label: 'Awards Won' },
    { icon: Clock, number: '10+', label: 'Years Experience' }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      content: 'LVP INFRA transformed our vision into reality. The attention to detail and quality craftsmanship exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Business Owner',
      content: 'Professional, punctual, and perfect execution. Our office interior design project was completed on time and within budget.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      role: 'Developer',
      content: 'Their construction expertise and modern approach make them the ideal partner for any commercial project.',
      rating: 5
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroCarousel />

      {/* Services Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="800">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Conthrax, sans-serif' }}>
              Our Premium Services
            </h2>
            <p className="text-lg text-gray-800 max-w-3xl mx-auto leading-relaxed">
              From groundbreaking construction to breathtaking interiors, we deliver comprehensive solutions
              that transform your vision into reality with unmatched quality and precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-8 hover:bg-gray-100 transition-all duration-300 group shadow-lg hover:shadow-xl"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <service.icon className="h-12 w-12 text-green-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-bold text-black mb-4" style={{ fontFamily: 'Conthrax, sans-serif' }}>{service.title}</h3>
                <p className="text-gray-800 mb-6">{service.description}</p>
                <Link
                  to={service.link}
                  className="text-green-700 font-medium flex items-center hover:text-green-800 transition-colors duration-300"
                >
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="800">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Conthrax, sans-serif' }}>
              Our <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Achievements</span>
            </h2>
            <p className="text-lg text-gray-800 max-w-2xl mx-auto">
              Numbers that speak for our commitment to excellence and client satisfaction
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <stat.icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <div className="text-4xl md:text-5xl font-bold text-black mb-2">{stat.number}</div>
                <div className="text-gray-800">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right" data-aos-duration="800">
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Conthrax, sans-serif' }}>
                Why Choose <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">LVP Infra?</span>
              </h2>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                We combine cutting-edge engineering excellence with innovative design thinking to deliver
                extraordinary spaces that not only inspire but also stand the test of time with superior craftsmanship.
              </p>
              <div className="space-y-4">
                {[
                  'On-time project delivery with quality assurance',
                  'Expert team of architects, engineers, and designers',
                  'Transparent pricing with no hidden costs',
                  'Comprehensive warranty and post-completion support',
                  'Sustainable and eco-friendly construction practices',
                  '24/7 customer support throughout the project'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="relative"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              <div className="relative bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-1 shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Modern construction site"
                  className="w-full h-96 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute -top-4 -right-4 bg-green-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                  10+ Years
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up" data-aos-duration="800">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Conthrax, sans-serif' }}>
              What Our <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Real testimonials from satisfied customers who trusted us with their dream projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-black mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="text-black font-semibold">{testimonial.name}</div>
                  <div className="text-green-600 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-2xl p-12 shadow-2xl overflow-hidden" data-aos="zoom-in" data-aos-duration="800">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-green-800/5"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Conthrax, sans-serif' }}>
                Ready to Start Your <span className="bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">Dream Project?</span>
              </h2>
              <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
                Transform your vision into reality with our expert team. Get a personalized quote for your construction
                or interior design project and discover why thousands of clients trust LVP Infra with their dreams.
              </p>
              <Link
                to="/quote"
                className="inline-block bg-gradient-to-r from-green-600 to-green-700 text-white px-10 py-5 rounded-full text-xl font-bold hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-2xl hover:shadow-green-500/25 transform hover:scale-105"
              >
                Get Your Free Quote Today <ArrowRight className="inline ml-3 h-6 w-6" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Image Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative overflow-hidden rounded-2xl shadow-xl" data-aos="fade-up" data-aos-delay="100">
              <img
                src="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Construction Excellence"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="text-xl font-bold text-white mb-1">Construction Excellence</h3>
                <p className="text-gray-200 text-sm">Premium quality construction</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-xl" data-aos="fade-up" data-aos-delay="200">
              <img
                src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Interior Design"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="card-title text-xl font-bold text-white mb-1">Interior Design</h3>
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Conthrax, sans-serif' }}>Interior Design</h3>
                <p className="text-gray-200 text-sm">Stunning interior solutions</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl shadow-xl" data-aos="fade-up" data-aos-delay="300">
              <img
                src="https://images.pexels.com/photos/443383/pexels-photo-443383.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Project Management"
                className="w-full h-64 object-cover hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-4 left-4">
                <h3 className="card-title text-xl font-bold text-white mb-1">Project Management</h3>
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Conthrax, sans-serif' }}>Project Management</h3>
                <p className="text-gray-200 text-sm">Complete project oversight</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;