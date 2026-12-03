import { useAxiosFetch } from "../../../useAxiosFetch";
import TitleHeaders from "../utils-componant/TitleHeaders";

const artworkURL = `/api/artist-web/artwork`;

const ArtistsUser = () => {
  const { data, isLoading, axiosError } = useAxiosFetch(artworkURL);

  const artists = data?.artworks ?? [];

  if (isLoading) return <p>rolling</p>;
  if (axiosError) return <p>{{ axiosError }}</p>;

  return (
    <>
      <TitleHeaders />
      {artists.map((item) => {
        return <p key={item._id}>{item.artist} </p>;
      })}
    </>
  );
};

export default ArtistsUser;

// import { useAxiosFetch } from "../../../useAxiosFetch";
// const artworkURL = `/api/artist-web/artwork`;

// const ArtistsUser = () => {
//   const { data, isLoading, fetchError } = useAxiosFetch(artworkURL);

//   // if (isLoading) return <p>Loading...</p>;
//   // if (fetchError) return <p>{fetchError}</p>;

//   console.log(data);

//   return <div>Artists User</div>;
// };

// export default ArtistsUser;
