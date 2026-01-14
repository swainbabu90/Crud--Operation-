import React from 'react';
import StudentTable from './StudentTable.jsx';
import CreateStudent from './CreateStudent.jsx';
import EditStudent from './EditStudent.jsx';
import ViewDetails from './ViewDetails.jsx';
import {Route,Routes } from 'react-router';

function App(){
  return(
    <div>
   
      <Routes>
        <Route path='/' element={<StudentTable/>}/>
        <Route path='student/create' element={<CreateStudent/>}/>
          <Route path='student/edit/:studentid' element={<EditStudent/>}/>
          <Route>
            <Route path='student/view/:studentid' element={<ViewDetails/>}/>
          </Route>
        
      </Routes>
     
    </div>
  );
}
export default App;



