const TitleHeaders = ({ title, subtitle }) => {
  return (
    <>
      {title || <h1>{title || "This has no title"}</h1>}
      {subtitle || <h1>{subtitle || "This has no subtitle"}</h1>}
    </>
  );
};
export default TitleHeaders;
