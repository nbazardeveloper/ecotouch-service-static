const SectionTitle = ({
  title,
  paragraph,
  center,
  light,
}: {
  title: string;
  paragraph: string;
  center?: boolean;
  light?: boolean;
}) => {
  return (
    <>
      <div
        className={`wow fadeInUp w-full max-w-[665px] mb-[80px] ${center ? "mx-auto text-center" : ""}`}
        data-wow-delay=".1s"
      >
        <h2
          className={`mb-4 text-3xl font-bold !leading-tight sm:text-4xl md:text-[45px] ${
            light ? "text-white" : "text-black dark:text-white"
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-base !leading-relaxed md:text-lg ${
            light ? "text-white/70" : "text-body-color"
          }`}
        >
          {paragraph}
        </p>
      </div>
    </>
  );
};

export default SectionTitle;
