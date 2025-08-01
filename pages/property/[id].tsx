import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property) return <p>Property not found</p>;

  return (
    <div className="container mx-auto p-6 md:flex md:space-x-8">
      <div className="md:flex-1">
        <PropertyDetail property={property} />
        <ReviewSection reviews={property.reviews} />
      </div>
      <div className="md:w-96 mt-8 md:mt-0">
        <BookingSection price={property.price} />
      </div>
    </div>
  );
}
