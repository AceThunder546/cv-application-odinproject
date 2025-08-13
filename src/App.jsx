import { useState } from "react"
import GenInfo from "./components/GenInfo"
import Education from "./components/Education"
import Experience from "./components/Experience"
import info from "./components/InitialInfo"
import Resume from "./components/Resume"

function App() {
  const [index, setIndex] = useState(0);
  const [data, setData] = useState(info);

  function updateData(newData) {
    setData(newData);
  }

  function prevIndex() {
    if (components[index-1]) {
      setIndex(index - 1)
      console.log('hi')
    }
  }
  function nextIndex() {
    if (components[index+1]) {
      setIndex(index + 1)
      console.log('hi')
    }
  }


  const components = [
    <GenInfo data={data.genInfo} updateData={updateData}/>,
    <Education data={data.education} updateData={updateData}/>,
    <Experience data={data.experience} updateData={updateData}/>
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">CV Builder</h1>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        <div className="flex-1 bg-white rounded-xl shadow-lg p-6">
          {components[index]}
          <div className="flex justify-center gap-4 mt-6">
            <button 
              type="button" 
              onClick={prevIndex} 
              className="px-6 py-2.5 bg-gray-700 text-white font-medium rounded-full 
                        hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              Previous
            </button>
            <button 
              type="button" 
              onClick={nextIndex} 
              className="px-6 py-2.5 bg-gray-700 text-white font-medium rounded-full 
                        hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
        <div className="flex-1">
          <Resume data={data}/>
        </div>
      </div>
    </div>
  )
}

export default App
