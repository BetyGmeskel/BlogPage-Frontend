"use client";
import React from 'react'
import { useState } from 'react'
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const BlogPostForm = () => {
    const [image, setImage] = useState('')
    const [title, setTitle] = useState('')    
    const [content, setContent] = useState('')
    const [author, setAuthor] = useState('')
    const [category, setCategory] = useState('')


const handleSubmit = (e) => {
    e.preventDefault();
    const postData = {title, image, content, author, category};
    
    console.log(postData);

    setImage('null');
    setTitle('');
    setContent('');
    setAuthor('');
    setCategory('tech');    
    };

    const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setImage(URL.createObjectURL(file));
    } 
};

return (

    <div className=' p-4 rounded-lg justify-center items-center w-full max-w-md mx-auto'>
     <Link
        href="/blog/betty"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6 text-sm sm:text-base"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Blog
      </Link>

    <h2 className='text-2xl font-bold mb-4 text-black'>Create a New Blog Post</h2>
    <form onSubmit={handleSubmit}>  
       
    
        <label htmlFor="image" className='text-black'>Upload Image:</label>
        <input
        type="file"
        id="image"
        accept="image/*"
        onChange={handleImageChange}
        required
        className='border border-gray-300 rounded p-2 mb-4 text-black'
        />
        <br />

         <label htmlFor="title" className='text-black'>Title:</label>
        <input
        type="text"
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className='border border-gray-300 rounded p-2 mb-4 text-black'
        />
        <br />

        <label htmlFor="content" className='text-black'>Content:</label>
        <textarea
        id="content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        className='border border-gray-300 rounded p-2 mb-4 text-black
        rows-4'
        />
        <br />

        <label htmlFor="author" className='text-black'>Author:</label>
        <input
        type="text"
        id="author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
        className='border border-gray-300 rounded p-2 mb-4 text-black'
        />
        <br />

        <label htmlFor="category" className='text-black'>Category:</label>
        <select
        id="category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}  
        
        required
        className='border border-gray-300 rounded p-2 mb-4 text-black'
        >
        <option value="tech">Tech</option>
        <option value="lifestyle">Lifestyle</option>
        <option value="business">Business</option>
        <option value="automotive">Automotive</option>
        </select>
        <br />

        <button type="submit" className='bg-blue-500 text-white rounded-2xl p-2'>Create Post</button>
    </form>
    </div>
  );
}

export default BlogPostForm