import { useEffect, useState } from "react";
import { Star, Quote, Send, Loader2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface Review {
  id: string;
  name: string;
  company: string | null;
  message: string;
  rating: number;
  created_at: string;
  location?: string;
  productName?: string;
}

const SAMPLE_REVIEWS: Review[] = [];

const reviewSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Tell us a little more").max(1000),
  rating: z.number().int().min(1, "Pick a rating").max(5),
});

function StarRow({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating
              ? "fill-accent text-accent"
              : "text-muted-foreground/40"
          }
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const initial = review.name.charAt(0).toUpperCase();
  return (
    <article
      className="group relative rounded-2xl bg-gradient-card border border-border p-6 hover:border-accent/50 hover:-translate-y-1 hover:shadow-elevated transition-all duration-300 flex flex-col h-full"
      style={{ transitionDelay: `${index * 30}ms` }}
    >
      <div
        aria-hidden
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background:
            "radial-gradient(600px circle at 0% 0%, oklch(0.55 0.18 245 / 0.08), transparent 40%)",
        }}
      />
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-11 h-11 rounded-full bg-surface border border-border flex items-center justify-center font-semibold text-foreground/80">
          {initial}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-tight truncate">{review.name}</p>
          {review.location && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {review.location}
            </p>
          )}
          <div className="flex items-center gap-1.5 mt-1.5">
            <StarRow rating={review.rating} size={14} />
            <span className="text-xs text-muted-foreground">({review.rating})</span>
          </div>
        </div>
      </div>

      {review.productName && (
        <div className="mt-4 pt-4 border-t border-border/60 text-sm">
          <span className="font-semibold text-foreground">Product Name : </span>
          <span className="text-foreground/80">{review.productName}</span>
        </div>
      )}

      <div className="mt-3 flex-1">
        <Quote className="w-5 h-5 text-accent/60 mb-2" strokeWidth={1.5} />
        <p className="text-foreground/85 leading-relaxed text-[14.5px]">
          {review.message}
        </p>
      </div>

      {review.company && (
        <p className="mt-4 text-xs text-muted-foreground truncate">
          {review.company}
        </p>
      )}
    </article>
  );
}

function ReviewForm({ onSubmitted }: { onSubmitted: (r: Review) => void }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const parsed = reviewSchema.safeParse({
      name: String(fd.get("name") || ""),
      company: String(fd.get("company") || ""),
      message: String(fd.get("message") || ""),
      rating,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase
      .from("reviews")
      .insert({
        name: parsed.data.name,
        company: parsed.data.company || null,
        message: parsed.data.message,
        rating: parsed.data.rating,
        approved: true,
      })
      .select()
      .single();
    setSubmitting(false);
    if (error || !data) {
      toast.error("Could not submit review. Please try again.");
      return;
    }
    toast.success("Thank you for your review!");
    onSubmitted(data as Review);
    formEl.reset();
    setRating(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-gradient-card border border-border p-7 md:p-9 shadow-card"
    >
      <h3 className="text-2xl font-bold mb-1">Share your experience</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Help other engineers learn from your project with us.
      </p>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="review-name" className="text-sm font-medium block mb-1.5">
            Full Name *
          </label>
          <input
            id="review-name"
            name="name"
            required
            maxLength={100}
            className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
          />
        </div>
        <div>
          <label htmlFor="review-company" className="text-sm font-medium block mb-1.5">
            Company
          </label>
          <input
            id="review-company"
            name="company"
            maxLength={120}
            className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="text-sm font-medium block mb-1.5">Your Rating *</label>
        <div className="flex gap-1.5" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((i) => {
            const active = (hover || rating) >= i;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={rating === i}
                aria-label={`${i} star${i > 1 ? "s" : ""}`}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(i)}
                className="p-1 rounded-md hover:scale-110 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Star
                  size={28}
                  className={
                    active ? "fill-accent text-accent" : "text-muted-foreground/40"
                  }
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-5">
        <label htmlFor="review-message" className="text-sm font-medium block mb-1.5">
          Review *
        </label>
        <textarea
          id="review-message"
          name="message"
          required
          rows={4}
          maxLength={1000}
          placeholder="What did you think of our products and service?"
          className="w-full px-4 py-3 rounded-lg bg-surface border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-none transition"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-accent text-accent-foreground font-semibold hover:shadow-glow transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Submit Review
          </>
        )}
      </button>
    </form>
  );
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    supabase
      .from("reviews")
      .select("id,name,company,message,rating,created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(9)
      .then(({ data }) => {
        if (!active) return;
        const fetched = (data ?? []) as Review[];
        setReviews(fetched);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const display = reviews;
  const avg =
    display.length > 0
      ? display.reduce((s, r) => s + r.rating, 0) / display.length
      : 5;

  return (
    <section className="py-24 bg-surface relative overflow-hidden" aria-labelledby="reviews-heading">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-accent text-sm uppercase tracking-widest mb-3">
            Client Testimonials
          </p>
          <h2 id="reviews-heading" className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by our customers
          </h2>
          <div className="inline-flex items-center gap-3 mt-2">
            <StarRow rating={Math.round(avg)} size={18} />
            <span className="text-sm text-muted-foreground">
              {display.length > 0
                ? `${avg.toFixed(1)} / 5 from ${display.length} review${display.length === 1 ? "" : "s"}`
                : "Be the first to share your experience"}
            </span>
          </div>
        </div>

        {display.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {display.map((r, i) => (
              <ReviewCard key={r.id} review={r} index={i} />
            ))}
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          <ReviewForm
            onSubmitted={(r) => setReviews((prev) => [r, ...prev].slice(0, 9))}
          />
        </div>
      </div>
    </section>
  );
}
