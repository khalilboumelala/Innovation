const InputField = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  required = false,
  min,
  max,
  step
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="label-field">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="input-field"
        required={required}
        min={min}
        max={max}
        step={step}
      />
    </div>
  )
}

export default InputField

