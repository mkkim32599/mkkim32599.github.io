import { useState } from "react";
import measured from "../assets/measured.png";
import predicted from "../assets/predicted.png";
import { figure } from "../content.js";

export default function Compare() {
  const [cut, setCut] = useState(50);

  return (
    <section className="section section--dark">
      <div className="shell compare">
        <div>
          <p className="kicker">{figure.kicker}</p>
          <h2>{figure.heading}</h2>
          <p>{figure.caption}</p>
        </div>

        <figure className="compare__figure">
          <div className="compare__labels">
            <span>{figure.leftLabel}</span>
            <span>{figure.rightLabel}</span>
          </div>

          <div className="stage" style={{ "--cut": `${cut}%` }}>
            <img src={predicted} alt="Malignant cell density predicted by HNE2Space from the H&E image" />
            <img
              className="stage__overlay"
              src={measured}
              alt="Malignant cell density measured by Xenium in the same tissue region"
            />
            <span className="stage__line" aria-hidden="true" />
            <span className="stage__grip" aria-hidden="true">
              &#8596;
            </span>
            <input
              type="range"
              min="0"
              max="100"
              value={cut}
              onChange={(event) => setCut(Number(event.target.value))}
              aria-label="Percentage of the Xenium measurement shown"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
