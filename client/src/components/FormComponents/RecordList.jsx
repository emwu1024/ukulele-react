import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const Song = (props) => (
 <tr>
   <td>{props.song.name}</td>
   <td>{props.song.position}</td>
   <td>{props.song.level}</td>
   <td>
     <Link className="btn btn-link" to={`/edit/${props.song._id}`}>Edit</Link> |
     <button className="btn btn-link"
       onClick={() => {
         props.deleteSong(props.song._id);
       }}
     >
       Delete
     </button>
   </td>
 </tr>
);
export default function SongList() {
 const [songs, setSongs] = useState([]);
  // This method fetches the songs from the database.
 useEffect(() => {
   async function getSongs() {
     const response = await fetch(`http://localhost:5000/song/`);
      if (!response.ok) {
       const message = `An error occurred: ${response.statusText}`;
       window.alert(message);
       return;
     }
      const songs = await response.json();
     setSongs(songs);
   }
    getSongs();
    return;
 }, [songs.length]);
  // This method will delete a song
 async function deleteSong(id) {
   await fetch(`http://localhost:5000/${id}`, {
     method: "DELETE"
   });
    const newSongs = songs.filter((el) => el._id !== id);
   setSongs(newSongs);
 }
  // This method will map out the songs on the table
 function songList() {
   return songs.map((song) => {
     return (
       <Song
         song={song}
         deleteSong={() => deleteSong(song._id)}
         key={song._id}
       />
     );
   });
 }
  // This following section will display the table with the songs of individuals.
 return (
   <div>
     <h3>Song List</h3>
     <table className="table table-striped" style={{ marginTop: 20 }}>
       <thead>
         <tr>
           <th>Name</th>
           <th>Position</th>
           <th>Level</th>
           <th>Action</th>
         </tr>
       </thead>
       <tbody>{songList()}</tbody>
     </table>
   </div>
 );
}