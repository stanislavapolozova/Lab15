import './Footer.css';

const Footer = () => {
    const currentDate = new Date();
    const formattedDate = currentDate.toLocaleDateString('ru-Ru', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <footer>
            <p>
                Дата создания: {formattedDate}
            </p>
            <p>
                Автор: Полозова Станислава Андреевна
            </p>
        </footer>
    );
};

export default Footer;