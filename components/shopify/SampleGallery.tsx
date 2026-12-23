import Image from "next/image";
import { SAMPLE_SCREENSHOTS } from "@/lib/shopify-data";

export interface SampleGalleryProps {
  heading?: string;
  subheading?: string;
}

export function SampleGallery({
  heading = "Real PDF output — zero mockups",
  subheading = "Every sample below is rendered directly by the FlatRate VAT Invoices engine using bundled Noto Sans Unicode fonts.",
}: SampleGalleryProps) {
  return (
    <section className="hm-section hm-section-alt" id="samples">
      <div className="hm-container">
        <div className="hm-section-head">
          <h2 className="hm-h2">{heading}</h2>
          <p className="hm-body">{subheading}</p>
        </div>

        <div className="hm-grid-3">
          {SAMPLE_SCREENSHOTS.map((shot) => (
            <figure key={shot.src} className="hm-gallery-card" style={{ margin: 0 }}>
              <div className="hm-gallery-img-wrap">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(max-width: 679px) 100vw, (max-width: 979px) 50vw, 33vw"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <figcaption className="hm-gallery-body">
                <h3 className="hm-h3" style={{ margin: 0 }}>
                  {shot.caption}
                </h3>
                <p className="hm-small" style={{ margin: 0 }}>
                  {shot.detail}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
