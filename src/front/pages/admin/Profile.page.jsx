import { useState } from "react";
import useGlobalReducer from "../../hooks/useGlobalReducer";
import { Form } from "react-router-dom";
import { uploadImage } from "../../service/service.api";

export const Profile = () => {
  const { store, dispatch } = useGlobalReducer();
  const [file, setFile] = useState(null);

  if (!store.user) {
    return <p>Cargando...</p>;
  }

  const username = store.user?.email.split("@")[0] 

  const handleOnclick = async () => {
   await uploadImage(file)

   const result = await uploadImage(file);
      
      if (result.success) {
        // Actualizar el store global con la nueva imagen
        dispatch({
          type: 'userImage', // Necesitarás crear esta acción
          payload: result.imageUrl
        });
      }
        // Limpiar el input
        setFile(null);

  }

  return (
    <>
      <h1 className="text-white text-center mt-5">Bienvenido, {username}</h1>

      <div className="container text-white">
        <p>{store.user.email}</p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            setFile(e.target.files[0]);
          }}
        />
        <button onClick={handleOnclick}>Cargar imagen</button>
        <img style={{width:'200px', height:'200px' }} src={store.user.image ? store.user.image : 'https://imgs.search.brave.com/ar6sDvqr2uMUYr0N9sEDbWvcLLVc75EsYx1kn1eG4UY/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9jZG4t/aWNvbnMtcG5nLmZs/YXRpY29uLmNvbS8x/MjgvMTE2OTYvMTE2/OTY2MjQucG5n'}/>
      </div>
    </>
  );
};
