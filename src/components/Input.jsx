export default function Input({label, value, onChange}) {
    return (
        <div className="mb-4">
            <label 
                htmlFor={label} 
                className="block text-sm font-medium text-gray-700 mb-1"
            >
                {label}
            </label>
            <input 
                type="text" 
                value={value} 
                onChange={onChange} 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm 
                         focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent
                         transition-all"
            />
        </div>
    )
}