import React, { useState } from 'react'
//*ex démonstratif 
 // function Client() {
   // const [nom, setNom] = useState('yasmina');
   // const [prenom, setPrenom] = useState('');
   // const [flag, setFlag] = useState(false)
   // const inputChange = (e) => {
     //   const tar = e.target;  
     //   if (tar.name === 'nom') {
       //     setNom(tar.value);
     //   } else if (tar.name === 'prenom') {
       //     setPrenom(tar.value);
       //   }
       // }    
     // const handleClack = () => {
       //   setFlag(true);
       // 
           // //? JSX    
           // return (
           //   <div>
             {/* nom : <input type='text' name='nom' onChange={inputChange} />
             prenom : <input type='text' name='prenom' onChange={inputChange} /> */}    
             {/* <input
               type='button'
               value='register'
               onClick={handleClack}
               />
             {flag && <h3>HELLO {nom} {prenom}</h3>} */}
 {/* 
           </div>
         );
       } */}    
// export default Client;

//* EX FILM


function Film() {
  const [film, setFilm] = useState({
    idfilm: 1,
    titre: '',
    duree: 0,
    genre: '',
    type : ''
  });
  const [listeFilms, setListeFilms] = useState([]);
  const [bouttonModi, setBouttonModi] = useState(false);
  
  //? Methods 
  
  const getFilm = (event) => {
    const { name, value } = event.target;
  
    setFilm (
      prevFilm => ({
      ...prevFilm,
      [name]: value,
    }));
  }
  
  const initialFilm = () => {
    setFilm({
      idfilm: film.idfilm + 1,
      titre: '',
      duree: 0,
      genre: '',
      type:''
    });
  }
  
  const ajouterFilm = () => {
    if (film.titre !== '' && film.genre !== '' && film.duree > 0 && film.type != '') {
      setListeFilms(
        prevListeFilms => [...prevListeFilms, film]
      );
      // Reset the film state
      initialFilm();
    }
  }
    
  const modifier = (f) =>{
    setFilm (f)
    setBouttonModi (true)

  }

  const validerModifier = () =>{
    setListeFilms(
      listeFilms.map((f) => {
        // if there's a match , we change it with the current film in hold
        if (f.idfilm == film.idfilm){
          return film ;
          
        }else{
          //else we return the borrowings
          return f ;
        }
      })
    )
    setBouttonModi(false)
    initialFilm() ;

  }

  const supprimer = (id) =>{
    // removes the film 
    setListeFilms(  listeFilms.filter((p) => (p.idfilm !== id))  )
  }
      
  //? JSX  
  return (
    <div>
    <table>
      <tbody>
        <tr>
          <td>Titre</td>
          <td><input type="text" name="titre" onChange={getFilm} value={film.titre} /></td>
        </tr>
        <tr>
          <td>Duree</td>
          <td><input type="number" name="duree" onChange={getFilm} value={film.duree} /></td>
        </tr>
        <tr>
          <td>genre</td>
          <td><input type="text" name="genre" onChange={getFilm} value={film.genre} /></td>
        </tr>
        <tr>
          <td>type</td>
          <td>film<input type="radio" name="type" onChange={getFilm} value='film' /></td>
          <td>série<input type="radio" name="type" onChange={getFilm} value='serie' /></td>
        </tr>
        <tr>
          <td></td>
          <td>{bouttonModi ? <input type="button" value="Modifier" onClick={validerModifier} /> : 
            <input type="button" value="Ajouter" onClick={ajouterFilm} />}
          </td>
        </tr>
      </tbody>
    </table>
    <table>
      <thead>
        <tr>
          <th>title</th>
          <th>duree</th>
          <th>genre</th>
          <th>type</th>
        </tr>
      </thead>
      <tbody>
        {listeFilms.slice(startIndex,startIndex+3).map((f, index) => {
          if(index<3)
          {
          <tr key={index}>
            <td>{f.titre}</td>
            <td>{f.duree}</td>
            <td>{f.genre}</td>
            <td>{f.type}</td>
            <td>
              <input type='button' value='modifier' style={{width : '33'}} onClick={() => modifier(f) }/>
              <input type='button' value='supprimer' style={{width : '33'}} onClick={() => {supprimer(f.idfilm)}}/>
            </td>
          </tr>
        }})}
      </tbody>
    </table>
  </div>
  )
}

export default Film;
