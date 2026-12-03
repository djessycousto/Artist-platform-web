import { useAxiosFetch } from "../../../useAxiosFetch";
import TitleHeaders from "../utils-componant/TitleHeaders";
const artworkURL = `/api/artist-web/artwork`;

const Exhibition = () => {
  const { data, isLoading, axiosError } = useAxiosFetch(artworkURL);

  const exhibitions = data?.artworks ?? [];

  console.log(exhibitions);

  if (isLoading) return <p>Loading...</p>;
  if (axiosError) return <p>{axiosError || "error form axios"}</p>;

  return (
    <>
      <TitleHeaders />

      {exhibitions.map((item) => {
        return <p key={item._id}>{item.artist} "exhibition"</p>;
      })}
    </>
  );
};
export default Exhibition;
