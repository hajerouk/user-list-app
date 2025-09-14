// Importation de React et des hooks useState, useEffect
import React, { useState, useEffect } from 'react';
// Importation d'axios pour les requêtes HTTP
import axios from 'axios';
// Importation du fichier CSS spécifique pour le style des cartes
import './UserList.css';

// Définition du composant UserList
export default function UserList() {
  // useState pour stocker la liste des utilisateurs, initialisée à un tableau vide
  const [listOfUser, setListOfUser] = useState([]);

  // useEffect pour exécuter la requête API une seule fois au montage du composant
  useEffect(() => {
    // Requête GET vers JSONPlaceholder pour récupérer les utilisateurs
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        // On stocke les données reçues dans l'état listOfUser
        setListOfUser(response.data);
      })
      .catch(error => {
        // En cas d'erreur, on l'affiche dans la console
        console.error('Erreur lors de la récupération des utilisateurs', error);
      });
  }, []); // Le tableau vide [] signifie que ce useEffect s'exécute une seule fois

  return (
    <div className="user-list-container">
      {/* Titre de la page */}
      <h1>Liste des utilisateurs</h1>

      {/* Conteneur des cartes utilisateurs */}
      <div className="user-cards">
        {listOfUser.map(user => (
          // Carte utilisateur
          <div key={user.id} className="user-card">
            {/* Avatar aléatoire basé sur l'id de l'utilisateur */}
            <img
              src={`https://i.pravatar.cc/150?img=${user.id}`}
              alt={user.name}
              className="user-avatar"
            />
            {/* Informations de l'utilisateur */}
            <div className="user-info">
              <h2>{user.name}</h2>
              <p>Email: {user.email}</p>
              <p>Téléphone: {user.phone}</p>
              <p>Site web: {user.website}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
