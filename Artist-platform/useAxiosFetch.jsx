import { useEffect, useState } from "react";
import axios from "axios";

// const artworkURL = `/api/artist-web/artwork`;

const useAxiosFetch = (url) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [axiosError, setAxiosError] = useState(null);

  //   axios fetch
  const axiosFetchData = async () => {
    try {
      setIsLoading(true);
      setAxiosError(null);

      const response = await axios.get(url);

      console.log(response, "fromAxios");
      const data = response.data;

      setData(data);
    } catch (error) {
      console.log(error);

      setIsLoading(false);
      setAxiosError(error.message);
      //   console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    axiosFetchData();
  }, [url]);

  return { data, isLoading, axiosError };
};
//   return { data, fetchError };

export { useAxiosFetch };

// import { useEffect, useState } from "react";
// import axios from "axios";

// const useAxiosFetch = (url) => {
//   const [data, setData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [fetchError, setFetchError] = useState(null);

//   useEffect(() => {
//     const axiosFetchData = async () => {
//       try {
//         setIsLoading(true);
//         setFetchError(null);

//         const response = await axios.get(url);

//         console.log(response.data, "API RESPONSE");

//         setData(response.data);
//       } catch (error) {
//         console.error(error);
//         setFetchError(error.message);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     axiosFetchData();
//   }, [url]);

//   return { data, isLoading, fetchError };
// };

// export { useAxiosFetch };
