import { useState, useEffect } from 'react';
import Card from './components/Card';
import axios from 'axios';
import { Form } from './components/Form';

export default function App() {
  const [tarjetas, setTarjetas] = useState([]);
  const [popupData, setPopupData] = useState(null);
  const [tarea, setTarea] = useState('');
  const [descripcion, setDescripcion] = useState(''); 
  const [editando, setEditando] = useState(null);

  const handleChange = (e, tipo) => {
    if (tipo === 'titulo') {
      setTarea(e.target.value);
    } else if (tipo === 'descripcion') {
      setDescripcion(e.target.value);
    }
  };

  const addTask = (e) => {
    e.preventDefault();
    if (tarea.trim() === '' || descripcion.trim() === '') {
      alert('Debes agregar tanto el título como la descripción');
      return;
    }

    const nuevaTarjeta = {
      id: Date.now(),
      titulo: tarea,
      descripcion: descripcion,
      imagen: 'url_de_imagen', 
    };

    setTarjetas([nuevaTarjeta, ...tarjetas]);
    setTarea('');
    setDescripcion(''); 
  };

  const borrarTarjeta = (id) => {
    const tarjetasActualizadas = tarjetas.filter(t => t.id !== id);
    setTarjetas(tarjetasActualizadas);
  };

  useEffect(() => {
    axios
      .get('http://localhost:3001/tarjetas')
      .then((response) => setTarjetas(response.data))
      .catch((error) => console.error('Error al obtener las tarjetas:', error));
  }, []);

  return (
    <>
      <div className="relative">
        <h1 className="text-2xl font-bold mb-6 max-w-4xl mx-auto py-10">Insertar Galería</h1>
        <Form
          handleChange={handleChange}
          addTask={addTask}
          tarea={tarea}
          descripcion={descripcion}
        />
        <div className="max-w-4xl mx-auto py-10">
          <h1 className="text-2xl font-bold mb-6">Galería de Imágenes</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {tarjetas.map((tarjeta) => (
              <Card
                key={tarjeta.id}
                {...tarjeta}
                onClick={() => setPopupData(tarjeta)}
                onDelete={() => borrarTarjeta(tarjeta.id)} 
              />
            ))}
          </div>
        </div>

        {popupData && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md relative mx-auto transition-all duration-300 transform scale-100 opacity-100 animate-fade-in">
              <h2 className="text-xl font-bold mb-4">{popupData.titulo}</h2>
              <img
                src={popupData.imagen}
                alt={popupData.titulo}
                className="w-full h-48 object-cover mb-4"
              />
              <p className="text-gray-600">{popupData.descripcion}</p>
              <button
                className="absolute top-2 right-3 text-gray-500 font-bold hover:text-black"
                onClick={() => setPopupData(null)}
              >
                &times;
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
