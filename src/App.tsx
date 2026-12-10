import { useState } from 'react';
import { type Lang } from './data/portfolio';
import { PlayfulGameDeck } from './themes/PlayfulGameDeck';

export default function App() {
  const [lang, setLang] = useState<Lang>('pt');

  const toggleLang = () => setLang((prev) => (prev === 'pt' ? 'en' : 'pt'));

  return <PlayfulGameDeck lang={lang} onToggleLang={toggleLang} />;
}
