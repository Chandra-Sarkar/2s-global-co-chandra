"use client";
import Link from "next/link";
import TechCard from "./TechCard";
import styles from "./TechGrid.module.css"
import { useEffect, useState } from 'react'
import axios from 'axios';

const TechGrid = () => {

  const [techStackList, setTechStackList] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTechStackList = async () => {
      try {
        const res = await axios.get('https://a2zcart.uk/staging/service/technologyStack');
        const data = res.data;
        if (data.Ack === 1 && data.TechnologyStack.length > 0) {
          setTechStackList(data.TechnologyStack);
        } else {
          setError('No Technology Stack List data found');
        }
      } catch (err) {
        console.error('Axios error:', err);
        setError('Failed to load Technology Stack List Data');
      }

    };

    fetchTechStackList();

  }, []);


  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });

  const openModal = (skillTitle) => {
    setSelectedSkill(skillTitle);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      description: "",
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formPayload = new FormData();
    formPayload.append("full_name", formData.name);
    formPayload.append("email", formData.email);
    formPayload.append("phone", formData.phone);
    formPayload.append("description", formData.description);
    formPayload.append("skill_name", selectedSkill);

    try {
      const res = await axios.post(
        "https://a2zcart.uk/staging/service/hireUsMessage",
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.Ack == '1') {
        console.log('Message sent successfully!');
        closeModal();
      } else {
        alert(res.data.msg || 'Submission failed.');
      }

    } catch (err) {
      console.error("API Error:", err);
      alert("Failed to submit form.");
    } finally {
      setIsSubmitting(false); // Stop loading
    }
  };

  return (
    <>
      <section className={styles.section}>
        <h2>
          OUR PREFERRED TECH STACKS<span>.</span>
        </h2>
        <div className={styles.underline}></div>
        <p>
          Excelling by harnessing state-of-the-art tools and battle-tested methods
          to proactively meet user needs.
        </p>

        <div className={styles.techGrid}>
          {techStackList.map((tech, index) => (
            <div className={styles.techCard} key={index}>
              <div className={styles.techHeader}>
                <img src={tech.image} alt={tech.title} />
                <h3 style={{ marginTop: "25px" }}>{tech.title}</h3>
              </div>
              <p>{tech.description}</p>
              <div style={{ marginTop: "auto" }}>
                <button
                  className="btn"
                  style={{
                    backgroundColor: hoveredIndex === index ? 'var(--clr-def-2)' : 'var(--clr-def)',
                    color: 'var(--clr-white)',
                    fontSize: '13px',
                    fontWeight: 'bold',
                    padding: '10px 24px',
                    borderRadius: '6px',
                    textAlign: 'center',
                    display: 'inline-block',
                    alignSelf: 'flex-start',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => openModal(tech.title)}
                >
                  Hire Us
                </button>
              </div>
            </div>

          ))}
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={closeModal}>
              &times;
            </button>
            <h2 style={{ fontSize: '25px', textAlign: 'center', margin: 0 }}>Contact Us</h2>
            <form className={styles.contactForm} onSubmit={handleSubmit}>
              <label>Name</label>
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
              <label>Email</label>
              <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
              <label>Phone Number</label>
              <input type="tel" name="phone" placeholder="Your Phone Number" value={formData.phone} onChange={handleChange} required />
              <label>Description</label>
              <textarea name="description" placeholder="Describe your requirements" rows="4" value={formData.description} onChange={handleChange} required />
              <button type="submit" className={styles.submitBtn} disabled={isSubmitting} style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}>{isSubmitting ? "Submitting..." : "Submit"}</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default TechGrid;