"use client";

import React from "react";
import { useParams } from "next/navigation";
import CamperDetails from "@/components/CamperDetails/CamperDetails";
import styles from "./page.module.css";

export default function CamperDetailPage() {
  const params = useParams();
  let id = params?.id;

  if (Array.isArray(id)) {
    id = id[0];
  }

  if (!id) {
    return <div className={styles.error}>Invalid camper ID</div>;
  }

  return (
    <main className={styles.page}>
      <CamperDetails camperId={id} />
    </main>
  );
}
