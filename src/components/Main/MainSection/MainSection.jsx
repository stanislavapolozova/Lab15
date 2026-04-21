import './MainSection.css'
import twilightImage from '../../../assets/twilight.jpg';

const MainSection = () => {
    return (
         <section className="main__section">
            <div>
                <img 
                    src={twilightImage} 
                    alt='Белла и Эдвард на лугу'
                    style={{ width: '100%', height: 'auto' }}
                />
            </div>
        </section>
    );
};

export default MainSection;