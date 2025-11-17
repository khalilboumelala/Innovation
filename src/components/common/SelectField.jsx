const SelectField = ({ label, name, value, onChange, options, required = false }) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="label-field">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="input-field"
        required={required}
      >
        <option value="">Sélectionner...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SelectField

