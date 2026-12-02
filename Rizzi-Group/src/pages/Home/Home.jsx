import Hero from '../../components/Hero/Hero';
import Intro from '../../components/Intro/Intro';
import Servicios from '../../components/Servicios/Servicios';
import Inversiones from '../../components/Inversiones/Inversiones';
import PorqueElegirnos from '../../components/Equipo/PorqueElegirnos';
import SobreAngela from '../../components/Equipo/SobreAngela';
import Contacto from '../Contacto/Contacto';

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Servicios />
      <Inversiones />
      <PorqueElegirnos />
      <SobreAngela />
      <Contacto embedded />
    </>
  );
}
