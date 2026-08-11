import { Testimonial } from "@/types/testimonial";

// Real reviews pulled from EcoTouch Service's Google Business listing
// (Google Maps). "designation" uses "Google Review" instead of a city,
// since Google doesn't expose a reviewer's hometown — inventing one would
// be dishonest given the site's "no surprises" positioning.
const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Kayla F.",
    designation: "Google Review · Local Guide",
    content: "They cleaned out our gutters & solar panels on our roof. The crew was professional, showed up on time, and left everything spotless when they were done. I would highly recommend them!!!",
    image: "",
    star: 5,
  },
  {
    id: 2,
    name: "Tatiana Penner",
    designation: "Google Review",
    content: "We had a great experience with EcoTouch! Mike and Ivan did an amazing job power washing our house and cleaning the windows. They were on time, professional, friendly, and paid attention to every detail. Our home looks so clean, and we're very happy with the results. Highly recommend the EcoTouch team!",
    image: "",
    star: 5,
  },
  {
    id: 3,
    name: "Nazgul Bazarbaeva",
    designation: "Google Review",
    content: "Needed my driveway done before a party and they squeezed me in. Showed up on time, did a great driveway cleaning, and the patio looks awesome too. Professional team, fair price, and zero issues. It's crazy how much a professional pressure washing makes a house pop. Highly recommend.",
    image: "",
    star: 5,
  },
  {
    id: 4,
    name: "Marcela Daniel",
    designation: "Google Review",
    content: "I had Eco Touch soft wash my house, and I couldn't be happier with the results! They removed all the dirt, algae, and stains without damaging the siding. The team was professional, punctual, and paid attention to every detail.",
    image: "",
    star: 5,
  },
];

export default testimonialsData;