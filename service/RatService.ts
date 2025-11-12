//Number 2

import axios from "axios";
const endpoint = "http://localhost:5145/rat";

const getAllRats = async () => {
  const response = await axios.get(endpoint);
  return response.data;
};

export default { getAllRats };
