import ProyectosIntro from '../../components/Proyectos/Proyectos';
import ProyectosCards from '../../components/Proyectos/ProyectosCards';
import Contacto from '../Contacto/Contacto';

export default function ProyectosPage() {
  return (
    <>
      <ProyectosIntro />
      <ProyectosCards />
      <Contacto embedded />
    </>
  );
}
