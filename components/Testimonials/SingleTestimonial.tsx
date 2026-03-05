import { Testimonial } from "@/types/testimonial";

const starIcon = (
  <svg width="18" height="16" viewBox="0 0 18 16" className="fill-current">
    <path d="M9.09815 0.361679L11.1054 6.06601H17.601L12.3459 9.59149L14.3532 15.2958L9.09815 11.7703L3.84309 15.2958L5.85035 9.59149L0.595291 6.06601H7.0909L9.09815 0.361679Z" />
  </svg>
);

const SingleTestimonial = ({ testimonial }: { testimonial: Testimonial }) => {
  const { star, name, content, designation } = testimonial;

  let ratingIcons = [];
  for (let index = 0; index < star; index++) {
    ratingIcons.push(
      <span key={index} className="text-yellow">
        {starIcon}
      </span>,
    );
  }

  return (
    <div className="w-full h-full">
      <div className="flex flex-col h-full rounded-xl bg-white p-8 shadow-two dark:bg-dark border border-stroke/50">
        <div className="mb-5 flex items-center space-x-1">{ratingIcons}</div>
        
        <p className="flex-grow mb-8 text-base italic leading-relaxed text-body-color dark:text-white">
          “{content}”
        </p>
        
        <div className="border-t border-stroke pt-6 dark:border-white/10 mt-auto">
          <h3 className="text-lg font-semibold text-black dark:text-white">
            {name}
          </h3>
          <p className="text-sm text-body-color">
            {designation}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SingleTestimonial;