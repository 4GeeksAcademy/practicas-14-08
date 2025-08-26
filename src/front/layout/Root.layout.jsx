import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { useEffect } from "react";
import { getFavorites, getUser } from "../service/service.api";
import useGlobalReducer from "../hooks/useGlobalReducer";

export default function RootLayout() {

  const { store, dispatch } = useGlobalReducer() 

  const favExtract = async () => {
    const dataExtract = await getFavorites()
    dispatch({
      type: 'favorites',
      payload: dataExtract.favorites
    })
  }

  const dataUser = async () => {
    const data = await getUser()
    dispatch({
      type: 'user',
      payload: data
    })

  }

  useEffect(()=>{
    favExtract()
    dataUser()
  },[])

    return (
        <>
            <Navbar/>
            <Outlet/>
        </>
    )
}