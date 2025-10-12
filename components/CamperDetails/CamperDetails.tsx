"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { fetchCamperById, Camper } from "@/lib/api/api";
import BookingForm from "../BookingForm/BookingForm";
import Loader from "@/components/Loader/Loader";
import styles from "./CamperDetails.module.css";

type Tab = "features" | "reviews";

interface CamperDetailsProps {
  camperId: string;
}

type FeatureConfig = {
  label: string;
  iconId: string;
};

const FEATURE_MAP: Record<string, FeatureConfig> = {
  AC: { label: "AC", iconId: "icon-wind" },
  transmission: { label: "Automatic", iconId: "icon-diagram" },
  kitchen: { label: "Kitchen", iconId: "icon-cup-hot" },
  TV: { label: "TV", iconId: "icon-tv" },
  bathroom: { label: "Bathroom", iconId: "icon-ph_shower" },
  radio: { label: "Radio", iconId: "icon-ui-radios" },
  refrigerator: { label: "Refrigerator", iconId: "icon-solar_fridge-outline" },
  microwave: { label: "Microwave", iconId: "icon-lucide_microwave" },
  gas: { label: "Gas", iconId: "icon-hugeicons_gas-stove" },
  water: { label: "Water", iconId: "icon-ion_water-outline" },
};

