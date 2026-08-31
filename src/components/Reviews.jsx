import React from "react";
import { Star, UserRound, Quote } from "lucide-react";
import "./Reviews.css";

const reviews = [
  {
    id: 1,
    name: "Darwin M.",
    rating: 5,
    text: "The Spanish latte was amazing!",
  },
  {
    id: 2,
    name: "Zell S.",
    rating: 5,
    text: "Really cozy place and the drinks are great!",
  },
  {
    id: 3,
    name: "Bibi B.",
    rating: 5,
    text: "Loved the strawberry frappe!",
  },
];

function Reviews() {
  return (
    <section className="reviews" id="reviews">

      {/* =========================
          DECORATIVE COFFEE BEANS
      ========================= */}
      <img
        src="/images/coffee-bean1.png"
        alt=""
        className="reviews-beans reviews-beans-left"
      />
      <img 
        src="/images/coffee-bean2.png"
        alt=""
        className="reviews-beans reviews-beans-right"
      />

      {/* =========================
          CONTENT
      ========================= */}
      <div className="reviews-content">
        {/* =========================
            HEADING
        ========================= */}
        <div className="reviews-heading">
          <span className="reviews-eyebrow">CAFÉTCHA COMMUNITY</span>

          <div className="reviews-title-row">
            <span className="heading-line"></span>

            <h2>What Our Customers Say</h2>

            <span className="heading-line"></span>
          </div>

          <p>Your experience matters to us.</p>
        </div>

        {/* =========================
            REVIEW CARDS
        ========================= */}
        <div className="reviews-list">
          {reviews.map((review) => (
            <article className="review-card" key={review.id}>
              {/* TOP ACCENT */}
              <div className="review-card-accent"></div>

              {/* QUOTE */}
              <Quote className="review-quote" size={25} strokeWidth={1.5} />

              {/* USER */}
              <div className="review-user">
                <div className="review-avatar">
                  <UserRound size={25} strokeWidth={1.8} />
                </div>

                <div className="review-user-info">
                  <span className="review-name">{review.name}</span>

                  <span className="review-label">Verified Customer</span>
                </div>
              </div>

              {/* STARS */}
              <div className="review-stars">
                {Array.from({
                  length: review.rating,
                }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                ))}
              </div>

              {/* REVIEW */}
              <p className="review-text">“{review.text}”</p>
            </article>
          ))}
        </div>

        {/* =========================
            BUTTONS
        ========================= */}
        <div className="review-buttons">
          <button className="review-button review-button-primary">
            See All Reviews
            <span>→</span>
          </button>

          <button className="review-button review-button-secondary">
            Write a Review
          </button>
        </div>
      </div>
    </section>
  );
}

export default Reviews;
