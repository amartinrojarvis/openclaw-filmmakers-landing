import type { Metadata } from 'next';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageLayout } from '@/components/PageLayout';

const title = 'Cómo crear y vender miniseries con IA para marcas';
const description = 'Aprende con Alberto Martín a convertir una idea de cliente en una miniserie, mantener la continuidad de los personajes y presupuestar una temporada para redes.';
const images = ['/miniseries/serie.webp'];
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/miniseries' },
  keywords: ['formación IA para filmmakers', 'animación con IA', 'miniseries para marcas', 'producción audiovisual'],
  openGraph: { title, description, url: '/miniseries', images, locale: 'es_ES', type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images },
};

const chapters = [
  ['Gasolina y baterías', 'Abre una pregunta', 'Alberto y Bossito están solos en el desierto. Si Alberto tiene la cámara en las manos, ¿quién les ha hecho la foto?'],
  ['Al otro lado', 'Cambia el punto de vista', 'Alberto apunta al cielo. Al otro lado de la cámara alguien lo está grabando a él.'],
  ['A fondo', 'Cambia el ritmo', 'El Mustang entra en un túnel. Pasamos del misterio a la persecución sin perder de vista las dos franjas doradas del coche.'],
  ['Solo un cambio', 'Trae al cliente a escena', 'En plena huida, el cliente llama para pedir un retoque en el vídeo. La situación resulta familiar para cualquier filmmaker.'],
  ['El regalo', 'Cierra el círculo', 'Volvemos a la foto del primer capítulo. Ahora el espectador tiene las piezas para entender qué pasó.'],
];

const steps = [
  ['Una idea que dé para varios capítulos', 'Partimos de una pregunta habitual de los clientes de la marca. Buscamos un personaje, un conflicto y una razón para volver mañana.'],
  ['Continuidad entre planos', 'Definimos referencias de personaje, vestuario y escenario. Si usamos la imagen o la voz de una persona real, acordamos antes qué autoriza y para qué piezas.'],
  ['Un piloto que puedas presupuestar', 'Separamos el trabajo inicial de diseño del coste de cada episodio. Contamos las pruebas, la animación, el sonido, el montaje y las revisiones antes de poner precio a la temporada.'],
];

