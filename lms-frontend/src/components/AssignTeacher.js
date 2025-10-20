import React, { useState, useEffect } from 'react';
import userService from '../services/userService';
import courseService from '../services/courseService';

const AssignTeacher = ({ course }) => {
    const [teachers, setTeachers] = useState([]);
    const [selectedTeacher, setSelectedTeacher] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('token');
        userService.getTeachers(token).then(response => {
            setTeachers(response.data.users.data);
        });
    }, []);

    const handleAssign = () => {
        const token = localStorage.getItem('token');
        courseService.assignTeacher(course.id, selectedTeacher, token).then(() => {
            alert('Teacher assigned successfully');
        });
    };

    return (
        <div>
            <h3>Assign Teacher to {course.title}</h3>
            <select onChange={(e) => setSelectedTeacher(e.target.value)} value={selectedTeacher}>
                <option value="">Select a teacher</option>
                {teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
                ))}
            </select>
            <button onClick={handleAssign}>Assign</button>
        </div>
    );
};

export default AssignTeacher;
