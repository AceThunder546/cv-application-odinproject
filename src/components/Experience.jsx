import Input from "./Input"
import { useState } from "react";

export default function Experience({updateData, data}) {
    const [currentIndex, setCurrentIndex] = useState(0);

    function addExperience() {
        updateData(prevData => ({
            ...prevData,
            experience: [
                ...prevData.experience,
                {
                    companyName: "",
                    position: "",
                    responsibility: "",
                    dateStart: "",
                    dateEnd: ""
                }
            ]
        }));
    }

    function deleteExperience() {
        updateData(prevData => ({
            ...prevData,
            experience: prevData.experience.filter((_, i) => i !== currentIndex)
        }));
        if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    }

    function nextExperience() {
        if (currentIndex < data.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    }

    function prevExperience() {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    }

    function updateExperience(index, field, value) {
        updateData(prevData => ({
            ...prevData,
            experience: prevData.experience.map((exp, i) => 
                i === index ? { ...exp, [field]: value } : exp
            )
        }));
    }

    return (
        <div className="flex flex-col gap-3">
            <h1 className="font-bold text-center">Experience {currentIndex + 1} of {data.length}</h1>
            {data.length > 0 && (
                <div className="flex flex-col gap-3">
                    <Input 
                        label='Company' 
                        value={data[currentIndex].companyName} 
                        onChange={e => updateExperience('companyName', e.target.value)}
                    />
                    <Input 
                        label='Position' 
                        value={data[currentIndex].position} 
                        onChange={e => updateExperience('position', e.target.value)}
                    />
                    <Input 
                        label='Responsibility' 
                        value={data[currentIndex].responsibility} 
                        onChange={e => updateExperience('responsibility', e.target.value)}
                    />
                    <Input 
                        label='Start Date' 
                        value={data[currentIndex].dateStart} 
                        onChange={e => updateExperience('dateStart', e.target.value)}
                    />
                    <Input 
                        label='End Date' 
                        value={data[currentIndex].dateEnd} 
                        onChange={e => updateExperience('dateEnd', e.target.value)}
                    />
                </div>
            )}
            <div className="flex justify-between gap-2">
                <button 
                    onClick={prevExperience}
                    disabled={currentIndex === 0}
                    className="bg-neutral-700 text-white font-semibold py-2 px-4 rounded-full disabled:opacity-50"
                >
                    Previous
                </button>
                <button 
                    onClick={addExperience}
                    className="bg-green-700 text-white font-semibold py-2 px-4 rounded-full"
                >
                    Add
                </button>
                <button 
                    onClick={deleteExperience}
                    disabled={data.length <= 1}
                    className="bg-red-700 text-white font-semibold py-2 px-4 rounded-full disabled:opacity-50"
                >
                    Delete
                </button>
                <button 
                    onClick={nextExperience}
                    disabled={currentIndex === data.length - 1}
                    className="bg-neutral-700 text-white font-semibold py-2 px-4 rounded-full disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    )
}