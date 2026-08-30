/**
 * Gota & Gulal design reminder: this keepsake card uses ivory paper, raksha-red
 * sentiment, and crafted Indian ornament. It should feel like a gift, not a UI panel.
 */
import { forwardRef } from "react";
import { HeartHandshake, Sparkles } from "lucide-react";
import {
  getRelationshipAddress,
  getWishMessage,
  type WishCustomization,
} from "@/lib/themes";

type GreetingCardProps = {
  creator: string;
  recipient: string;
  customization: WishCustomization;
};

const GreetingCard = forwardRef<HTMLDivElement, GreetingCardProps>(
  ({ creator, recipient, customization }, ref) => {
    const name = recipient || "मेरे प्यारे भाई / बहन";
    const isLongName = name.length > 28;

    return (
      <article
        ref={ref}
        className={`greeting-card greeting-card--${customization.theme}${isLongName ? " is-long-name" : ""}`}
        aria-label={`${creator || "आपके अपने"} की ओर से ${name} के लिए रक्षा बंधन की शुभकामना`}
      >
        <img
          className="greeting-card__art"
          src="/manus-storage/raksha-card-web_999ddaa3.webp"
          alt=""
          aria-hidden="true"
          data-export-exclude="true"
        />
        <div className="greeting-card__wash" />
        <div className="greeting-card__frame" />
        <div className="greeting-card__ribbon" aria-hidden="true">
          <span />
          <HeartHandshake size={18} strokeWidth={1.8} />
          <span />
        </div>
        <div className="greeting-card__content">
          <p className="greeting-card__kicker">
            <Sparkles size={13} aria-hidden="true" /> रक्षा बंधन 2026
          </p>
          <p className="greeting-card__dear">
            {recipient
              ? getRelationshipAddress(
                  customization.pack,
                  customization.relationship
                )
              : "प्यार भरी शुभकामना"}
          </p>
          <h2>{name}</h2>
          <p className="greeting-card__wish">
            {getWishMessage(
              customization.pack,
              customization.tone,
              customization.relationship
            )}
          </p>
          {customization.note ? (
            <p className="greeting-card__note">“{customization.note}”</p>
          ) : null}
          <div className="greeting-card__seal" aria-hidden="true">
            <img
              src="/manus-storage/rakhi-mark-web_ea9b9557.webp"
              alt=""
              data-export-exclude="true"
            />
            <span>
              स्नेह की
              <br />
              डोर
            </span>
          </div>
          <p className="greeting-card__signoff">
            रक्षा बंधन की हार्दिक शुभकामनाएँ
          </p>
          <p className="greeting-card__from">
            — {creator || "दिल से, आपके अपने"}
          </p>
        </div>
      </article>
    );
  }
);

GreetingCard.displayName = "GreetingCard";

export default GreetingCard;
