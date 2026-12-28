import './PictureCard.css';

/**
 * Card with a picture on top, then a title and a short text.
 *
 * @param {string}  name         Card title
 * @param {string}  description  Text under the title
 * @param {string}  image        File path inside the public folder
 * @param {string}  color        Colour of the line along the top edge
 * @param {string}  [url]        Page to open. Without it, the card is not clickable
 * @param {string}  [badge]      Small label beside the title, such as "Soon"
 * @param {boolean} [loadFirst]  Set on cards near the top, so pictures load right away
 */
export default function PictureCard({
  name,
  description,
  image,
  color,
  url,
  badge,
  loadFirst = false,
}) {
  const content = (
    <>
      <span className="picture-card__picture">
        <img src={image} alt="" loading={loadFirst ? 'eager' : 'lazy'} />
      </span>
      <span className="picture-card__text">
        <b className="picture-card__title">
          {name} {badge && <span className="picture-card__badge">{badge}</span>}
        </b>
        <span className="picture-card__description">{description}</span>
      </span>
    </>
  );

  const style = { '--card-color': color };

  if (!url) {
    return (
      <div className="picture-card" style={style}>
        {content}
      </div>
    );
  }

  return (
    <a className="picture-card picture-card--link" href={url} style={style}>
      {content}
    </a>
  );
}
