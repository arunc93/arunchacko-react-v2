import React from "react";
import { brands } from "../content/profile.js";

export default function Brands() {
  return (
    <section className="brands" aria-labelledby="brands-title">
      <div className="container brands__inner">
        <h2 className="brands__title" id="brands-title">Brands I've worked with</h2>
        <ul className="brands__list">
          {brands.map((b) => (
            <li className="brands__item" key={b.name}>
              <img src={b.logo} alt={b.name} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
