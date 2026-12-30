"use client";
import { useApi } from "./useApi";

// Searches for the delivery fields: cities first, then the branches of one city.
export function useNovaPoshta() {
  const { novaPoshta } = useApi();
  return {
    searchCities: novaPoshta.cities,
    searchWarehouses: novaPoshta.warehouses,
  };
}
