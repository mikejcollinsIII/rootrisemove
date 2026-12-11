import headerImage from '../../assets/rs=w_1023,m.webp';
import { useContent } from '../../content/ContentProvider.jsx';
import { imageUrl } from '../../content/sanity.js';

export default function HeaderMedia()  {
  const { settings } = useContent();
  return (
    <div className="header-media">
      <img src={imageUrl(settings.headerImageUrl, 2000) || headerImage} alt={settings.headerImageAlt || settings.businessName} />
    </div>
  );
};
