import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const getUsers = (token) => {
  return axios.get(`${API_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getTeachers = (token) => {
  return axios.get(`${API_URL}/users?role=teacher`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export default {
  getUsers,
  getTeachers,
};
