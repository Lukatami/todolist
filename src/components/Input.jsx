function Input({ value, onChange }) {
  return (
    <input 
        type="text" 
        value={value} 
        onChange={onChange} 
        required={true} />
  );
}

export default Input;
