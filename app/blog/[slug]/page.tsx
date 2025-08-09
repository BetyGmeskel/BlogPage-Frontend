import React from "react";
import BlogPost from "../../component/BlogPosts";
import RelatedPosts from "../../component/RelatedPosts";
import BlogPostForm from "../../component/BlogPostForm";

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  // In a real app, you would fetch the blog post data based on the slug
  // For now, we'll use the existing data structure
  
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 max-w-7xl">
        <BlogPost slug={params.slug} />
        <RelatedPosts currentSlug={params.slug} />
        {/* <BlogPostForm /> */}
      </div>
    </div>
  );
}
