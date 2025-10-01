import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Experiencia.css';

const Experiencia: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Mi Experiencia</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="experiencia-inner">
          <div className="video-box">
            <iframe
              className="video-iframe"
              src="https://www.youtube.com/embed/x0I3frQNjl4"  
              title="Video de experiencia"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Experiencia;
