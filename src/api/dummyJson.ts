import axios from 'axios';

const dummyJsonApi = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default dummyJsonApi;
