export const initialStore=()=>{
  return{
    favorites: [],
    user: null
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'favorites':
      return {
        ...store,
        favorites: action.payload
      };
      case 'user':
        return{
          ...store,
          user: action.payload
        }
      
    
    default:
      throw Error('Unknown action.');
  }    
}
