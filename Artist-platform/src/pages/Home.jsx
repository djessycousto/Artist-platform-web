import { useAxiosFetch } from "../../useAxiosFetch";

const artworkURL = `/api/artist-web/artwork`;

const Home = () => {
  const fetchData = async () => {
    // const response = await axios.get(
    //   "http://localhost:5173/api/artist-web/artwork",
    // );

    const { data, isLoading, axiosError } = useAxiosFetch(artworkURL);
    console.log(axiosError);

    const x = data?.artworks ?? []; // what is the alternative

    console.log(x, "from home ");
  };

  fetchData();

  return (
    <div>
      <h1>Welcome to HOME</h1>
    </div>
  );
};

export default Home;
//  i will pass artist , art , and exhibition
