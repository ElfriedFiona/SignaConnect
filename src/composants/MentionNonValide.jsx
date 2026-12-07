// RG06 : mention visible sur tout signe dont le contenu n'a pas été vérifié.
export default function MentionNonValide() {
  return (
    <span
      className="mention-non-valide"
      title="Ce signe n'a pas encore été vérifié par une personne compétente."
    >
      Non validé
    </span>
  );
}
