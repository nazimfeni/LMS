import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import courseService from '../services/courseService';
import AssignTeacher from '../components/AssignTeacher';

const CourseListPage = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('token');
        courseService.getCourses(token).then(response => {
            setCourses(response.data);
        });
    }, []);

    const handleDelete = (id) => {
        const token = localStorage.getItem('token');
        courseService.deleteCourse(id, token).then(() => {
            setCourses(courses.filter(course => course.id !== id));
        });
    };

    return (
        <div>
            <h1>Courses</h1>
            <button onClick={() => navigate('/courses/create')}>Create Course</button>
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map(course => (
                        <tr key={course.id}>
                            <td>{course.title}</td>
                            <td>{course.description}</td>
                            <td>
                                <button>Edit</button>
                                <button onClick={() => handleDelete(course.id)}>Delete</button>
                                <button onClick={() => setSelectedCourse(course)}>Assign Teacher</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {selectedCourse && <AssignTeacher course={selectedCourse} />}
        </div>
    );
};

export default CourseListPage;
