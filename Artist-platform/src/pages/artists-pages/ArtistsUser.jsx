import { useAxiosFetch } from "../../../useAxiosFetch";
import TitleHeaders from "../utils-componant/TitleHeaders";

// const artworkURL = `/api/artist-web/artwork`;
const UserURL = `/api/artist-web/user`;

const ArtistsUser = () => {
  const { data, isLoading, axiosError } = useAxiosFetch(UserURL);
  //  try use fetch!!!!

  const artists = data?.users ?? [];
  if (isLoading) return <p>rolling...</p>;
  if (axiosError) return <p>{{ axiosError }}</p>;

  return (
    <>
      <TitleHeaders />
      {artists.map((item) => {
        return (
          <p key={item._id}>
            {item.name} and users {item._id}, {" this user uses Axios "}
          </p>
        );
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
