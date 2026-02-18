import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "./Modal";

function GalleryInner() {
  const [images, setImages] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState("");

  const API_URL = "http://localhost/aica/react-wp";

  useEffect(() => {
    async function fetchGalleryImages() {
      try {
        const res = await fetch(
          `${API_URL}/wp-json/wp/v2/media?per_page=100`
        );

        const data = await res.json();

        const formatted = data.map((item) => ({
          id: item.id,
          src: item.source_url,
          alt: item.alt_text || "gallery image",
        }));

        setImages(formatted);
      } catch (err) {
        console.error("Media fetch error:", err);
      }
    }

    fetchGalleryImages();
  }, []);

  const openModal = (src, e) => {
    e.preventDefault();
    setModalImage(src);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImage("");
  };

  return (
    <div className="overflow-hidden space" id="gallery-sec">
      <div className="container-fluid">

        <div className="title-area mb-30 text-center">
          <span className="sub-title">Explore Us</span>
          <h2 className="sec-title">A truly exceptional experience</h2>
        </div>

        <div className="row gy-4 gallery-row4">
          {images.map((img) => (
            <div className="col-auto" key={img.id}>
              <div className="gallery-box style5">
                <div className="gallery-img global-img">

                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="lazy-img"
                    onLoad={(e) =>
                      e.currentTarget.classList.add("loaded")
                    }
                  />

                  <Link
                    to="#"
                    className="icon-btn popup-image"
                    onClick={(e) => openModal(img.src, e)}
                  >
                    <i className="fal fa-magnifying-glass-plus" />
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>

        <Modal
          isOpen={isModalOpen}
          closeModal={closeModal}
          imageSrc={modalImage}
        />

      </div>
    </div>
  );
}

export default GalleryInner;
