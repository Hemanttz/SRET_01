
import React from 'react';

const NewsPage: React.FC = () => {
  const newsItems = [
    {
      title: "SRET Unveils New High-Speed CNC Cut-off Unit",
      date: "March 15, 2024",
      category: "Innovation",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172731/XFJ350F_abfkif.jpg",
      excerpt: "Our latest CNC milling technology allows for burr-free cutting at speeds exceeding previous industry standards..."
    },
    {
      title: "New Installation Completed in South East Asia",
      date: "February 28, 2024",
      category: "Global Projects",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172720/Slideshow-2_Treated-scaled-1_tzft2x.jpg",
      excerpt: "SRET engineers successfully commissioned a full 12.7-50.8mm ERW line in Thailand for a major automotive supplier..."
    },
    {
      title: "Trends in Pipe Manufacturing for 2024",
      date: "January 10, 2024",
      category: "Industry News",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172699/fl31_vxyw1a.jpg",
      excerpt: "How automation and data analytics are reshaping the efficiency of modern steel mill production lines..."
    }
  ];

  return (
    <div className="bg-gray-50">
      <div className="bg-[#00084d] pt-40 pb-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">News & Events</h1>
          <p className="text-blue-200 text-lg uppercase tracking-widest">SRET Industrial Insights</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {newsItems.map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row border border-gray-100">
                <div className="md:w-1/3">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:w-2/3">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 block">{item.category}</span>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 hover:text-blue-600 cursor-pointer">{item.title}</h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{item.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">{item.date}</span>
                    <button className="text-sm font-bold text-[#00084d] hover:underline">Read More →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-[#00084d] border-b pb-4">Categories</h3>
              <ul className="space-y-4">
                <li className="flex justify-between hover:text-blue-600 cursor-pointer"><span>Industrial Tech</span> <span className="text-gray-400">(12)</span></li>
                <li className="flex justify-between hover:text-blue-600 cursor-pointer"><span>Company News</span> <span className="text-gray-400">(8)</span></li>
                <li className="flex justify-between hover:text-blue-600 cursor-pointer"><span>Global Projects</span> <span className="text-gray-400">(15)</span></li>
                <li className="flex justify-between hover:text-blue-600 cursor-pointer"><span>Events</span> <span className="text-gray-400">(4)</span></li>
              </ul>
            </div>
            
            <div className="bg-[#00084d] p-8 rounded-2xl text-white">
              <h3 className="text-xl font-bold mb-4">Newsletter</h3>
              <p className="text-blue-100 mb-6 text-sm">Stay updated with the latest in tube mill technology.</p>
              <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 px-4 py-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-white/40" />
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
