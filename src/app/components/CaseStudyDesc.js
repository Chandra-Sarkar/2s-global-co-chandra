import React, { useState } from 'react'
import Link from 'next/link'
import styles from './CaseStudyDesc.module.css'

function CaseStudyDesc({ title, image, description, pdf }) {
  const [isHovered, setIsHovered] = useState(false)

  const baseStyle = {
    backgroundColor: isHovered ? 'var(--clr-def-2)' : 'var(--clr-def)',
    color: 'var(--clr-white)',
    fontWeight: 'bold',
    padding: '2rem 5.4rem',
    borderRadius: '6px',
    textAlign: 'center',
    textDecoration: 'none',
    display: 'inline-block',
    width: '225px'
  }

  return (
    <div className={styles.projectBodyWrapper}>
      <div className={styles.projectCard}>
        <img
          src={image}
          alt={title}
          className={styles.projectImage}
          style={{ width: 'unset' }}
        />

        <div className={styles.projectContent}>
          <h2 className={styles.projectTitle}>
            {title}
          </h2>
        </div>

        <div className={styles.fullWidthContent}>
          <p
            className={styles.projectDescription} style={{fontSize: "17px"}}
            dangerouslySetInnerHTML={{ __html: description }}
          ></p>

          {pdf && (
            <Link
              href={pdf}
              download
              className={`${styles.btn1} ${styles.btnMd}`}
              style={baseStyle}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Download
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default CaseStudyDesc
