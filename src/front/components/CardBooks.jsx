import styles from "../styles/books.module.css";
import { addBooksFavs, deleteBookFav, getFavorites } from "../service/service.api";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const CardBooks = ({ book }) => {
  
  const { store, dispatch } = useGlobalReducer()
  
  if (!store.favorites.books) {
    return <p>Loading....</p>
  }
   
  const inFavorite = store.favorites?.books.some(b => b.id === book.id)

   const handleInFavorite = async () => {
    if (inFavorite) {
      await deleteBookFav(book.id)
      
    } else {
      await addBooksFavs(book.id)
    }

    const dataExtract = await getFavorites()
        dispatch({
          type: 'favorites',
          payload: dataExtract.favorites
        })
  }
  

  return (
    <>
      <div className="col-md-4 my-4 mx-2">
        <div className={styles.bookCard}>
          <div className={styles.bookCoverContainer}>
            {book.cover ? (
              <img
                src={book.cover}
                alt={book.title}
                className={styles.bookCover}
              />
            ) : null}
          </div>
          <div className={styles.bookBody}>
            <h5 className={styles.bookTitle}>{book.title}</h5>

            <div className={styles.bookAuthor}>
              <i className="fas fa-user-edit" style={{ fontSize: "12px" }}></i>
              {book.author}
            </div>

            <p className={styles.bookDescription}>{book.description}</p>

            <div className={styles.bookActions}>
              <div className="d-flex gap-2 align-items-center">
                <button className={styles.btnPrimaryCustom}>
                  <i className="fas fa-eye me-1"></i>
                  Ver más
                </button>
                <button className={styles.btnFavorite} onClick={handleInFavorite}> {inFavorite ? '❤️' : '🤍'} </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
