// app/components/GalleryImage.js
import React from 'react';
import styles from './galleryImage.module.css'; // Import the CSS Module

const GalleryImage = ({ images }) => {
  return (
    <section className={styles.gallerySection}>
      <div className={styles.galleryContainer}>
        {images.map((imgUrl, index) => (
          <a key={index} data-fancybox="gallery" href={imgUrl} className={styles.galleryItem}>
            <img
              style={{height: '100px', width:'100px'}}
              src={imgUrl}
              alt={`Gallery Image ${index + 1}`}
              className={styles.galleryImage}
            />
          </a>
        ))}
      </div>
    </section>
  );
};

export default GalleryImage;