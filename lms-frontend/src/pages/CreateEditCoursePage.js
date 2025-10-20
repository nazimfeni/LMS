import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import courseService from '../services/courseService';

const CreateEditCoursePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (id) {
            const token = localStorage.getItem('token');
            courseService.getCourses(token).then(response => {
                const course = response.data.find(c => c.id === parseInt(id));
                setTitle(course.title);
                setDescription(course.description);
            });
        }
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const course = { title, description };
        if (id) {
            courseService.updateCourse(id, course, token).then(() => {
                navigate('/courses');
            });
        } else {
            courseService.createCourse(course, token).then(() => {
                navigate('/courses');
            });
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">{id ? 'Edit Course' : 'Create Course'}</h1>
            <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg p-6 space-y-6">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input 
                        type="text" 
                        id="title"
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea 
                        id="description"
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        rows="5"
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                </div>
                <button 
                    type="submit" 
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-200"
                >
                    {id ? 'Update' : 'Create'}
                </button>
            </form>
        </div>
    );};

export default CreateEditCoursePage;
