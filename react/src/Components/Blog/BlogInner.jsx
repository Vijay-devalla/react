import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BlogPost from "./BlogPost";

function BlogInner() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const postsPerPage = 10;

  const POSTS_API =
    "http://localhost/aica/react-wp/wp-json/wp/v2/posts?_embed&per_page=100";

  const CATEGORIES_API =
    "http://localhost/aica/react-wp/wp-json/wp/v2/categories?per_page=100";

  const TAGS_API =
    "http://localhost/aica/react-wp/wp-json/wp/v2/tags?per_page=100";

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [postsRes, catRes, tagRes] = await Promise.all([
          fetch(POSTS_API),
          fetch(CATEGORIES_API),
          fetch(TAGS_API),
        ]);

        const postsData = await postsRes.json();
        const catData = await catRes.json();
        const tagData = await tagRes.json();

        setPosts(Array.isArray(postsData) ? postsData : []);
        setCategories(Array.isArray(catData) ? catData : []);
        setTags(Array.isArray(tagData) ? tagData : []);
      } catch (error) {
        console.error("WP API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getFeaturedImage = (post) => {
    const media = post?._embedded?.["wp:featuredmedia"]?.[0];
    return (
      media?.media_details?.sizes?.large?.source_url ||
      media?.media_details?.sizes?.medium?.source_url ||
      media?.source_url ||
      "/assets/img/blog/placeholder.jpg"
    );
  };

  if (loading) return <p className="text-center">Loading blogs...</p>;

  return (
    <section className="th-blog-wrapper space-top space-extra-bottom">
      <div className="container">
        <div className="row">

          {/* BLOG LIST */}
          <div className="col-xxl-8 col-lg-7">
            {currentPosts.map((post) => (
              <BlogPost
                key={post.id}
                blogID={post.id}
                blogImage={getFeaturedImage(post)}
                blogTitle={post.title.rendered}
                blogDate={post.date}
                blogLink={post.link}
              />
            ))}

            {/* Pagination */}
            <div className="th-pagination">
              <ul>
                {Array.from({ length: totalPages }, (_, i) => (
                  <li key={i}>
                    <Link
                      to="#"
                      className={currentPage === i + 1 ? "active" : ""}
                      onClick={() => handlePageChange(i + 1)}
                    >
                      {i + 1}
                    </Link>
                  </li>
                ))}
                {currentPage < totalPages && (
                  <li>
                    <Link
                      to="#"
                      className="next-page"
                      onClick={() => handlePageChange(currentPage + 1)}
                    >
                      Next <img src="/assets/img/icon/arrow-right4.svg" alt="" />
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* SIDEBAR */}
          <div className="col-xxl-4 col-lg-5">
            <aside className="sidebar-area">

              {/* Search */}
              <div className="widget widget_search">
                <form className="search-form">
                  <input type="text" placeholder="Search" />
                  <button type="submit">
                    <i className="far fa-search" />
                  </button>
                </form>
              </div>

              {/* 🔥 DYNAMIC CATEGORIES */}
              <div className="widget widget_categories">
                <h3 className="widget_title">Categories</h3>
                <ul>
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <a
                        href={cat.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img src="assets/img/theme-img/map.svg" alt="" />
                        {cat.name}
                      </a>
                      <span>({cat.count})</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent Posts */}
              <div className="widget">
                <h3 className="widget_title">Recent Posts</h3>
                <div className="recent-post-wrap">
                  {posts.slice(0, 3).map((post) => (
                    <div className="recent-post" key={post.id}>
                      <div className="media-img">
                        <a href={post.link} target="_blank" rel="noreferrer">
                          <img src={getFeaturedImage(post)} alt="" />
                        </a>
                      </div>
                      <div className="media-body">
                        <h4 className="post-title">
                          <a href={post.link} target="_blank" rel="noreferrer">
                            {post.title.rendered}
                          </a>
                        </h4>
                        <div className="recent-post-meta">
                          <span>
                            <i className="fa-regular fa-calendar" />{" "}
                            {new Date(post.date).toDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 🔥 DYNAMIC TAGS */}
              <div className="widget widget_tag_cloud">
                <h3 className="widget_title">Popular Tags</h3>
                <div className="tagcloud">
                  {tags.map((tag) => (
                    <a
                      key={tag.id}
                      href={tag.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {tag.name}
                    </a>
                  ))}
                </div>
              </div>

            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogInner;
