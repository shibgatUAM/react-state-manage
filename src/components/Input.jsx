export default function Input({ label, value, onChange }) {
  return (
    <>
      <label className="mb-4 block">
        {label}
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="border border-solid border-gray-700/80 ml-8 px-2 py-1"
        />
      </label>
    </>
  );
}
