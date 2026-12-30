import { string } from "yup";

export interface NovaPoshtaValues {
  city: string;
  // Nova Poshta's IDs; empty until an option is picked from the list.
  cityRef: string;
  // The last search failed, so typed text is accepted without picking.
  searchDown: boolean;
  warehouse: string;
  warehouseRef: string;
}

export const novaPoshtaInitial: NovaPoshtaValues = {
  city: "",
  cityRef: "",
  warehouse: "",
  warehouseRef: "",
  searchDown: false,
};

const pickedFromList = (refName: "cityRef" | "warehouseRef") =>
  string().when("deliveryType", ([deliveryType], s) =>
    deliveryType === "novaposhta"
      ? s
          .trim()
          .required("Обов'язково")
          .test("picked", "Виберіть зі списку", (_text, { parent }) =>
            Boolean(parent.searchDown || parent[refName])
          )
      : s
  );

export const novaPoshtaSchema = {
  city: pickedFromList("cityRef"),
  warehouse: pickedFromList("warehouseRef"),
};
