import CommonBanner from '@/components/commonComponents/CommonBanner'
import { CommonPageWrapper } from '@/components/commonComponents/CommonPageWrapper'
import BlogCard from '@/components/homeComponents/blogComponents/BlogCard'
import { ImageProvider2 } from '@/lib/ImageProvider2'
import React from 'react'
import { Link, ScrollRestoration } from 'react-router-dom'

const AllBlogs = () => {
  return (
    <div>
      <ScrollRestoration />
      <CommonBanner bannerImg={ImageProvider2.blogBanner} title="All Blogs" />
      <CommonPageWrapper>
        <div className="grid xmd:grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <Link to="/blog-details" key={index}>
              <BlogCard key={index} />
            </Link>
          ))}
        </div>

        <div className="grid xmd:grid-cols-3 gap-4">
          {
            Array.from({ length: 6 }).map((_, index) => (
              <Link to="/blog-details" key={index}>
                <BlogCard key={index} />
              </Link>
            ))
          }

        </div>

      </CommonPageWrapper>
    </div>
  )
}

export default AllBlogs 