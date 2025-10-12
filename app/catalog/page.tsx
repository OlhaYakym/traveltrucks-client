"use client";

import React, { useEffect, useState } from "react";
import CatalogFilters from "@/components/CatalogFilters/CatalogFilters";
import CamperCard from "@/components/CamperCard/CamperCard";
import { fetchCampers, Camper } from "@/lib/api/api";
import useStore from "@/lib/store/useStore";
import Loader from "@/components/Loader/Loader";
import styles from "./page.module.css";

const PAGE_LIMIT = 4;

type ComponentFilters = {
  location: string;
  equipment: string[];
  vehicleType: string;
};

export default function CatalogPage() {
  const {
    campers,
    setCampers,
    filters,
    setFilters,
    page,
    setPage,
    addCampers,
    clearCampers,
  } = useStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [allFilteredCampers, setAllFilteredCampers] = useState<Camper[]>([]);

  const componentFilters: ComponentFilters = {
    location: filters.location || "",
    equipment: filters.equipment || [],
    vehicleType: filters.CamperType || "",
  };

  useEffect(() => {
    setError(null);
    setLoading(true);
    clearCampers();
    setPage(1);

    fetchCampers({}, 1, 100)
      .then((data) => {
        const campersArray: Camper[] = Array.isArray(data) ? data : [];
        let filtered = campersArray;

        if (filters.location && filters.location.trim()) {
          filtered = filtered.filter((c) =>
            c.location.toLowerCase().includes(filters.location.toLowerCase())
          );
        }

        if (filters.CamperType) {
          const typeMap: Record<string, string> = {
            Van: "panelTruck",
            "Fully Integrated": "fullyIntegrated",
            Alcove: "alcove",
          };

          const apiType = typeMap[filters.CamperType];

          if (apiType) {
            filtered = filtered.filter(
              (c) => c.form?.toLowerCase() === apiType.toLowerCase()
            );
          }
        }

        if (filters.equipment.length > 0) {
          filtered = filtered.filter((c) => {
            return filters.equipment.every((eq) => {
              switch (eq) {
                case "AC":
                  return c.AC === true;
                case "Automatic":
                  return c.transmission === "automatic";
                case "Kitchen":
                  return c.kitchen === true;
                case "TV":
                  return c.TV === true;
                case "Bathroom":
                  return c.bathroom === true;
                case "Microwave":
                  return c.microwave === true;
                case "Water":
                  return c.water === true;
                case "Radio":
                  return c.radio === true;
                case "Gas":
                  return c.gas === true;
                case "Refrigerator":
                  return c.refrigerator === true;
                default:
                  return false;
              }
            });
          });
        }

        setAllFilteredCampers(filtered);

        if (filtered.length === 0) {
          setCampers([]);
          if (
            filters.location ||
            filters.CamperType ||
            filters.equipment.length > 0
          ) {
            setError("Nothing found for your filters");
          } else {
            setError("No campers available");
          }
          setHasMore(false);
        } else {
          const firstPage = filtered.slice(0, PAGE_LIMIT);
          setCampers(firstPage);
          setHasMore(filtered.length > PAGE_LIMIT);
        }
      })
      .catch((err) => {
        console.error("Data loading error:", err);
        setError("Error loading data. Please try again later.");
        setHasMore(false);
        setCampers([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [filters, setCampers, clearCampers, setPage]);

  useEffect(() => {
    if (page === 1) return;

    const startIndex = (page - 1) * PAGE_LIMIT;
    const endIndex = startIndex + PAGE_LIMIT;
    const paginatedResults = allFilteredCampers.slice(startIndex, endIndex);

    if (paginatedResults.length > 0) {
      addCampers(paginatedResults);
    }

    setHasMore(endIndex < allFilteredCampers.length);
  }, [page, allFilteredCampers, addCampers]);

  const onFiltersChange = (newFilters: ComponentFilters) => {
    setFilters({
      location: newFilters.location,
      equipment: newFilters.equipment,
      CamperType: newFilters.vehicleType,
    });
    setError(null);
  };

  return (
    <div className={styles.catalogPage}>
      <CatalogFilters filters={componentFilters} onChange={onFiltersChange} />

      <div className={styles.campersList}>
        {loading && (
          <div className={styles.loaderWrapper}>
            <Loader />
          </div>
        )}

        {!loading && campers.length > 0 && (
          <>
            {campers.map((camper) => (
              <CamperCard key={camper.id} camper={camper} />
            ))}
          </>
        )}

        {!loading && error && <div className={styles.error}>{error}</div>}

        {!loading && !error && hasMore && campers.length > 0 && (
          <button
            onClick={() => setPage(page + 1)}
            className={styles.loadMoreBtn}
          >
            Load more
          </button>
        )}
      </div>
    </div>
  );
}
