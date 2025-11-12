import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiCalendar, FiArrowLeft, FiUser } from "react-icons/fi";

const BlogDetails = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const blog = state?.blog;

  // Handle missing blog (direct access)
  if (!blog) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <p className="text-gray-700 mb-4 text-lg">Blog not found.</p>
        <button
          onClick={() => navigate("/")}
          className="px-8 py-2 bg-[#0A1721] text-white rounded-lg hover:bg-[#132838] transition-all duration-300"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="px-6 sm:px-8 py-12">
      <article className="container mx-auto">
        {/* 🔙 Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-amber-600 mt-10 mb-4 text-lg font-semibold hover:underline"
        >
          <FiArrowLeft className="mr-2" /> Back to Blogs
        </button>

        {/* 🖼️ Hero Section */}
        <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-md">
          <motion.img
            src={blog.image}
            alt={blog.title}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-full"
          />

          {/* 🏷️ Overlay Title (Desktop only) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="hidden md:block absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center text-white px-4"
          >
            <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow-lg leading-tight max-w-3xl mx-auto">
              {blog.title}
            </h1>

            <div className="flex justify-center items-center gap-4 mt-3 text-amber-100 text-sm">
              <span className="flex items-center gap-2">
                <FiCalendar /> {blog.date}
              </span>
              <span className="flex items-center gap-2">
                <FiUser /> {blog.author || "Admin"}
              </span>
            </div>
          </motion.div>
        </div>

        {/* 📱 Title Below Image (Mobile only) */}
        <div className="block md:hidden text-start mt-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-amber-900 mb-2">
            {blog.title}
          </h1>
          <div className="flex justify-start items-center gap-4 text-amber-700 text-sm">
            <span className="flex items-center gap-2">
              <FiCalendar /> {blog.date}
            </span>
            <span className="flex items-center gap-2">
              <FiUser /> {blog.author || "Admin"}
            </span>
          </div>
        </div>

        {/* 📝 Blog Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto pb-12 text-amber-800 leading-relaxed"
        >
          <div className="my-12 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>

          {/* HTML Content Rendering */}
          <div
            className="prose prose-lg prose-amber max-w-none text-start"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </motion.div>
      </article>
    </div>
  );
};

export default BlogDetails;