const CamperDetails: React.FC<CamperDetailsProps> = ({ camperId }) => {
  const [camper, setCamper] = useState<Camper | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("features");
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchCamperById(camperId)
      .then((data) => {
        setCamper(data);
      })
      .catch(() => {
        setError("Error loading camper details");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [camperId]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen || !camper) return;

      if (e.key === "Escape") {
        setLightboxOpen(false);
        document.body.style.overflow = "auto";
      } else if (e.key === "ArrowLeft") {
        setCurrentImageIndex((prev) =>
          prev === 0 ? camper.gallery.length - 1 : prev - 1
        );
      } else if (e.key === "ArrowRight") {
        setCurrentImageIndex((prev) => (prev + 1) % camper.gallery.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, currentImageIndex, camper]);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  const handleNextImage = () => {
    if (!camper) return;
    setCurrentImageIndex((prev) => (prev + 1) % camper.gallery.length);
  };

  const handlePrevImage = () => {
    if (!camper) return;
    setCurrentImageIndex((prev) =>
      prev === 0 ? camper.gallery.length - 1 : prev - 1
    );
  };

  const handleReviewsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveTab("reviews");

    setTimeout(() => {
      const reviewsSection = document.getElementById("reviews-section");
      if (reviewsSection) {
        reviewsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  if (!camper) {
    return <div className={styles.error}>Camper not found</div>;
  }

  const equipmentList: Array<{ label: string; iconId: string }> = [];
  if (camper.AC) equipmentList.push(FEATURE_MAP.AC);
  if (camper.transmission === "automatic")
    equipmentList.push(FEATURE_MAP.transmission);
  if (camper.kitchen) equipmentList.push(FEATURE_MAP.kitchen);
  if (camper.TV) equipmentList.push(FEATURE_MAP.TV);
  if (camper.bathroom) equipmentList.push(FEATURE_MAP.bathroom);
  if (camper.radio) equipmentList.push(FEATURE_MAP.radio);
  if (camper.refrigerator) equipmentList.push(FEATURE_MAP.refrigerator);
  if (camper.microwave) equipmentList.push(FEATURE_MAP.microwave);
  if (camper.gas) equipmentList.push(FEATURE_MAP.gas);
  if (camper.water) equipmentList.push(FEATURE_MAP.water);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{camper.name}</h1>
      <div className={styles.ratingLocation}>
        <a
          href="#reviews-section"
          className={styles.rating}
          onClick={handleReviewsClick}
          style={{
            color: "inherit",
            cursor: "pointer",
          }}
        >
          <svg className={styles.ratingStar} width="16" height="16">
            <use xlinkHref="/sprite.svg#icon-star"></use>
          </svg>
          {camper.rating.toFixed(1)} ({camper.reviews?.length || 0} Reviews)
        </a>
        <span className={styles.location}>
          <svg className={styles.icon} width="16" height="16">
            <use xlinkHref="/sprite.svg#icon-Map"></use>
          </svg>
          {camper.location}
        </span>
      </div>

      <div className={styles.price}>€{camper.price.toFixed(2)}</div>

      <div className={styles.gallery}>
        {camper.gallery.map((img, idx) => (
          <div
            key={idx}
            className={styles.imageWrapper}
            onClick={() => openLightbox(idx)}
          >
            <Image
              src={img.original}
              alt={`${camper.name} image ${idx + 1}`}
              fill
              sizes="180px"
              style={{
                objectFit: "cover",
                borderRadius: "12px",
                cursor: "pointer",
              }}
              priority={idx === 0}
            />
          </div>
        ))}
      </div>

      <p className={styles.description}>{camper.description}</p>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${
            activeTab === "features" ? styles.active : ""
          }`}
          onClick={() => setActiveTab("features")}
          type="button"
        >
          Features
        </button>
        <button
          className={`${styles.tab} ${
            activeTab === "reviews" ? styles.active : ""
          }`}
          onClick={() => setActiveTab("reviews")}
          type="button"
        >
          Reviews
        </button>
      </div>

      <div className={styles.contentWrapper}>
        {activeTab === "features" && (
          <div className={styles.featuresSection}>
            <div className={styles.equipmentList}>
              {equipmentList.map((eq, index) => (
                <span
                  key={`${eq.label}-${index}`}
                  className={styles.equipmentTag}
                >
                  <svg className={styles.featureIcon} width="20" height="20">
                    <use href={`/sprite.svg#${eq.iconId}`} />
                  </svg>
                  {eq.label}
                </span>
              ))}
            </div>

            <h3>Vehicle details</h3>
            <table className={styles.detailsTable}>
              <tbody>
                <tr>
                  <td>Form</td>
                  <td>{camper.form}</td>
                </tr>
                <tr>
                  <td>Length</td>
                  <td>{camper.length}</td>
                </tr>
                <tr>
                  <td>Width</td>
                  <td>{camper.width}</td>
                </tr>
                <tr>
                  <td>Height</td>
                  <td>{camper.height}</td>
                </tr>
                <tr>
                  <td>Tank</td>
                  <td>{camper.tank}</td>
                </tr>
                <tr>
                  <td>Consumption</td>
                  <td>{camper.consumption}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "reviews" && (
          <div id="reviews-section" className={styles.reviewsSection}>
            {!camper.reviews?.length && <p>No reviews yet.</p>}
            {camper.reviews?.map((review, idx) => (
              <div key={idx} className={styles.review}>
                <div className={styles.reviewHeader}>
                  <div className={styles.avatar}>
                    {review.reviewer_name.charAt(0)}
                  </div>
                  <div>
                    <div className={styles.reviewerName}>
                      {review.reviewer_name}
                    </div>
                    <div className={styles.stars}>
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`${styles.starIcon} ${
                            i < review.reviewer_rating
                              ? styles.filledStar
                              : styles.emptyStar
                          }`}
                          width="16"
                          height="16"
                        >
                          <use xlinkHref="/sprite.svg#icon-star"></use>
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className={styles.reviewComment}>{review.comment}</p>
              </div>
            ))}
          </div>
        )}

        <div className={styles.bookingFormWrapper}>
          <BookingForm />
        </div>
      </div>

      {lightboxOpen && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <div className={styles.lightboxContent}>
            <button
              className={styles.closeButton}
              onClick={closeLightbox}
              aria-label="Close"
            >
              ✕
            </button>
            <button
              className={`${styles.navButton} ${styles.prevButton}`}
              onClick={(e) => {
                e.stopPropagation();
                handlePrevImage();
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
            <div className={styles.lightboxImageWrapper}>
              <Image
                src={camper.gallery[currentImageIndex].original}
                alt={`${camper.name} image ${currentImageIndex + 1}`}
                fill
                style={{ objectFit: "contain" }}
                priority
              />
            </div>
            <button
              className={`${styles.navButton} ${styles.nextButton}`}
              onClick={(e) => {
                e.stopPropagation();
                handleNextImage();
              }}
              aria-label="Next image"
            >
              ›
            </button>
            <div className={styles.imageCounter}>
              {currentImageIndex + 1} / {camper.gallery.length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CamperDetails;
