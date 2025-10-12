import React, { useState, useEffect, useRef } from "react";
import styles from "./CatalogFilters.module.css";

interface FiltersProps {
  filters: {
    location: string;
    equipment: string[];
    vehicleType: string;
  };
  onChange: (filters: FiltersProps["filters"]) => void;
}

interface LocationSuggestion {
  display_name: string;
  place_id: number;
}

const equipmentOptions = [
  { label: "AC", icon: "icon-wind" },
  { label: "Automatic", icon: "icon-diagram" },
  { label: "Kitchen", icon: "icon-cup-hot" },
  { label: "TV", icon: "icon-tv" },
  { label: "Bathroom", icon: "icon-ph_shower" },
  { label: "Radio", icon: "icon-ui-radios" },
  { label: "Refrigerator", icon: "icon-solar_fridge-outline" },
  { label: "Microwave", icon: "icon-lucide_microwave" },
  { label: "Gas", icon: "icon-hugeicons_gas-stove" },
  { label: "Water", icon: "icon-ion_water-outline" },
];

const vehicleTypeOptions = [
  { label: "Van", icon: "icon-bi_grid" },
  { label: "Fully Integrated", icon: "icon-bi_grid-1x2" },
  { label: "Alcove", icon: "icon-bi_grid-3x3-gap" },
];

const CatalogFilters: React.FC<FiltersProps> = ({ filters, onChange }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [locationSuggestions, setLocationSuggestions] = useState<
    LocationSuggestion[]
  >([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Функция для получения предложений локаций из OpenStreetMap Nominatim API
  const fetchLocationSuggestions = async (query: string) => {
    if (query.trim().length < 2) {
      setLocationSuggestions([]);
      return;
    }

    setIsLoadingSuggestions(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?` +
          `format=json&q=${encodeURIComponent(query)}&` +
          `limit=7&addressdetails=1`,
        {
          headers: {
            "Accept-Language": "en",
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setLocationSuggestions(data);
      }
    } catch (error) {
      console.error("Error fetching location suggestions:", error);
      setLocationSuggestions([]);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (localFilters.location.trim().length >= 2) {
      debounceTimerRef.current = setTimeout(() => {
        fetchLocationSuggestions(localFilters.location);
      }, 500);
    } else {
      setLocationSuggestions([]);
    }

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [localFilters.location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleEquipment = (item: string) => {
    const newEquip = localFilters.equipment.includes(item)
      ? localFilters.equipment.filter((e) => e !== item)
      : [...localFilters.equipment, item];
    setLocalFilters({ ...localFilters, equipment: newEquip });
  };

  const handleSearch = () => {
    onChange(localFilters);
    setShowSuggestions(false);
  };

  const handleLocationKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleLocationSelect = (location: string) => {
    setLocalFilters({ ...localFilters, location });
    setShowSuggestions(false);
    setLocationSuggestions([]);
    inputRef.current?.focus();
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalFilters({ ...localFilters, location: value });

    if (value.trim().length >= 2) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setLocationSuggestions([]);
    }
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.location}>
        <label htmlFor="location">Location</label>
        <div style={{ position: "relative" }}>
          <svg
            width="20"
            height="20"
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              fill: "#101828",
              zIndex: 1,
            }}
          >
            <use href="/sprite.svg#icon-Map"></use>
          </svg>
          <input
            ref={inputRef}
            id="location"
            type="text"
            placeholder="Enter city or country"
            value={localFilters.location}
            onChange={handleLocationChange}
            onKeyDown={handleLocationKeyDown}
            className={styles.input}
            style={{ paddingLeft: "40px" }}
            autoComplete="off"
          />

          {showSuggestions && (
            <div ref={suggestionsRef} className={styles.suggestions}>
              {isLoadingSuggestions ? (
                <div
                  className={styles.suggestionItem}
                  style={{ cursor: "default" }}
                >
                  Loading...
                </div>
              ) : locationSuggestions.length > 0 ? (
                locationSuggestions.map((location) => (
                  <button
                    key={location.place_id}
                    type="button"
                    className={styles.suggestionItem}
                    onClick={() => handleLocationSelect(location.display_name)}
                  >
                    <svg width="16" height="16" style={{ marginRight: "8px" }}>
                      <use href="/sprite.svg#icon-Map"></use>
                    </svg>
                    {location.display_name}
                  </button>
                ))
              ) : localFilters.location.trim().length >= 2 ? (
                <div
                  className={styles.suggestionItem}
                  style={{ cursor: "default" }}
                >
                  No locations found
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4>Filters</h4>

        <div className={styles.filterCategory}>
          <h5>Vehicle equipment</h5>
          <div style={{ borderTop: "1px solid #dadde1", paddingTop: "24px" }}>
            <div className={styles.features}>
              {equipmentOptions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => toggleEquipment(item.label)}
                  className={styles.featureBtn}
                  aria-pressed={localFilters.equipment.includes(item.label)}
                >
                  <svg className={styles.featureIcon} width="32" height="32">
                    <use href={`/sprite.svg#${item.icon}`}></use>
                  </svg>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.filterCategory}>
          <h5>Vehicle type</h5>
          <div style={{ borderTop: "1px solid #dadde1", paddingTop: "24px" }}>
            <div className={styles.features}>
              {vehicleTypeOptions.map((type) => (
                <button
                  key={type.label}
                  type="button"
                  onClick={() =>
                    setLocalFilters({
                      ...localFilters,
                      vehicleType:
                        localFilters.vehicleType === type.label
                          ? ""
                          : type.label,
                    })
                  }
                  className={styles.featureBtn}
                  aria-pressed={localFilters.vehicleType === type.label}
                >
                  <svg className={styles.featureIcon} width="32" height="32">
                    <use href={`/sprite.svg#${type.icon}`}></use>
                  </svg>
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSearch}
          className={styles.searchBtn}
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default CatalogFilters;
