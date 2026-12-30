"use client";
import { useFormikContext } from "formik";
import { SuggestField } from "@/components/SuggestField";
import { useNovaPoshta } from "@/hooks/useNovaPoshta";
import type { NovaPoshtaValues } from "./nova-poshta-form";

export function NovaPoshtaFields() {
  const { searchCities, searchWarehouses } = useNovaPoshta();
  const { values, setValues } = useFormikContext<NovaPoshtaValues>();
  const { cityRef, searchDown, warehouseRef } = values;

  const update = (patch: Partial<NovaPoshtaValues>) =>
    setValues((prev) => ({ ...prev, ...patch }));
  const onSearched = (ok: boolean) => update({ searchDown: !ok });
  // Branches belong to a city, so a new city starts the branch over.
  const setCity = (city: string, ref: string) =>
    update({ city, cityRef: ref, warehouse: "", warehouseRef: "" });

  return (
    <>
      {searchDown && (
        <div
          className="border p-2 text-sm"
          role="status"
          style={{
            borderColor: "var(--ab-border)",
            background: "var(--ab-bg-alt)",
          }}
        >
          Пошук відділень зараз недоступний. Введіть місто та відділення вручну.
        </div>
      )}
      <SuggestField
        label="Місто"
        minLength={2}
        name="city"
        onPick={(o) => setCity(o.name, o.ref)}
        onSearched={onSearched}
        onType={(text) => setCity(text, "")}
        picked={Boolean(cityRef)}
        placeholder="Почніть вводити назву"
        search={searchCities}
      />
      <SuggestField
        disabled={!(cityRef || searchDown)}
        // A new city drops a branch search still running for the old one.
        key={cityRef}
        label="Відділення або поштомат"
        minLength={0}
        name="warehouse"
        onPick={(o) => update({ warehouse: o.name, warehouseRef: o.ref })}
        onSearched={onSearched}
        onType={(warehouse) => update({ warehouse, warehouseRef: "" })}
        picked={Boolean(warehouseRef)}
        placeholder={
          cityRef || searchDown ? "Номер або вулиця" : "Спочатку виберіть місто"
        }
        search={cityRef ? (query) => searchWarehouses(cityRef, query) : null}
      />
      <p className="text-[color:var(--ab-muted)] text-xs">
        Доставка оплачується за тарифами Нової пошти.
      </p>
    </>
  );
}