export default function MiniseriesPage() {
  return (
    <PageLayout fullHeight={false} showBackButton={false} secondaryHref="#asesoria" secondaryLabel="Asesoría 1:1">
      <section className="border-b border-[#f2eee5]/15 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[90rem] items-center gap-12 lg:grid-cols-[1.25fr_.55fr] lg:gap-20">
          <div>
            <p className="inline-flex items-center gap-3 rounded-full border border-[#ff5a2a]/40 bg-[#ff5a2a]/10 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff5a2a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a2a]" />Miniseries con IA · IAF
            </p>
            <h1 className="mt-7 text-balance text-[clamp(2.7rem,7.1vw,7.7rem)] font-black leading-[0.92] tracking-[-0.07em]">
              Crea miniseries.<em className="font-editorial mt-3 block font-normal tracking-[-0.04em] text-[#ff5a2a]">Vende temporadas.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-[#f2eee5]/75 sm:text-xl">
              Tu cliente necesita contenido para sus redes cada semana. Te enseño a convertir una idea en una serie animada con IA y a plantearla como un servicio recurrente para tu negocio audiovisual.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#asesoria" className="inline-flex min-h-14 items-center justify-center gap-4 bg-[#ff5a2a] px-6 py-4 text-center text-sm font-extrabold uppercase tracking-[0.08em] text-[#171612] hover:bg-[#f2eee5]">
                Quiero aprender <ArrowRight size={18} aria-hidden />
              </a>
              <a href="#ejemplo" className="inline-flex min-h-12 items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#f2eee5]/70 hover:text-[#ff5a2a]">
                Ver el caso práctico <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
          <figure className="mx-auto w-full max-w-[21rem] border border-[#f2eee5]/20">
            <img src="/miniseries/portada-01.webp" alt="Portada de Fuera de plano, con Alberto, Bossito y el Mustang" width="810" height="1440" fetchPriority="high" className="w-full"/>
            <figcaption className="border-t border-[#f2eee5]/15 p-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f2eee5]/65">Cap. 01 / 05 · Alberto Martín</figcaption>
          </figure>
        </div>
      </section>
      <section className="bg-[#f2eee5] px-5 py-16 text-[#171612] sm:px-8 sm:py-24 lg:px-12" id="ejemplo">
        <div className="mx-auto max-w-[90rem]">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#b43414]">Caso práctico · Avance en imágenes</p>
          <h2 className="mt-5 text-5xl font-black leading-[.94] tracking-[-0.065em] sm:text-7xl">Fuera de plano</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8">Para mi propia serie me convertí en personaje junto a mi perro, Bossito. Una foto imposible me dio el hilo de cinco capítulos. Fíjate en lo que hace cada uno.</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {chapters.map(([name, lesson, text], i) => <article key={name}>
              <img src={`/miniseries/0${i + 1}.webp`} alt={`Escena de ${name}`} loading="lazy" width="810" height="1440" className="aspect-[4/3] w-full object-cover sm:aspect-[4/5]"/>
              <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-[#b43414]">0{i+1} / {name}</p>
              <h3 className="mt-3 text-2xl font-black leading-tight tracking-[-0.045em]">{lesson}</h3>
              <p className="mt-3 text-base leading-6 text-[#171612]/75">{text}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="section-kicker">De la idea al presupuesto</p>
            <h2 className="section-title">¿Qué le propones <em className="font-editorial font-normal text-[#ff5a2a]">al cliente?</em></h2>
            <div className="mt-9 flex flex-wrap items-start gap-5 border-t border-[#f2eee5]/20 pt-6">
              <img className="w-28" src="/miniseries/la-rana-fugitiva.webp" loading="lazy" width="800" height="1200" alt="La rana fugitiva, concepto de serie en plastilina 3D"/>
              <p className="min-w-[13rem] flex-1 text-base leading-7 text-[#f2eee5]/75">Imagina una escuela de español en Salamanca. La rana de la Universidad salta al Tormes y grita «¡Seguidme la corriente!». Cada episodio explica una expresión y el último invita a una clase de prueba.</p>
            </div>
          </div>
          <ol>{steps.map(([name,text],i) => <li key={name} className="flex gap-5 border-t border-[#f2eee5]/20 py-7">
            <span className="pt-1 font-mono text-sm text-[#ff5a2a]">0{i+1}</span>
            <div><h3 className="text-2xl font-black leading-tight tracking-[-0.035em]">{name}</h3>
              <p className="mt-3 leading-7 text-[#f2eee5]/70">{text}</p></div>
          </li>)}</ol>
        </div>
      </section>
      <section id="asesoria" className="bg-[#ff5a2a] px-5 py-16 text-[#171612] sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[90rem]">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[.18em]">Asesoría individual · 90 minutos online</p>
          <h2 className="section-title mt-6" style={{color:"#171612"}}>Trae una idea. <em className="font-editorial font-normal">Diseñemos el piloto.</em></h2>
          <p className="mt-6 max-w-3xl text-lg leading-8">Cuéntame en el formulario de la reserva que quieres trabajar una miniserie. Revisaremos tu idea, las herramientas que ya usas y la parte del proceso que más te cuesta. El objetivo es que salgas con un plan de producción y una propuesta que puedas presentar a tu cliente.</p>
          <a href="/#sesion" className="mt-8 inline-flex min-h-14 items-center justify-center gap-4 bg-[#171612] px-6 py-4 text-center text-sm font-extrabold uppercase tracking-[.08em] text-[#f2eee5] hover:bg-[#f2eee5] hover:text-[#171612]">Ver modalidades y reservar <ArrowRight className="shrink-0" size={18} aria-hidden/></a>
        </div>
      </section>
      <div className="mx-auto max-w-[90rem] px-5 py-9 text-sm text-[#f2eee5]/75 sm:px-8 lg:px-12">
        ¿Buscas una serie para tu empresa? <a className="font-bold text-[#ff5a2a] underline underline-offset-4" href="https://tufotoyvideopromocional.es/miniseries/">Ver el servicio de producción <ArrowUpRight size={16} className="inline" aria-hidden/></a>
      </div>
    </PageLayout>
  );
}
