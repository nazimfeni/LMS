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
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">Courses</h1>
            <button 
                onClick={() => navigate('/courses/create')} 
                className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-200"
            >
                Create Course
            </button>
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Title
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Description
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(course => (
                            <tr key={course.id} className="hover:bg-gray-50">
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <p className="text-gray-900 whitespace-no-wrap">{course.title}</p>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <p className="text-gray-900 whitespace-no-wrap">{course.description}</p>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm flex space-x-3">
                                    <button 
                                        onClick={() => navigate(`/courses/edit/${course.id}`)}
                                        className="text-blue-600 hover:text-blue-900 focus:outline-none focus:underline"
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(course.id)}
                                        className="text-red-600 hover:text-red-900 focus:outline-none focus:underline"
                                    >
                                        Delete
                                    </button>
                                    <button 
                                        onClick={() => setSelectedCourse(course)}
                                        className="text-green-600 hover:text-green-900 focus:outline-none focus:underline"
                                    >
                                        Assign Teacher
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {selectedCourse && <AssignTeacher course={selectedCourse} />}
        </div>
    );
};

export default CourseListPage;
