import axios from "axios";

const API_URL = "https://simple-hotel-app.onrender.com/api/hotels/";

export const getHotels = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};
