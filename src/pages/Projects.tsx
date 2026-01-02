import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, User, Building2, Home, Palette, X } from 'lucide-react';

import project1 from '../assets/projects/01.jpeg';
import project2 from '../assets/projects/02.jpeg';
import project3 from '../assets/projects/03.jpeg';
import project4 from '../assets/projects/04.jpeg';
import project5 from '../assets/projects/05.jpeg';
import project6 from '../assets/projects/06.jpeg';
import project7 from '../assets/projects/07.jpeg';
import project8 from '../assets/projects/08.jpeg';
import project9 from '../assets/projects/09.jpeg';
import project10 from '../assets/projects/10.jpeg';
import project11 from '../assets/projects/11.jpeg';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filters = ['All', 'Residential', 'Commercial', 'Interior', 'Completed', 'Ongoing'];



  const projects = [
    {
      id: 1,
      title: 'Vamshirams BSR Tech park',
      category: 'Residential',
      status: 'Completed',
      location: 'Nanakramguda, Hyderabad',
      duration: '18 months',
      client: 'Vamshirams BSR Tech park',
      image: project1,
      description: 'Luxury residential complex with modern amenities and sustainable design features. Featuring spacious layouts, private gardens, and state-of-the-art security systems.',
      features: ['24 Units', 'Swimming Pool', 'Landscaping', 'Smart Home Integration']
    },
    {
      id: 2,
      title: 'Corporate Headquarters',
      category: 'Commercial',
      status: 'Completed',
      location: 'Hyderabad, Telangana',
      duration: '24 months',
      client: 'Corporate Headquarters',
      image: project2,
      description: 'State-of-the-art office building with modern infrastructure, energy-efficient systems, and collaborative workspaces designed for the future of work.',
      features: ['12 Floors', 'Glass Facade', 'Green Building', 'Modern Interiors']
    },
    {
      id: 3,
      title: 'Luxury Office Complex',
      category: 'Commercial',
      status: 'Completed',
      location: 'Hyderabad, Telangana',
      duration: '6 months',
      client: 'Business Park Ltd',
      image: project3,
      description: 'Modern office complex with contemporary design elements, glass facade, and sustainable architecture.',
      features: ['Tech Park', 'Modern Design', 'Smart Systems', 'Green Spaces']
    },
    {
      id: 4,
      title: 'Infosys Campus',
      category: 'Commercial',
      status: 'Ongoing',
      location: 'Pocharam, Hyderabad',
      duration: '30 months',
      client: 'Infosys Campus',
      image: project4,
      description: 'Large-scale retail complex featuring international brands, entertainment zones, multiplex cinemas, and a diverse food court.',
      features: ['3 Floors', '200+ Stores', 'Multiplex', 'Food Court']
    },
    {
      id: 5,
      title: 'MYHOME Ankura villas',
      category: 'Residential',
      status: 'Ongoing',
      location: 'Tellapur, Hyderabad',
      duration: '36 months',
      client: 'MYHOME Ankura',
      image: project5,
      description: 'Integrated township providing a holistic living experience with residential units, community centers, schools, and healthcare facilities.',
      features: ['500 Units', 'Club House', 'School', 'Hospital']
    },
    {
      id: 6,
      title: 'MYHOME Tridasa',
      category: 'Commercial',
      status: 'Completed',
      location: 'Tellapur, Hyderabad',
      duration: '8 months',
      client: 'MYHOME Tridasa',
      image: project6,
      description: 'Blending traditional heritage with modern luxury to create a unique and comfortable hospitality experience.',
      features: ['25 Rooms', 'Traditional Design', 'Luxury Amenities', 'Cultural Theme']
    },
    {
      id: 7,
      title: 'Namitha builders 360 Life',
      category: 'Residential',
      status: 'Ongoing',
      location: 'Hitex, Hyderabad',
      duration: '24 months',
      client: 'Namitha builders 360 Life',
      image: project7,
      description: 'An exclusive community of premium villas designed for modern living, featuring private pools and lush green landscapes.',
      features: ['40 Villas', 'Gated Community', 'Private Pools', 'Clubhouse']
    },

    {
      id: 8,
      title: 'Oorjitha Armonia',
      category: 'Residential',
      status: 'Completed',
      location: 'Rajendranagar, Hyderabad',
      duration: '18 months',
      client: 'Oorjitha Armonia',
      image: project9,
      description: 'High-end apartments offering panoramic views of the city, equipped with state-of-the-art facilities and luxury finishes.',
      features: ['High-Rise', 'Sky Lounge', 'Infinity Pool', 'Smart Home Ready']
    },
    {
      id: 9,
      title: 'Elemental reality Earthwoods',
      category: 'Commercial',
      status: 'Ongoing',
      location: 'Kokapet, Hyderabad',
      duration: '26 months',
      client: 'Elemental reality Earthwoods',
      image: project10,
      description: 'A landmark corporate tower designed for global businesses, featuring modern architecture and advanced infrastructure.',
      features: ['35 Floors', 'Helipad', 'Convention Center', 'Sustainable Energy']
    },
    {
      id: 10,
      title: 'ORR Toll plaza works',
      category: 'Commercial',
      status: 'Completed',
      location: 'Outskirts of Hyderabad',
      duration: '14 months',
      client: 'ORR Toll plaza',
      image: project11,
      description: 'A serene resort built with eco-friendly materials, offering a perfect getaway amidst nature without compromising on luxury.',
      features: ['50 Cottages', 'Organic Farm', 'Solar Powered', 'Wellness Center']
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project =>
      project.category === activeFilter || project.status === activeFilter
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Our Projects"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/90 to-gray-900"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md" data-aos="fade-down">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Portfolio</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight tracking-tight" data-aos="fade-up">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Masterpieces</span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed mb-12 max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            Explore our curated portfolio of residential, commercial, and interior projects.
            Each structure stands as a testament to our commitment to quality, innovation, and design excellence.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-800/30 border-y border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, number: '100+', label: 'Total Projects' },
              { icon: Home, number: '60+', label: 'Residential' },
              { icon: Building2, number: '25+', label: 'Commercial' },
              { icon: Palette, number: '15+', label: 'Interiors' }
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center group"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 text-green-400 mb-4 group-hover:scale-110 transition-transform duration-300 border border-white/5 group-hover:border-green-500/30">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold text-white mb-1 font-mono">{stat.number}</div>
                <div className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-16" data-aos="fade-up">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 text-sm tracking-wide border ${activeFilter === filter
                  ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-500/25'
                  : 'bg-transparent border-white/10 text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/5'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-gray-800 rounded-3xl overflow-hidden border border-white/5 hover:border-green-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-green-900/10"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80"></div>

                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${project.status === 'Completed'
                      ? 'bg-green-500/20 text-green-300 border-green-500/30'
                      : 'bg-white/10 text-white border-white/20'
                      }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-xs font-bold text-green-400 uppercase tracking-widest">{project.category}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 font-sans group-hover:text-green-400 transition-colors">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">{project.description}</p>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3 text-sm text-gray-400">
                      <MapPin className="h-4 w-4 text-green-500" />
                      <span>{project.location}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-green-500 hover:border-green-500 transition-all duration-300 flex items-center justify-center space-x-2 group-hover:shadow-lg"
                  >
                    <span>View Project</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProject(null)}></div>
          <div className="relative bg-gray-900 rounded-3xl shadow-2xl max-w-4xl w-full border border-white/10 overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-auto overflow-y-auto md:overflow-visible">

            <button
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-red-500/80 rounded-full text-white transition-colors"
              onClick={() => setSelectedProject(null)}
            >
              <X className="h-6 w-6" />
            </button>

            <div className="md:w-1/2 relative h-64 md:h-auto">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent md:bg-gradient-to-r"></div>
            </div>

            <div className="md:w-1/2 p-8 md:p-12">
              <div className="mb-2">
                <span className="text-green-400 text-sm font-bold tracking-wider uppercase">{selectedProject.category}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{selectedProject.title}</h2>

              <div className="flex flex-wrap gap-2 mb-8">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${selectedProject.status === 'Completed'
                  ? 'bg-green-500/10 text-green-400 border-green-500/20'
                  : 'bg-white/10 text-white border-white/20'
                  }`}>
                  {selectedProject.status}
                </span>
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 border-l-2 border-green-500 pl-4">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8">
                <div className="text-sm">
                  <p className="text-gray-500 mb-1">Location</p>
                  <p className="text-white font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-500" /> {selectedProject.location}
                  </p>
                </div>
                <div className="text-sm">
                  <p className="text-gray-500 mb-1">Duration</p>
                  <p className="text-white font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-green-500" /> {selectedProject.duration}
                  </p>
                </div>
                <div className="text-sm col-span-2">
                  <p className="text-gray-500 mb-1">Client</p>
                  <p className="text-white font-medium flex items-center gap-2">
                    <User className="w-4 h-4 text-green-500" /> {selectedProject.client}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3">Key Features</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.features.map((feature: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-green-500/20"
                >
                  Discuss Similar Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2053&q=80"
            alt="Luxury Estate"
            className="w-full h-full object-cover opacity-40 blur-sm"
          />
          <div className="absolute inset-0 bg-gray-900/80"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" data-aos="fade-up">
            Ready to Build Your Dreams?
          </h2>
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto text-lg" data-aos="fade-up" data-aos-delay="100">
            Whether it's a dream home, a commercial hub, or an interior makeover, we're here to make it happen.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4" data-aos="fade-up" data-aos-delay="200">
            <Link
              to="/quote"
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-green-500/25 transform hover:-translate-y-1"
            >
              Get a Free Quote
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-transparent border border-white/30 hover:bg-white/10 text-white rounded-full font-bold text-lg transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Projects;