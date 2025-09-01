import { useState, useEffect } from "react";
import googleReviewsService from "../../services/googleReviews";
import "./Reviews.css";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [totalRatings, setTotalRatings] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();

    const fetchReviews = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await googleReviewsService.getReviews(
          abortController.signal
        );
        setReviews(data.reviews);
        setRating(data.rating);
        setTotalRatings(data.totalRatings);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to fetch reviews:", err);
          setError("Unable to load reviews at this time.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();

    return () => {
      abortController.abort();
    };
  }, []);

  if (loading) {
    return (
      <section id="reviews" className="reviews">
        <div className="reviews-container">
          <h2 className="section-title">Client Reviews</h2>
          <div className="loading">Loading reviews...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="reviews" className="reviews">
        <div className="reviews-container">
          <h2 className="section-title">Client Reviews</h2>
          <div className="error-message">{error}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="reviews" className="reviews">
      <div className="reviews-container">
        <h2 className="section-title">Client Reviews</h2>

        {rating > 0 && (
          <div className="overall-rating">
            <div className="rating-stars">
              {googleReviewsService.getStarRating(rating)}
            </div>
            <div className="rating-text">
              <span className="rating-number">{rating.toFixed(1)}</span>
              <span className="rating-total">/ 5</span>
              <span className="rating-count">({totalRatings} reviews)</span>
            </div>
          </div>
        )}

        <div className="reviews-grid">
          {reviews.slice(0, 6).map((review, index) => (
            <div key={index} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-name">{review.author_name}</div>
                  <div className="review-date">
                    {googleReviewsService.formatReviewDate(
                      review.relative_time_description
                    )}
                  </div>
                </div>
                <div className="review-rating">
                  {googleReviewsService.getStarRating(review.rating)}
                </div>
              </div>
              <div className="review-text">{review.text}</div>
            </div>
          ))}
        </div>

        {reviews.length === 0 && (
          <div className="no-reviews">
            <p>No reviews available yet. Be the first to leave a review!</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Reviews;
