import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Wedding from './Wedding'
import LoadTop from '../Components/LoadTop'


function RouterPages() {
  return (
    <div>
      <Router>
        <LoadTop />
        <Routes>
             <Route path="/wedding" element={<Wedding />}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default RouterPages