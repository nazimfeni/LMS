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
        <div>
            <h1>{id ? 'Edit Course' : 'Create Course'}</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div>
                    <label>Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <button type="submit">{id ? 'Update' : 'Create'}</button>
            </form>
        </div>
    );
};

export default CreateEditCoursePage;
