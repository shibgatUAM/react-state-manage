export default function Panel({ title, children, isActive, onClick }) {
  return (
    <section className="border-2 border-solid border-slate-700 p-8 mb-4">
      <h3 className="text-xl font-bold text-green-500 mb-6">{title}</h3>
      {isActive ? (
        <p className="text-lg font-normal text-gray-600 mb-6">{children}</p>
      ) : (
        <button
          onClick={onClick}
          className="border-2 border-solid border-rose-600 px-2 py-1.5 cursor-pointer bg-rose-100 text-orange-800 font-bold"
        >
          Show More...
        </button>
      )}
    </section>
  );
}
