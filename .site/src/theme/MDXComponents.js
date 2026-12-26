import MDXComponents from '@theme-original/MDXComponents';
import Kalender from '../components/Kalender';
import Karte from '../components/Karte';
import Predigten from '../components/Predigten';

// Lower-case names, because Markdown turns HTML tags into lower case.
export default { ...MDXComponents, kalender: Kalender, karte: Karte, predigten: Predigten };
