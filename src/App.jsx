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
    <div className="min-h-screen flex justify-around items-center">
      <div className="flex flex-col gap-4 justify-center w-1/3">
        {components[index]}
        <div className="flex justify-around">
          <button type="button" onClick={prevIndex} className="py-2 px-10 bg-neutral-700 text-white font-semibold rounded-full cursor-pointer">Previous</button>
          <button type="button" onClick={nextIndex} className="py-2 px-10 bg-neutral-700 text-white font-semibold rounded-full cursor-pointer">Next</button>
        </div>
      </div>
      <Resume data={data}/>
    </div>
  )
}

export default App
