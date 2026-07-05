import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Must point to port 5000
  withCredentials: true 
});

export default API;