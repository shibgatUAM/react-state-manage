export default function List({ items }) {
  return (
    <table className="border-collapse border-spacing-y-4 table-auto">
      <tbody>
        {items.map((food) => (
          <tr key={food.id}>
            <td className="border border-gray-300 p-6">{food.name}</td>
            <td className="border border-gray-300 p-6">{food.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
