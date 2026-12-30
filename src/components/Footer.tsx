import { SHOP } from "@/lib/shop";

export function Footer() {
  return (
    <div className="ab-footer" id="footer-wrapper">
      <div className="ab-section">
        <div className="ab-block-content">
          <p>
            <strong>Academicbook © 2008-2025</strong>
          </p>
          <p>
            <strong>
              Книжковий магазин «Академкнига № 7» на Львівській площі, Київ,{" "}
              {SHOP.street}.
            </strong>
          </p>
          <p>
            <strong>
              У нашому магазині можна купити книги з математики, фізики,
              економіки, природничих наук.
            </strong>
          </p>
          <p>
            <strong>
              Магазин пропонує великий вибір книг з філософії, історії,
              психології, підручники для ВНЗ, словники, найбільший в місті
              асортимент фізико-математичної літератури.
            </strong>
          </p>
          <p>
            <strong>
              Великий букіністичний відділ: точні науки, математика, фізика
            </strong>
          </p>
        </div>
      </div>
    </div>
  );
}
