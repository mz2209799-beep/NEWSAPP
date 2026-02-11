import './App.css'
import React from 'react'
import Navbar from './Components/Navbar'
import News from './Components/News'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import LoadingBar from "react-top-loading-bar";

const App = () => {
  const [progress, setProgress] = React.useState(0);
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;

  return (
    <div>
        <LoadingBar
          height={2}
          color='#f11946'
          progress={progress}
        />
        <Router>
        <Navbar/>
        <Routes>
                <Route exact path="/" element={<News apiKey={apiKey} key="general" pagesize={10} country="us" category="general" setProgress={setProgress}/>}/>
                <Route exact path="/business" element={<News apiKey={apiKey} key="business" pagesize={10} country="us" category="business" setProgress={setProgress}/>}/>
                <Route exact path="/entertainment" element={<News apiKey={apiKey} key="entertainment" pagesize={10} country="us" category="entertainment" setProgress={setProgress}/>}/>
                <Route exact path="/general" element={<News apiKey={apiKey} key="general" pagesize={10} country="us" category="general" setProgress={setProgress}/>}/>
                <Route exact path="/health" element={<News apiKey={apiKey} key="health" pagesize={10} country="us" category="health" setProgress={setProgress}/>}/>
                <Route exact path="/science" element={<News apiKey={apiKey} key="science" pagesize={10} country="us" category="science" setProgress={setProgress}/>}/>
                <Route exact path="/sports" element={<News apiKey={apiKey} key="sports" pagesize={10} country="us" category="sports" setProgress={setProgress}/>}/>
                <Route exact path="/technology" element={<News apiKey={apiKey} key="technology" pagesize={10} country="us" category="technology" setProgress={setProgress}/>}/>
        </Routes>
        </Router>
      </div>
    )
  }
  export default App