// Importation de React et des fichiers nécessaires
import React from 'react';
import './App.css'; // Importation du fichier CSS
import UserList from './UserList'; // Importation du composant UserList

// Composant principal App
function App() {
  return (
    <div className="App">
      {/* Affichage du composant UserList */}
      <UserList />
    </div>
  );
}

export default App;
