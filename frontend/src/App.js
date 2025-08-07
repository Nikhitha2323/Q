import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import AddStudent from './components/AddStudent';
import StudentTable from './components/StudentTable';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
   const [selectedStudent, setSelectedStudent] = useState(null);
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Student Record Management </h2>
      <AddStudent
      selectedStudent={selectedStudent}
      setSelectedStudent={setSelectedStudent}
     />


      <StudentTable setSelectedStudent={setSelectedStudent}/>
       
     
    </div>
  );
}

export default App;
