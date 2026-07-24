const SectionTitle = ({
  title,
  paragraph,
  center,
}: {
  title: string;
  paragraph: string;
  center?: boolean;
}) => {
  return (
    <>
      <div
        className={`wow fadeInUp w-full max-w-[665px] mb-[80px] ${center ? "mx-auto text-center" : ""}`}
        data-wow-delay=".1s"
      >
        <h2 className="mb-4 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">
          {title}
        </h2>
        <p className="text-base !leading-relaxed text-body-color md:text-lg">
          {paragraph}
        </p>
      </div>
    </>
  );
};

export default SectionTitle;
