
import React from 'react';
import { View } from '../App';

interface PostCardProps {
  image: string;
  title: string;
  date: string;
  snippet: string;
  onClick: () => void;
}

const PostCard: React.FC<PostCardProps> = ({ image, title, date, snippet, onClick }) => (
  <div className="bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full group">
    <div className="h-48 overflow-hidden cursor-pointer" onClick={onClick}>
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <h4 
        className="text-lg font-bold text-gray-900 mb-2 leading-tight hover:text-green-600 cursor-pointer transition-colors"
        onClick={onClick}
      >
        {title}
      </h4>
      <p className="text-xs text-green-600 font-medium mb-4 italic">{date}</p>
      <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
        {snippet}
      </p>
      <div className="mt-auto">
        <button 
          onClick={onClick}
          className="text-xs font-bold text-gray-900 hover:text-green-600 cursor-pointer uppercase tracking-wider transition-colors"
        >
          Read More
        </button>
      </div>
    </div>
  </div>
);

interface RecentPostsProps {
  setView: (view: View) => void;
}

const RecentPosts: React.FC<RecentPostsProps> = ({ setView }) => {
  const posts: { title: string; date: string; image: string; snippet: string; view: View }[] = [
    {
      title: "Understanding ERW Tube Mill Technology For Modern Manufacturing",
      date: "Feb 12, 2024",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172987/Obriatl-Milling-Type-Cold-Saw-Cut-Off-4_342x228_irihmb.jpg",
      snippet: "The ERW tube mill is one of the most important pieces of equipment in the steel pipe and industrial manufacturing sector. Understanding how this technology integrates into modern lines is key...",
      view: 'news-erw-tech'
    },
    {
      title: "Unlocking Efficiency: ERW Tube Mill Machines Driving Modern Pipe Production",
      date: "Feb 09, 2024",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172986/Friction-Flying-Cutoff-4-2_342x228_zrdm9g.jpg",
      snippet: "Introduction to ERW Tube MillThe ERW tube mill has become one of the most essential technological advancements in high-volume production. Learn how efficiency is unlocked through precision...",
      view: 'news-efficiency'
    },
    {
      title: "ERW Tube Mill: A Complete Guide To High-Efficiency Steel Tube Manufacturing",
      date: "Feb 05, 2024",
      image: "https://res.cloudinary.com/dstwrqoog/image/upload/v1771172985/Entry-section_342x228_yjwtam.jpg",
      snippet: "The ERW tube mill has become one of the most essential production systems in modern steel works. This guide covers the complete manufacturing cycle from coil entry to finished pipe...",
      view: 'news-guide'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">Recent Post</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <PostCard key={i} {...post} onClick={() => setView(post.view)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentPosts;
