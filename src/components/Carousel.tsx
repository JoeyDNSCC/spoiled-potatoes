import { useState } from "react";

interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  title: string;
}

export default function Carousel<T>({
  items,
  renderItem,
  title,
}: CarouselProps<T>) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!items || items.length === 0) {
    return null;
  }

  const next = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };
  const previous = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 mb-12">
      <h2 className="text-3xl font-bold mb-6">{title}</h2>

      <div className="relative flex items-center gap-4">
        {/* Previous button */}
        <button
          onClick={previous}
          className="bg-yellow-400 hover:bg-yellow-500 rounded-full
          p-3 shadow-md transition"
          aria-label="Previous slide"
        >
          &#10094;
        </button>

        {/* Carousel item */}
        <div className="flex-1 overflow-hidden">
          <div className="w-full">{renderItem(items[currentIndex])}</div>
        </div>

        {/* Next button */}
        <button
          onClick={next}
          className="bg-yellow-400 hover:bg-yellow-500 rounded-full
          p-3 shadow-md transition"
          aria-label="Next slide"
        >
          &#10095;
        </button>
      </div>

      {/* Slide indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition ${
              currentIndex === index ? "bg-yellow-600" : "bg-yellow-300"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
