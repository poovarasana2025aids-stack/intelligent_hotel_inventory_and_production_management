
function Input({ label, type = "text", placeholder, value, onChange, name }) {
  return (
    <div className="mb-4">
      <label className="block mb-2 text-sm font-medium">
        {label}
      </label>
      <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} required className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"/>
    </div>
  )
}

export default Input
