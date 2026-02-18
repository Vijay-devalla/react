import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

function BlogOne() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // 🔁 CHANGE ONLY THIS WHEN MOVING TO PRODUCTION
  const API_URL =
    "http://localhost/aica/react-wp/wp-json/wp/v2/posts?_embed&per_page=6";

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setPosts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("WordPress API Error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  if (loading) {
    return <p className="text-center">Loading blogs...</p>;
  }

  if (error) {
    return <p className="text-center">Failed to load blogs.</p>;
  }

  return (
    <section className="bg-smoke overflow-hidden space" id="blog-sec">
      <div className="container shape-mockup-wrap">

        {/* Section Header */}
        <div className="mb-30 text-center text-md-start">
          <div className="row align-items-center justify-content-between">
            <div className="col-md-7">
              <div className="title-area mb-md-0">
                <span className="sub-title">Blog & News</span>
                <h2 className="sec-title">Latest Articles</h2>
              </div>
            </div>
            <div className="col-md-auto">
              <Link to="/blog" className="th-btn style4 th-icon">
                See More Articles
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Slider */}
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            576: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="swiper th-slider has-shadow"
        >
          {posts.map((post) => {
            const featuredImage =
              post?._embedded?.["wp:featuredmedia"]?.[0]?.media_details
                ?.sizes?.large?.source_url ||
              post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
              "/assets/img/blog/placeholder.jpg";

            const imageAlt =
              post?._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
              post?.title?.rendered;

            return (
              <SwiperSlide key={post.id}>
                <div className="blog-box th-ani">

                  <div className="blog-img global-img">
                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <img src={featuredImage} alt={imageAlt} />
                    </a>
                  </div>

                  <div className="blog-box_content">
                    <div className="blog-meta">
                      <span>
                        {new Date(post.date).toDateString()}
                      </span>
                      <span>• 5 min read</span>
                    </div>

                    <h3 className="box-title">
                      <a
                        href={post.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {post.title.rendered}
                      </a>
                    </h3>

                    <a
                      href={post.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="th-btn style4 th-icon"
                    >
                      Read More
                    </a>
                  </div>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Decorative Shapes */}
        <div
          className="shape-mockup shape1 d-none d-xxl-block"
          style={{ bottom: "20%", left: "-17%" }}
        >
          <img src="/assets/img/shape/shape_1.png" alt="shape" />
        </div>

        <div
          className="shape-mockup shape2 d-none d-xl-block"
          style={{ bottom: "5%", left: "-17%" }}
        >
          <img src="/assets/img/shape/shape_2.png" alt="shape" />
        </div>

        <div
          className="shape-mockup shape3 d-none d-xxl-block"
          style={{ bottom: "12%", left: "-10%" }}
        >
          <img src="/assets/img/shape/shape_3.png" alt="shape" />
        </div>

      </div>
    </section>
  );
}

export default BlogOne;
