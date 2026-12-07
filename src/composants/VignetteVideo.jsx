import { useState } from 'react';
import { Icone } from './Illustrations.jsx';

/** Aperçu décoratif (première image de la vidéo) ; le lecteur reste sur la fiche. */
export default function VignetteVideo({ url }) {
  const [erreur, setErreur] = useState(!url);
  return (
    <span className="vignette" aria-hidden="true">
      {!erreur && (
        <video
          src={`${import.meta.env.BASE_URL}videos/${encodeURI(url)}#t=0.1`}
          muted
          playsInline
          preload="metadata"
          tabIndex={-1}
          onError={() => setErreur(true)}
        />
      )}
      <span className="vignette__lecture">
        <Icone nom="lecture" />
      </span>
    </span>
  );
}
