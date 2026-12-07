import { useState } from 'react';

function urlVideo(url) {
  return `${import.meta.env.BASE_URL}videos/${encodeURI(url)}`;
}

function LecteurInterne({ url, titre, lectureAuto = false, onEnded, onErreur }) {
  const [erreur, setErreur] = useState(!url);

  function signalerErreur() {
    setErreur(true);
    if (onErreur) onErreur();
  }

  if (erreur) {
    return (
      <div className="lecteur lecteur--erreur" role="alert">
        <p>Vidéo indisponible pour le moment.</p>
        <p className="lecteur__aide">La fiche reste consultable : réessayez plus tard.</p>
      </div>
    );
  }

  return (
    <div className="lecteur">
      <video
        className="lecteur__video"
        src={urlVideo(url)}
        controls
        playsInline
        preload="metadata"
        autoPlay={lectureAuto}
        aria-label={`Vidéo du signe « ${titre} »`}
        onError={signalerErreur}
        onEnded={onEnded}
      />
    </div>
  );
}

/** Lecteur vidéo : affiche « Vidéo indisponible » si le fichier est absent ou illisible (F-04). */
export default function LecteurVideo(props) {
  // La clé remet l'état d'erreur à zéro quand la vidéo change.
  return <LecteurInterne key={props.url} {...props} />;
}
