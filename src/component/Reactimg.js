import React, { useState } from 'react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';

function ReactImg() {
  const images = [
    "https://picsum.photos/id/1011/800/1200",
    "https://picsum.photos/id/1012/1200/800",
    "https://picsum.photos/id/1015/1000/1000",
    "https://picsum.photos/id/1016/900/1200",
    "https://picsum.photos/id/1018/1000/800",
    "https://picsum.photos/id/1020/800/1000",
    "https://picsum.photos/id/1021/800/1000",
    "https://picsum.photos/id/1022/800/1000",
    "https://picsum.photos/id/1023/800/1000",
    "https://picsum.photos/id/1024/800/1000",
    "https://picsum.photos/id/1025/800/1000",
    "https://picsum.photos/id/1026/800/1000",
    "https://picsum.photos/id/1027/800/1000",
    "https://picsum.photos/id/1028/800/1000",
    "https://picsum.photos/id/1029/800/1000",
  ];

  const [selectedImg, setSelectedImg] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (img, index) => {
    setSelectedImg(img);
    setCurrentIndex(index);
  };

  const closeModal = () => setSelectedImg('');

  const changeImage = (direction) => {
    const newIndex =
      direction === 'next'
        ? (currentIndex + 1) % images.length
        : (currentIndex - 1 + images.length) % images.length;
    setSelectedImg(images[newIndex]);
    setCurrentIndex(newIndex);
  };

  return (
    <>
      {selectedImg && (
        <div className="modal">
          <div className="modal-content">
            <button onClick={closeModal} className="close-button">×</button>

            <div className="zoom-image-wrapper">
              <img src={selectedImg} alt="Selected" className="modal-img" />
            </div>

            <div className="modal-nav">
              <button onClick={() => changeImage('prev')} className="nav-button">Previous</button>
              <button onClick={() => changeImage('next')} className="nav-button">Next</button>
            </div>
          </div>
        </div>
      )}

      <div className="gallery-container">
        <h1 className="gallery-title">IMAGE GALLERY</h1>
        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
          <Masonry gutter="10px">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Gallery ${index}`}
                className="gallery-img"
                onClick={() => openModal(image, index)}
              />
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </>
  );
}

export default ReactImg;
