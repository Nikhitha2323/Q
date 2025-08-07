import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AddStudent({ selectedStudent, setSelectedStudent }) {
  const [student, setStudent] = useState({
    name: '', email: '', course: '', address: '', mobile: '', dob: ''
  });

  // Pre-fill form in edit mode
  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedStudent) {
        // ✅ Update student
        await axios.put(`http://localhost:5000/api/students/${selectedStudent.id}`, student);
        alert('Student updated');
      } else {
        // ✅ Add new student
        await axios.post('http://localhost:5000/api/students', student);
        alert('Student added');
      }

      setStudent({ name: '', email: '', course: '', address: '', mobile: '', dob: '' });
      setSelectedStudent(null);
      window.location.reload();
    } catch (err) {
      alert('Error saving student');
    }
  };

  return (
    <div className="card p-4 mb-4">
      <h4>{selectedStudent ? 'Edit Student' : 'Add Student'}</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="form-control mb-2"
          value={student.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-2"
          value={student.email}
          onChange={handleChange}
          required
        />
        <select
          name="course"
          className="form-select mb-2"
          value={student.course}
          onChange={handleChange}
          required
        >
          <option value="">Select course</option>
          <option value="DAC">DAC</option>
          <option value="DBDA">DBDA</option>
          <option value="DITISS">DITISS</option>
        </select>
        <input
          type="text"
          name="address"
          placeholder="Address"
          className="form-control mb-2"
          value={student.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="mobile"
          placeholder="Mobile"
          className="form-control mb-2"
          value={student.mobile}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="dob"
          className="form-control mb-2"
          value={student.dob}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn btn-success w-100">
          {selectedStudent ? 'Update' : 'Add'}
        </button>
      </form>
    </div>
  );
}

export default AddStudent;
