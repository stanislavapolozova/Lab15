import { Route, Routes } from 'react-router-dom';
import { CONTENT_TYPE} from '../../constants'
import MainSection from './MainSection/MainSection';
import MainAside from './MainAside/MainAside';
import MainArticle from './MainArticle/MainArticle';
import NotFound from '../NotFound/NotFound';

import './Main.css'

const Main = () => {
    return (
        <main className='main'>
            <MainSection />
            <Routes>
                <Route path="/" element={<MainArticle type={CONTENT_TYPE.NEWS} />} />
                <Route path="/about" element={<MainArticle type={CONTENT_TYPE.ABOUT} />} />
                <Route path="/contacts" element={<MainArticle type={CONTENT_TYPE.CONTACTS} />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <MainAside />
        </main>
    );
};

export default Main;