import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HeroSectionBlog() {
  // Importez votre image profile ici
  const profile = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop";
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const postsPerPage = 9;

  // Simulated blog posts data
  const allPosts = Array(27).fill(null).map((_, i) => ({
    id: i + 1,
    title: 'Migrating to Linear 101',
    excerpt: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Incidunt, aspernatur illum i',
    author: 'Jonathan Wills',
    date: '25 Mar 2022',
    category: ['Technology', 'Design', 'Business'][i % 3],
    year: ['2022', '2023', '2024'][i % 3],
    image: `https://picsum.photos/400/300?random=${i}`
  }));

  const categories = ['all', 'Technology', 'Design', 'Business'];
  const years = ['all', '2024', '2023', '2022'];

  useEffect(() => {
    filterPosts();
  }, [selectedCategory, selectedDate, currentPage]);

  const filterPosts = () => {
    let filtered = allPosts;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    if (selectedDate !== 'all') {
      filtered = filtered.filter(post => post.year === selectedDate);
    }

    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    setPosts(filtered.slice(startIndex, endIndex));
  };

  const totalFilteredPosts = allPosts.filter(post => {
    if (selectedCategory !== 'all' && post.category !== selectedCategory) return false;
    if (selectedDate !== 'all' && post.year !== selectedDate) return false;
    return true;
  }).length;

  const totalPages = Math.ceil(totalFilteredPosts / postsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setCurrentPage(1);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="bg-white px-4 sm:px-8 md:px-20 py-6 sm:py-8">
      <div className="">
        {/* Header */}
        <h2 className="text-xl sm:text-2xl font-semibold mb-6 sm:mb-8">Recent blog post</h2>

        <div className="flex flex-col md:flex-row gap-6 md:gap-28">
          {/* Sidebar Filters */}
          <div className="w-full md:w-72 flex-shrink-0">
            {/* Category Filter */}
            <div className="mb-6 sm:mb-8 bg-[#F9FAFB] p-4 sm:p-6 md:p-8 rounded-lg">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                Category
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`block w-full text-left px-3 py-2 rounded-md text-xs sm:text-sm transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Filter */}
            <div className="mb-6 sm:mb-8 bg-[#F9FAFB] p-4 sm:p-6 md:p-8 rounded-lg">
              <h3 className="text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4 uppercase tracking-wide">
                Date
              </h3>
              <div className="space-y-2">
                {years.map((year) => (
                  <button
                    key={year}
                    onClick={() => handleDateChange(year)}
                    className={`block w-full text-left px-3 py-2 rounded-md text-xs sm:text-sm transition-colors ${
                      selectedDate === year
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {year.charAt(0).toUpperCase() + year.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 max-w-7xl">
            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {posts.map((post) => (
                <div key={post.id} className="flex flex-col">
                  {/* Image */}
                  <div className="w-full h-40 sm:h-48 bg-gray-200 mb-4 rounded-lg overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-semibold text-blue-600 mb-2 hover:text-blue-700 cursor-pointer">
                    {post.title}
                  </h3>
                  
                  {/* Excerpt */}
                  <p className="text-xs sm:text-sm text-gray-600 mb-4 flex-grow">
                    {post.excerpt}
                  </p>
                  
                  {/* Author and Date */}
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <img 
                      src={profile} 
                      alt={post.author}
                      className="w-5 sm:w-6 h-5 sm:h-6 rounded-full object-cover"
                    />
                    <span>{post.author}, {post.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-1 sm:gap-2 py-6 sm:py-8">
                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-md transition-colors ${
                    currentPage === 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <ChevronLeft className="w-4 sm:w-5 h-4 sm:h-5" />
                </button>

                {/* Page Numbers */}
                {getPageNumbers().map((page, index) => (
                  <button
                    key={index}
                    onClick={() => typeof page === 'number' && handlePageChange(page)}
                    disabled={page === '...'}
                    className={`min-w-[36px] sm:min-w-[40px] h-9 sm:h-10 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                      page === currentPage
                        ? 'bg-blue-600 text-white'
                        : page === '...'
                        ? 'text-gray-400 cursor-default'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-md transition-colors ${
                    currentPage === totalPages
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <ChevronRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}