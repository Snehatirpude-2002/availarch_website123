import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import ReviewsHero from "@/components/reviews/ReviewsHero";
import FeaturedReview from "@/components/reviews/FeaturedReview";
import RatingSummary from "@/components/reviews/RatingSummary";
import Testimonials from "@/components/reviews/Testimonials";
import ReviewForm from "@/components/reviews/ReviewForm";

export default function ReviewsPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F5F0E8]">
        <ReviewsHero />

        <FeaturedReview />

        <RatingSummary />

        <Testimonials />

        <ReviewForm />
      </main>

      <Footer />
    </>
  );
}