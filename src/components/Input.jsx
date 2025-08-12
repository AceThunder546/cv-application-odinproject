export default function Input({label, value, onChange}) {
    return (
        <div className="flex flex-col">
            <label htmlFor={label}>{label}</label>
            <input type="text" value={value} onChange={onChange} className="border-2 border-black rounded-lg px-2"/>
        </div>
    )
}