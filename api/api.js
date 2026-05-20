import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

export default api;

// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://10.1.13.14:8080/api",
// });

// export default api;
