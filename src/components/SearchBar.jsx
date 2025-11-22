export default function Searchbar({ query, onChange }) {
  return (
    <div className="mb-6">
      <label className="flex gap-4 items-center">
        <h3 className="text-2xl text-teal-600 font-bold">Search</h3>
        <input
          className="border-2 border-teal-800/50 px-2 py-1"
          type="text"
          value={query}
          onChange={onChange}
        />
      </label>
    </div>
  );
}
