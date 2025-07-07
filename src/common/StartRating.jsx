import { HalfStar, Star, StarEmpty } from "@/assets/icon";

const StarRating = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} />
      ))}
      {hasHalfStar && <HalfStar />}
      {[...Array(emptyStars)].map((_, i) => (
        <StarEmpty key={`empty-${i}`} />
      ))}
    </div>
  );
};

export default StarRating;
