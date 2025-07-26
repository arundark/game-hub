import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "2feff7c2b8014a1f86bcea3d2e2b3ea8",
  },
});
