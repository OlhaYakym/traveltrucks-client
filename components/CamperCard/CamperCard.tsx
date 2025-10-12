import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Camper } from "@/lib/api/api";
import styles from "./CamperCard.module.css";

interface CamperCardProps {
  camper: Camper;
}

// Маппинг удобств на иконки из спрайта
type FeatureConfig = {
  label: string;
  iconId: string;
};

const FEATURE_MAP: Record<string, FeatureConfig> = {
  transmission: { label: "Automatic", iconId: "icon-diagram" },
  engine: { label: "Petrol", iconId: "icon-hugeicons_gas-stove" },
  AC: { label: "AC", iconId: "icon-wind" },
  bathroom: { label: "Bathroom", iconId: "icon-ph_shower" },
  kitchen: { label: "Kitchen", iconId: "icon-cup-hot" },
  TV: { label: "TV", iconId: "icon-tv" },
  radio: { label: "Radio", iconId: "icon-ui-radios" },
  refrigerator: { label: "Refrigerator", iconId: "icon-solar_fridge-outline" },
  microwave: { label: "Microwave", iconId: "icon-lucide_microwave" },
  gas: { label: "Gas", iconId: "icon-hugeicons_gas-stove" },
  water: { label: "Water", iconId: "icon-ion_water-outline" },
};

const CamperEquipmentTag: React.FC<{ label: string; iconId: string }> = ({
  label,
  iconId,
}) => (
  <span className={styles.featureTag}>
    <svg className={styles.featureIcon} width="20" height="20">
      <use href={`/sprite.svg#${iconId}`} />
    </svg>
    {label}
  </span>
);

const CamperCard: React.FC<CamperCardProps> = ({ camper }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  // Расширяем тип Window для хранения избранного
  interface WindowWithFavorites extends Window {
    __favoriteCampers?: string;
  }

  // Загружаем избранное из памяти при монтировании
  useEffect(() => {
    // Используем переменную в памяти вместо localStorage
    const favoritesStr =
      (window as WindowWithFavorites).__favoriteCampers || "[]";
    const favorites = JSON.parse(favoritesStr) as string[];
    setIsFavorite(favorites.includes(camper.id));
  }, [camper.id]);

  // Обработчик добавления/удаления из избранного
  const toggleFavorite = () => {
    const favoritesStr =
      (window as WindowWithFavorites).__favoriteCampers || "[]";
    const favorites = JSON.parse(favoritesStr) as string[];

    if (favorites.includes(camper.id)) {
      const updated = favorites.filter((id: string) => id !== camper.id);
      (window as WindowWithFavorites).__favoriteCampers =
        JSON.stringify(updated);
      setIsFavorite(false);
    } else {
      favorites.push(camper.id);
      (window as WindowWithFavorites).__favoriteCampers =
        JSON.stringify(favorites);
      setIsFavorite(true);
    }
  };

  // Формируем список удобств на основе данных из API
  const equipmentList: Array<{ label: string; iconId: string }> = [];

  // Transmission
  if (camper.transmission === "automatic") {
    equipmentList.push(FEATURE_MAP.transmission);
  }

  // Engine
  if (camper.engine === "petrol" || camper.engine === "diesel") {
    equipmentList.push({
      label: camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1),
      iconId: FEATURE_MAP.engine.iconId,
    });
  }

  // Boolean features
  if (camper.AC) equipmentList.push(FEATURE_MAP.AC);
  if (camper.bathroom) equipmentList.push(FEATURE_MAP.bathroom);
  if (camper.kitchen) equipmentList.push(FEATURE_MAP.kitchen);
  if (camper.TV) equipmentList.push(FEATURE_MAP.TV);
  if (camper.radio) equipmentList.push(FEATURE_MAP.radio);
  if (camper.refrigerator) equipmentList.push(FEATURE_MAP.refrigerator);
  if (camper.microwave) equipmentList.push(FEATURE_MAP.microwave);
  if (camper.gas) equipmentList.push(FEATURE_MAP.gas);
  if (camper.water) equipmentList.push(FEATURE_MAP.water);

  // Берем первое изображение из gallery
  const imageUrl = camper.gallery[0]?.thumb || camper.gallery[0]?.original;

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={imageUrl}
          alt={camper.name}
          fill
          className={styles.image}
          sizes="290px"
        />
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h3>{camper.name}</h3>
          <div className={styles.priceWrapper}>
            <span className={styles.price}>€{camper.price.toFixed(2)}</span>
            <button
              className={styles.favorite}
              onClick={toggleFavorite}
              aria-label="Add to favorites"
            >
              <svg
                className={`${styles.heartIcon} ${
                  isFavorite ? styles.heartActive : ""
                }`}
                width="26"
                height="24"
                viewBox="0 0 26 24"
              >
                <use href="/sprite.svg#icon-heart" />
              </svg>
            </button>
          </div>
        </div>
        <div className={styles.subheader}>
          <span className={styles.rating}>
            <svg width="16" height="16" className={styles.star}>
              <use href="/sprite.svg#icon-star" />
            </svg>
            {camper.rating}({camper.reviews?.length || 0} Reviews)
          </span>
          <span className={styles.location}>
            <svg width="16" height="16">
              <use href="/sprite.svg#icon-Map" />
            </svg>
            {camper.location}
          </span>
        </div>
        <p className={styles.desc}>
          {camper.description.length > 60
            ? camper.description.slice(0, 60) + "..."
            : camper.description}
        </p>
        <div className={styles.features}>
          {equipmentList.map((eq, index) => (
            <CamperEquipmentTag
              key={`${eq.label}-${index}`}
              label={eq.label}
              iconId={eq.iconId}
            />
          ))}
        </div>
        <Link href={`/catalog/${camper.id}`} className={styles.showMoreBtn}>
          Show more
        </Link>
      </div>
    </div>
  );
};

export default CamperCard;
