import { CONTENT_TYPE } from '../../../constants';
import './MainArticle.css'

const MainArticle = ({ type }) => {
    return (
        <article className="main__article">
           {type === CONTENT_TYPE.NEWS &&(
                <div>
                    <h1>Сумерки</h1>
                    <p>Белла и Эдвард на цветочной поляне (смотрите на картинку!)</p>
                </div>
            )}
           {type === CONTENT_TYPE.ABOUT &&(
                <div>
                    <h1>Южный федеральный университет</h1>
                    <p>Лучший университет!</p>
                </div>
           )}
           {type === CONTENT_TYPE.CONTACTS &&(
                <div>
                    <h1>Контакты</h1>
                    <p>
                        Номер телефона: +7(988)589-61-13
                    </p>
                </div>
           )}
        </article>
    );
};

export default MainArticle;