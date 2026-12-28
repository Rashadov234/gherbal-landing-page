import './CollectionCard.css';

/**
 * Text card without a picture.
 *
 * @param {string} name
 * @param {string} description
 * @param {string} url
 * @param {string} linkText  Teal text at the bottom, such as "Open the list"
 * @param {string} color     Colour of the line along the top edge
 */
export default function CollectionCard({ name, description, url, linkText, color }) {
  return (
    <a className="collection-card" href={url} style={{ '--card-color': color }}>
      <b className="collection-card__title">{name}</b>
      <span className="collection-card__description">{description}</span>
      <span className="collection-card__link-text">{linkText}</span>
    </a>
  );
}
