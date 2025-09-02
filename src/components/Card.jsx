
export default function Card({ imagen, titulo, descripcion, onClick, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-transform transform duration-300 ease-in-out hover:scale-105 hover:shadow-lg">
      <img src={imagen} alt={titulo} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold">{titulo}</h3>
        <p className="text-gray-600">{descripcion}</p>
        <button
          className="mt-2 bg-red-500 text-white py-1 px-3 rounded"
          onClick={onDelete} 
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
