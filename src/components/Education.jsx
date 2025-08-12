import Input from "./Input"

export default function Education({updateData, data}) {
    function updateInfo(field, value) {
        updateData(prevData => ({
            ...prevData,
            education: {
                ...prevData.education,
                [field]: value
            }
        }));
    }

    return (
        <div className="flex flex-col gap-3">
            <h1 className="font-bold text-center">Education</h1>
            <Input label='School' value={data.schoolName} onChange={e => updateInfo('schoolName', e.target.value)}/>
            <Input label='Degree' value={data.degree} onChange={e => updateInfo('degree', e.target.value)}/>
            <Input label='Date Start' value={data.dateStart} onChange={e => updateInfo('dateStart', e.target.value)}/>
            <Input label='Date End' value={data.dateEnd} onChange={e => updateInfo('dateEnd', e.target.value)}/>
        </div>
    )
}