import { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, Search, Clock, ChevronRight } from 'lucide-react';

const Blogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', 'Construction', 'Interior Design', 'Tips & Guides', 'Industry News'];

  const blogPosts = [
    {
      id: 1,
      title: 'Top 10 Interior Design Trends for 2025',
      excerpt: 'Discover the latest interior design trends that will dominate 2025, from sustainable materials to smart home integration. We explore how functionality meets aesthetics in the modern home.',
      category: 'Interior Design',
      author: 'Priya Sharma',
      date: 'Jan 15, 2025',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Trends', 'Modern Design', 'Home Decor']
    },
    {
      id: 2,
      title: 'Sustainable Construction: Building for the Future',
      excerpt: 'Learn how sustainable construction practices are revolutionizing the building industry. From green concrete to passive solar design, find out how we build for tomorrow.',
      category: 'Construction',
      author: 'Arjun Mehta',
      date: 'Jan 12, 2025',
      readTime: '7 min read',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Sustainability', 'Green Building', 'Environment']
    },
    {
      id: 3,
      title: 'Small Space, Big Impact: Maximizing Your Home',
      excerpt: 'Expert tips and tricks for making small spaces feel larger and more functional without compromising on style. Perfect for urban apartment living.',
      category: 'Tips & Guides',
      author: 'Rajesh Kumar',
      date: 'Jan 10, 2025',
      readTime: '6 min read',
      image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Small Spaces', 'Organization', 'Home Tips']
    },
    {
      id: 4,
      title: 'The Rise of Smart Homes in Indian Construction',
      excerpt: 'How smart technology is being integrated into Indian homes and what it means for modern living. A deep dive into automation and connectivity.',
      category: 'Industry News',
      author: 'Tech Team',
      date: 'Jan 8, 2025',
      readTime: '8 min read',
      image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Smart Homes', 'Technology', 'Innovation']
    },
    {
      id: 5,
      title: 'Budget-Friendly Home Renovation Ideas',
      excerpt: 'Transform your home without breaking the bank with these creative and affordable renovation strategies. High impact, low cost solutions.',
      category: 'Tips & Guides',
      author: 'Design Team',
      date: 'Jan 5, 2025',
      readTime: '4 min read',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Budget', 'Renovation', 'DIY']
    },
    {
      id: 6,
      title: 'Modern Construction Materials: What\'s New in 2025',
      excerpt: 'Explore the latest innovations in construction materials that are changing the way we build. Stronger, lighter, and more eco-friendly options.',
      category: 'Construction',
      author: 'Engineering Team',
      date: 'Jan 3, 2025',
      readTime: '9 min read',
      image: 'https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Materials', 'Innovation', 'Construction']
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Our Blog"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/90 to-gray-900"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md" data-aos="fade-down">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">Insights & News</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight" data-aos="fade-up">
            LVP <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Journal</span>
          </h1>

          <p className="text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
            Expert advice, industry trends, and inspiration for your next construction or interior design project.
          </p>
        </div>
      </section>

      {/* Featured Post Section */}
      <section className="pb-16 pt-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-800 rounded-3xl overflow-hidden border border-white/5 items-center grid lg:grid-cols-2 hover:border-green-500/30 transition-all duration-300 shadow-2xl" data-aos="fade-up">
            <div className="relative h-96 lg:h-full overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute top-6 left-6">
                <span className="bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">Featured</span>
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center space-x-3 text-sm text-gray-400 mb-4">
                <span className="text-green-400 font-medium">{featuredPost.category}</span>
                <span>•</span>
                <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {featuredPost.readTime}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight hover:text-green-400 transition-colors cursor-pointer">
                {featuredPost.title}
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-green-400 font-bold">
                    {featuredPost.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{featuredPost.author}</p>
                    <p className="text-gray-500 text-xs">{featuredPost.date}</p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 text-green-400 font-medium hover:text-white transition-colors group">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 sticky top-0 z-30 bg-gray-900/95 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            {/* Categories */}
            <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto gap-2 no-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === category
                    ? 'bg-green-600 border-green-600 text-white shadow-lg shadow-green-500/25'
                    : 'bg-transparent border-gray-700 text-gray-400 hover:text-white hover:border-gray-500'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 group-focus-within:text-green-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-full py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-green-500 placeholder-gray-500 transition-colors"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">

          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-800 mb-6">
                <Search className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No articles found</h3>
              <p className="text-gray-400">Try adjusting your search or category filter.</p>
              <button
                onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
                className="mt-6 text-green-400 hover:text-green-300 font-medium"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <article
                  key={post.id}
                  className="flex flex-col bg-gray-800 rounded-2xl overflow-hidden border border-white/5 hover:border-green-500/30 transition-all duration-300 group hover:shadow-xl hover:shadow-green-900/10"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-gray-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-green-400 border border-green-500/20">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center space-x-3 text-xs text-gray-500 mb-3">
                      <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</span>
                      <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-green-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-700/50 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-400">{post.author}</span>
                      </div>
                      <button className="text-green-400 hover:text-white transition-colors flex items-center">
                        <ChevronRight className="w-5 h-5 bg-green-500/10 rounded-full p-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/20 rounded-3xl p-8 md:p-16 text-center backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Stay Ahead of the Curve</h2>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              Join our community of 5,000+ subscribers. Get the latest design trends and construction insights delivered to your inbox.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-gray-900/50 border border-gray-600 rounded-full px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-all"
              />
              <button className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-full font-bold shadow-lg shadow-green-600/25 transition-all transform hover:scale-105">
                Subscribe
              </button>
            </div>
            <p className="text-gray-500 text-sm mt-6">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Blogs;