import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, Send } from "lucide-react";
import { toast } from "sonner";

interface Review {
  id: string;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

interface ReviewsSectionProps {
  productId: string;
  reviews: Review[];
  onReviewAdded: (review: Review) => void;
}

const ReviewsSection = ({ productId, reviews, onReviewAdded }: ReviewsSectionProps) => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !comment.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setSubmitting(true);

    const { data, error } = await supabase
      .from("reviews")
      .insert({
        product_id: productId,
        author_name: name.trim(),
        rating,
        comment: comment.trim(),
      })
      .select()
      .single();

    if (error) {
      toast.error("Failed to submit review");
      console.error("Error submitting review:", error);
    } else {
      toast.success("Review submitted successfully!");
      onReviewAdded(data);
      setName("");
      setRating(5);
      setComment("");
      setShowForm(false);
    }

    setSubmitting(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="mt-20 pt-12 border-t border-border">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-serif font-medium">
            Customer Reviews
          </h2>
          <p className="text-muted-foreground mt-1">
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
          </p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="btn-outline-luxury"
        >
          Write a Review
        </Button>
      </div>

      {/* Review Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-card border border-border p-6 rounded-sm mb-12 animate-scale-in"
        >
          <h3 className="font-serif text-xl mb-6">Share Your Experience</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="bg-background"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHoverRating(value)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-6 w-6 transition-colors ${
                        value <= (hoverRating || rating)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Your Review</label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us about your experience with this fragrance..."
              rows={4}
              className="bg-background resize-none"
            />
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              disabled={submitting}
              className="btn-luxury flex items-center gap-2"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Submitting..." : "Submit Review"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-sm border border-border">
          <p className="text-muted-foreground mb-4">No reviews yet. Be the first to share your experience!</p>
          {!showForm && (
            <Button onClick={() => setShowForm(true)} className="btn-outline-luxury">
              Write a Review
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="pb-8 border-b border-border last:border-0"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium">{review.author_name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "fill-primary text-primary"
                              : "text-muted-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatDate(review.created_at)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {review.comment}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default ReviewsSection;
