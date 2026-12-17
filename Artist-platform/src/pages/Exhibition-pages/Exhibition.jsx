import { useAxiosFetch } from "../../../useAxiosFetch";
import TitleHeaders from "../utils-componant/TitleHeaders";
const exhibitionURL = `/api/artist-web/exhibition`;

const Exhibition = () => {
  const { data, isLoading, axiosError } = useAxiosFetch(exhibitionURL);

  const exhibitions = data?.exhibitions ?? [];
  console.log(data);

  if (isLoading) return <p>Loading...</p>;
  if (axiosError) return <p>{axiosError || "error form axios"}</p>;

  return (
    <>
      <TitleHeaders />

      {exhibitions.map((item) => {
        return (
          <p key={item._id}>
            {item.startDate} and {item.endDate} "exhibition"
          </p>
        );
      })}
    </>
  );
};
export default Exhibition;
