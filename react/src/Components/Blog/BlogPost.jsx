import React from "react";
import { Link } from "react-router-dom";

function BlogPost({ blogImage, blogTitle, blogDate, blogLink }) {
  return (
    <div className="blog-box mb-30">
      <div className="blog-img">
        <Link to={blogLink}>
          <img src={blogImage} alt={blogTitle} />
        </Link>
      </div>

      <div className="blog-content">
        <div className="blog-meta">
          <span>{new Date(blogDate).toDateString()}</span>
        </div>

        <h3 className="blog-title">
          <Link to={blogLink}>{blogTitle}</Link>
        </h3>

        <Link to={blogLink} className="th-btn">
          Read More
        </Link>
      </div>
    </div>
  );
}

export default BlogPost;
