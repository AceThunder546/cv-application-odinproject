import Input from "./Input"

export default function GenInfo({updateData, data}) {
    function updateInfo(field, value) {
        updateData(prevData => ({
            ...prevData,
            genInfo: {
                ...prevData.genInfo,
                [field]: value
            }
        }));
    }
    return (
        <div className="flex flex-col gap-3">
            <h1 className="font-bold text-center">General Information</h1>
            <Input label='Name' value={data.name} onChange={e => updateInfo('name', e.target.value)}/>
            <Input label='Email' value={data.email} onChange={e => updateInfo('email', e.target.value)}/>
            <Input label='Number' value={data.number} onChange={e => updateInfo('number', e.target.value)}/>
        </div>
    )
}