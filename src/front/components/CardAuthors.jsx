import useGlobalReducer from "../hooks/useGlobalReducer";
import { addAuthorFavs, deleteAuthorFav, getFavorites } from "../service/service.api";
import styles from "../styles/authors.module.css";

export const CardAuthors = ({ author }) => {

  const { store, dispatch } = useGlobalReducer()
  
  if (!store.favorites.authors) {
    return <p>Cargando.....</p>
  }

  const authorFav = store.favorites?.authors.some(a => a.id === author.id)

  const handleInFavorite = async () => {
    if (authorFav) {
      await deleteAuthorFav(author.id)
    } else {
      await addAuthorFavs(author.id)
    }

    const dataExtract = await getFavorites()
    dispatch({
      type: 'favorites',
      payload: dataExtract.favorites
    })

  }


  return (
    <>
      <div className={styles.card}>
        <h2 className={styles.authorName}>✍️ {author.name}</h2>

        <p className={styles.booksHeader}>
          📖 Libros ({author.books.length}):
        </p>

        <ul className={styles.bookList}>
          {author.books.map((book) => (
            <li key={book.id} className={styles.bookItem}>
              {book}
            </li>
          ))}
        </ul>
        
          <div className={`${styles.stats} mt-auto`}>
            {author.books.length === 1
              ? "1 libro publicado"
              : `${author.books.length} libros publicados`}
          </div>
          <button className={styles.btnFavorite} onClick={handleInFavorite}> {authorFav ? '❤️' : '🤍'} </button>
        </div>
      
    </>
  );
};
