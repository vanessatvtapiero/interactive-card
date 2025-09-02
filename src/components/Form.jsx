
const Form = ({ handleChange, addTask, tarea, descripcion }) => {
  return (
    <div>
      <form onSubmit={addTask}>
        <input
          type="text"
          value={tarea}
          placeholder="Ingresa el título..."
          onChange={(e) => handleChange(e, 'titulo')}
        />
        <input
          type="text"
          value={descripcion}
          placeholder="Ingresa la descripción..."
          onChange={(e) => handleChange(e, 'descripcion')}
        />
        <button type="submit">Publicar</button>
      </form>
    </div>
  );
};

export { Form };
