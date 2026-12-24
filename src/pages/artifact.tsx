import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { entireCollection } from './item-card';
import Footer from '../nav-bar/footer';

function Artifact() {
  const { name } = useParams();
  const { t } = useTranslation();
  const item = entireCollection.find(i => String(i.name) === name);

  if (!item) return <p>Artifact not found.</p>;
  const key = item.name.toLowerCase().split(' ').join('_');
  const origin = item.origin === 'Egypt/Syria' ? 'egypt_syria' : item.origin.toLowerCase();

  return (
    <>
      <main style={{ maxWidth: 700, margin: '32px auto', padding: 16 }}>
        <Link to="/mia-egypt/collections">← Collections</Link>
        <h1>{t(key)}</h1>
        <img src={item.img} alt={t(key)} style={{ maxWidth: '100%' }} />
        <p>{t(origin)}</p>
        <p>{t('century')}{item.centuryAD}{t('ad')} / {item.centuryAH}{t('ah')}</p>
        <p>{t('Hall')} {item.hall}</p>
        <p>{t(`${key}_desc`)}</p>
      </main>
      <Footer />
    </>
  );
}

export default Artifact;