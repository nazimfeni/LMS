import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const getCourses = (token) => {
  return axios.get(`${API_URL}/courses`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const createCourse = (course, token) => {
  return axios.post(`${API_URL}/courses`, course, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const updateCourse = (id, course, token) => {
  return axios.put(`${API_URL}/courses/${id}`, course, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const deleteCourse = (id, token) => {
  return axios.delete(`${API_URL}/courses/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const assignTeacher = (courseId, userId, token) => {
  return axios.post(`${API_URL}/courses/${courseId}/assign-teacher`, { user_id: userId }, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export default {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  assignTeacher,
};
