
import useGlobalReducer from "../../hooks/useGlobalReducer"


export const Profile = () => {

  const { store, dispatch} = useGlobalReducer()
  console.log(store.user);
  if (!store.user) {
    return <p>Cargando...</p>
  }

  const username = store.user.email.split('@')[0]
  
  
  

  return (
    <>
      <h1 className='text-white text-center mt-5'>Bienvenido, {username}</h1>

      <div className="container text-white">
        <p>{store.user.email}</p>

      </div>

    </>
  )
}

