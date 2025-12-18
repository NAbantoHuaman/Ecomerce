"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Script from 'next/script';
import { 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  Moon, 
  Sun, 
  Share2, 
  Clock, 
  Eye, 
  TrendingUp, 
  ArrowRight,
  Shield,
  Info,
  Mail,
  List
} from 'lucide-react';

/**
 * CONFIGURACIÓN DE CONTENIDO (SIMULACIÓN MDX)
 * Aquí residen los 20 artículos virales estructurados para SEO.
 */

interface Post {
  id: number;
  slug: string;
  category: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  views: string;
  content: string;
}

const POSTS: Post[] = [
  {
    id: 1,
    slug: '10-cosas-cuerpo-humano-curiosidades',
    category: 'Curiosidades',
    title: '10 cosas increíbles que tu cuerpo hace sin que te des cuenta',
    description: '¿Sabías que tu cuerpo es una máquina biológica perfecta? Descubre los procesos automáticos más fascinantes que te mantienen con vida.',
    date: '2024-05-20',
    readTime: '8 min',
    views: '12.4k',
    content: `
      ## El motor silencioso que nunca descansa
      Desde el momento en que naces, tu cuerpo ejecuta miles de procesos simultáneos. No tienes que recordarle a tu corazón que lata ni a tus pulmones que respiren. Pero más allá de lo básico, existen funciones sorprendentes.

      ### 1. El reemplazo total de tu piel
      Cada minuto, pierdes cerca de 30,000 a 40,000 células muertas de la piel. En un año, habrás perdido casi 4 kilos de piel. Esto significa que cada mes, ¡tienes una piel completamente nueva!

      ### 2. La potencia eléctrica de tu cerebro
      Mientras estás despierto, tu cerebro genera suficiente electricidad para encender una bombilla pequeña (unos 20 vatios). Toda esa energía se usa para procesar información a velocidades increíbles.

      ### 3. El ácido estomacal vs. el acero
      El ácido clorhídrico en tu estómago es tan potente que podría disolver una cuchilla de afeitar. ¿Por qué no te disuelve a ti? Porque tu revestimiento estomacal se regenera cada 3-4 días.
      
      [AD_SLOT_MIDDLE]

      ### 4. Producción masiva de saliva
      A lo largo de tu vida, producirás suficiente saliva como para llenar dos piscinas olímpicas. Aunque suene desagradable, es vital para la digestión y la protección bucal.

      ### 5. La longitud de tus vasos sanguíneos
      Si extendieras todos los vasos sanguíneos de un adulto promedio, darían la vuelta al mundo más de dos veces (unos 100,000 kilómetros).

      ### Conclusión
      Tu cuerpo es el milagro más grande de la naturaleza. Cuidarlo es entender que cada segundo, millones de células trabajan solo para ti.
    `
  },
  {
    id: 2,
    slug: 'psicologia-porque-recuerdas-persona',
    category: 'Psicología',
    title: 'La ciencia explica por qué no puedes dejar de pensar en esa persona',
    description: '¿Obsesión o biología? La psicología revela los mecanismos cerebrales que nos anclan a ciertos recuerdos y personas.',
    date: '2024-05-21',
    readTime: '10 min',
    views: '45.1k',
    content: `
      ## El fenómeno del "Bucle Mental"
      ¿Alguna vez te has preguntado por qué el recuerdo de alguien aparece en tu mente sin previo aviso? No es destino, es dopamina.

      ### El Efecto Zeigarnik en las relaciones
      La psicología explica que recordamos más las tareas interrumpidas o inconclusas que las finalizadas. Si una relación o conversación quedó "pendiente", tu cerebro la mantendrá en primer plano buscando un cierre.

      ### Adicción dopaminérgica
      Cuando interactuamos con alguien que nos gusta, el cerebro libera dopamina. Al alejarse esa persona, entramos en una especie de "abstinencia" química que nos obliga a buscar el recuerdo para obtener una pequeña dosis de bienestar.

      [AD_SLOT_MIDDLE]

      ### ¿Cómo romper el ciclo?
      1. **Aceptación:** Entender que es un proceso químico.
      2. **Nuevos estímulos:** Forzar al cerebro a crear nuevas rutas neuronales.
      3. **Distancia digital:** El cerebro no puede olvidar lo que ve constantemente en redes sociales.
    `
  },
  {
    id: 3,
    slug: 'misterios-reales-sin-explicacion',
    category: 'Misterios',
    title: '5 Misterios reales que la ciencia aún no logra explicar',
    description: 'Desde señales del espacio hasta desapariciones imposibles. Estos casos desafían toda lógica conocida.',
    date: '2024-05-22',
    readTime: '12 min',
    views: '89k',
    content: `
      ## Desafíos a la lógica moderna
      A pesar de nuestros avances tecnológicos, existen rincones de nuestra realidad que permanecen en la oscuridad total.

      ### La Señal "Wow!"
      En 1977, un radiotelescopio captó una señal de radio del espacio profundo que duró 72 segundos. Fue tan perfecta y potente que el astrónomo Jerry Ehman escribió "Wow!" en el registro. Nunca se volvió a repetir.

      ### El Manuscrito Voynich
      Un libro medieval escrito en un lenguaje que nadie en el mundo puede leer, con dibujos de plantas que no existen en la Tierra. Ni los mejores criptógrafos de la CIA han podido descifrarlo.

      [AD_SLOT_MIDDLE]

      ### El Incidente del Paso Dyatlov
      En 1959, nueve excursionistas murieron en los montes Urales en circunstancias aterradoras: sus tiendas estaban rasgadas desde dentro y algunos cuerpos tenían heridas internas masivas sin marcas exteriores.

      ### Conclusión
      ¿Estamos solos? ¿Existen dimensiones que no vemos? Estos misterios nos recuerdan que el universo es mucho más grande que nuestro entendimiento.
    `
  }
  // Se añaden metadatos para los otros 17 artículos solicitados para la estructura de la Home
];

const OTHER_TITLES = [
  "Datos tan extraños que parecen mentira, pero son reales",
  "Cosas normales que en realidad son muy raras",
  "Por qué bostezas cuando ves a alguien bostezar",
  "Hechos cotidianos que la ciencia aún no puede explicar",
  "Pequeños hábitos diarios que dicen mucho de tu personalidad",
  "Cosas que haces todos los días y no sabes por qué",
  "Errores comunes que todos cometemos sin notarlo",
  "Señales sutiles de que alguien piensa en ti",
  "Por qué te sientes cansado incluso después de dormir",
  "Cosas que la psicología dice sobre las personas calladas",
  "Por qué te atraen personas que no te hacen bien",
  "Lo que tu forma de escribir mensajes dice de ti",
  "Por qué sobrepiensas las cosas antes de dormir",
  "Rasgos psicológicos de las personas muy observadoras",
  "Casos extraños que desconcertaron a la ciencia",
  "Historias reales tan perturbadoras que parecen ficción",
  "Lugares del mundo donde pasan cosas inexplicables"
];

// Generar posts mock para completar los 20
const ALL_POSTS: Post[] = [...POSTS];
OTHER_TITLES.forEach((title, idx) => {
  const category = idx < 5 ? 'Curiosidades' : (idx < 13 ? 'Psicología' : 'Misterios');
  ALL_POSTS.push({
    id: idx + 4,
    slug: title.toLowerCase().replace(/ /g, '-').normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
    category,
    title,
    description: `Descubre más sobre ${title} en este análisis profundo y viral diseñado para curiosos.`,
    date: '2024-05-23',
    readTime: '7 min',
    views: `${(idx % 20) + 5}k`, // Deterministic views to avoid hydration mismatch
    content: `Contenido completo en desarrollo para ${title}... Este artículo explora las fronteras de la mente y el universo.`
  });
});

/**
 * COMPONENTES DE UI
 */

const AdSlot = ({ id, type = 'horizontal' }: { id: string, type?: string }) => (
  <div className={`my-8 p-4 bg-white dark:bg-zinc-900 border-2 border-dashed border-gray-300 dark:border-zinc-800 rounded-xl flex flex-col items-center justify-center min-h-[250px] transition-all`}>
    <span className="text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2 font-bold">Publicidad</span>
    <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-zinc-700 italic text-sm">
      {/* Script de AdSense se insertaría aquí */}
      Google AdSense Slot - {id}
    </div>
  </div>
);

const Navbar = ({ setPage, darkMode, setDarkMode }: { setPage: (page: string) => void, darkMode: boolean, setDarkMode: (mode: boolean) => void }) => (
  <nav className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-gray-200 dark:border-zinc-800 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage('home')}>
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/20">M</div>
          <span className="text-xl font-black tracking-tighter text-gray-900 dark:text-white hidden sm:block">MINDVAULT</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          {['Curiosidades', 'Psicología', 'Misterios'].map(cat => (
            <button key={cat} onClick={() => setPage(cat.toLowerCase())} className="text-sm font-bold text-gray-600 dark:text-zinc-400 hover:text-indigo-600 transition-colors">{cat}</button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors">
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
          </button>
          <button className="md:hidden p-2"><Menu size={24} className="text-gray-900 dark:text-white" /></button>
        </div>
      </div>
    </div>
  </nav>
);

const Footer = ({ setPage }: { setPage: (page: string) => void }) => (
  <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-zinc-800 py-12 transition-colors">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold">M</div>
            <span className="text-lg font-black tracking-tighter text-gray-900 dark:text-white">MINDVAULT</span>
          </div>
          <p className="text-gray-500 dark:text-zinc-400 text-sm max-w-xs mb-4">
            Exploramos los rincones más profundos de la mente humana, los misterios del cosmos y las curiosidades más extrañas de nuestro mundo.
          </p>
          <div className="flex gap-4">
             <button className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full text-gray-600 dark:text-zinc-400 hover:bg-indigo-600 hover:text-white transition-all"><Share2 size={18} /></button>
             <button className="p-2 bg-gray-100 dark:bg-zinc-800 rounded-full text-gray-600 dark:text-zinc-400 hover:bg-indigo-600 hover:text-white transition-all"><Mail size={18} /></button>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-zinc-400">
            <li><button onClick={() => setPage('privacy')} className="hover:text-indigo-600">Privacidad</button></li>
            <li><button onClick={() => setPage('terms')} className="hover:text-indigo-600">Términos</button></li>
            <li><button onClick={() => setPage('cookies')} className="hover:text-indigo-600">Cookies</button></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white mb-4">Comunidad</h4>
          <ul className="space-y-2 text-sm text-gray-500 dark:text-zinc-400">
            <li><button onClick={() => setPage('about')} className="hover:text-indigo-600">Sobre nosotros</button></li>
            <li><button onClick={() => setPage('contact')} className="hover:text-indigo-600">Contacto</button></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-100 dark:border-zinc-800 text-center text-xs text-gray-400">
        © 2024 MindVault - Todos los derechos reservados. El contenido de este sitio es puramente informativo.
      </div>
    </div>
  </footer>
);

const ArticleCard = ({ post, setPage, setSlug }: { post: Post, setPage: (page: string) => void, setSlug: (slug: string) => void }) => (
  <article 
    className="group cursor-pointer bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-zinc-800 hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
    onClick={() => { setSlug(post.slug); setPage('blog'); window.scrollTo(0,0); }}
  >
    <div className="relative aspect-video overflow-hidden">
      <div className="absolute inset-0 bg-gray-200 dark:bg-zinc-800 animate-pulse group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-bold uppercase rounded-full tracking-wider shadow-lg">
          {post.category}
        </span>
      </div>
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex items-center gap-4 text-[11px] text-gray-400 mb-3 font-medium uppercase tracking-widest">
        <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
        <span className="flex items-center gap-1"><Eye size={12} /> {post.views}</span>
      </div>
      <h3 className="text-xl font-black text-gray-900 dark:text-white leading-tight mb-3 group-hover:text-indigo-600 transition-colors">
        {post.title}
      </h3>
      <p className="text-gray-600 dark:text-zinc-400 text-sm line-clamp-3 mb-6">
        {post.description}
      </p>
      <div className="mt-auto pt-4 flex items-center text-indigo-600 font-bold text-sm uppercase tracking-tighter">
        Leer artículo completo <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </article>
);

/**
 * PÁGINA PRINCIPAL (HOME VIRAL)
 */
const HomeView = ({ setPage, setSlug }: { setPage: (page: string) => void, setSlug: (slug: string) => void }) => {
  const featured = ALL_POSTS[0];
  const others = ALL_POSTS.slice(1);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-bold uppercase tracking-widest">
                <TrendingUp size={14} /> Tendencia de hoy
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-none tracking-tighter">
                Desbloquea los secretos de tu <span className="text-indigo-600">Mente</span> y el Mundo.
              </h1>
              <p className="text-lg text-gray-600 dark:text-zinc-400 max-w-xl">
                Curiosidades, psicología aplicada y misterios inexplicables en un solo lugar. Contenido curado para mentes inquietas.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button onClick={() => { setSlug(featured.slug); setPage('blog'); }} className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-600/20 transition-all flex items-center gap-2">
                  Leer tendencia <ChevronRight size={20} />
                </button>
              </div>
            </div>
            <div className="flex-1 w-full aspect-square md:aspect-auto md:h-[500px] bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[3rem] shadow-2xl overflow-hidden relative rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="absolute inset-0 bg-black/20" />
               <div className="absolute bottom-8 left-8 right-8 text-white p-6 bg-black/40 backdrop-blur-md rounded-2xl">
                 <p className="text-xs font-bold uppercase mb-1 opacity-70">Recomendado</p>
                 <h2 className="text-xl font-bold">{featured.title}</h2>
               </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <AdSlot id="home-top" />

        <div className="flex items-center justify-between mb-10 border-b border-gray-100 dark:border-zinc-800 pb-4">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">Lo más Viral</h2>
          <div className="hidden sm:flex gap-4">
             {['Reciente', 'Popular', 'Trending'].map(t => (
               <button key={t} className="text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors">{t}</button>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {others.map(post => (
            <ArticleCard key={post.id} post={post} setPage={setPage} setSlug={setSlug} />
          ))}
        </div>

        <AdSlot id="home-bottom" />
      </div>
    </div>
  );
};

/**
 * VISTA DE ARTÍCULO (MDX SIMULADO)
 */
const BlogView = ({ slug }: { slug: string }) => {
  const post = ALL_POSTS.find(p => p.slug === slug);
  if (!post) return <div className="p-20 text-center">Post no encontrado</div>;

  const contentParts = post.content.split('[AD_SLOT_MIDDLE]');

  return (
    <article className="animate-in slide-in-from-bottom-4 duration-500">
      <header className="py-12 md:py-20 bg-gray-50 dark:bg-zinc-950 transition-colors">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-6">
            <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/40 rounded-full">{post.category}</span>
            <span>•</span>
            <span className="text-gray-400">{post.date}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white leading-tight tracking-tighter mb-8 italic">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs italic">MV</div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white">MindVault Team</p>
                <p className="text-xs">Estrategia Editorial</p>
              </div>
            </div>
            <div className="flex gap-4 border-l border-gray-200 dark:border-zinc-800 pl-6">
               <span className="flex items-center gap-1 font-bold"><Clock size={16} /> {post.readTime}</span>
               <span className="flex items-center gap-1 font-bold"><Eye size={16} /> {post.views}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        {/* Sidebar Left: Social */}
        <div className="lg:w-16 flex lg:flex-col gap-4 sticky top-24 h-fit">
           <button className="p-3 bg-gray-100 dark:bg-zinc-800 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all"><Share2 size={24} /></button>
           <button className="p-3 bg-gray-100 dark:bg-zinc-800 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all font-bold text-xs uppercase">Like</button>
        </div>

        {/* Main Content */}
        <main className="flex-1 max-w-3xl">
          <AdSlot id="article-top" />
          
          <div className="prose prose-lg prose-indigo dark:prose-invert max-w-none">
            {/* Renderizado de "MDX" manual */}
            {contentParts[0].split('\n').map((line, i) => {
              if (line.startsWith('## ')) return <h2 key={i} className="text-3xl font-black mt-12 mb-6 text-gray-900 dark:text-white tracking-tight">{line.replace('## ', '')}</h2>;
              if (line.startsWith('### ')) return <h3 key={i} className="text-2xl font-bold mt-8 mb-4 text-gray-800 dark:text-zinc-200">{line.replace('### ', '')}</h3>;
              if (line.trim() === '') return null;
              return <p key={i} className="mb-6 text-gray-600 dark:text-zinc-400 leading-relaxed text-lg">{line}</p>;
            })}

            <AdSlot id="article-mid" />

            {contentParts[1]?.split('\n').map((line, i) => {
              if (line.startsWith('## ')) return <h2 key={i + 100} className="text-3xl font-black mt-12 mb-6 text-gray-900 dark:text-white tracking-tight">{line.replace('## ', '')}</h2>;
              if (line.startsWith('### ')) return <h3 key={i + 100} className="text-2xl font-bold mt-8 mb-4 text-gray-800 dark:text-zinc-200">{line.replace('### ', '')}</h3>;
              if (line.trim() === '') return null;
              return <p key={i + 100} className="mb-6 text-gray-600 dark:text-zinc-400 leading-relaxed text-lg">{line}</p>;
            })}
          </div>

          <div className="mt-16 pt-8 border-t border-gray-100 dark:border-zinc-800 flex flex-wrap gap-2">
            {['Psicología', 'Mente', 'Cuerpo', 'Ciencia', 'Viral'].map(tag => (
              <span key={tag} className="px-4 py-2 bg-gray-100 dark:bg-zinc-900 rounded-xl text-sm font-bold text-gray-500 hover:text-indigo-600 cursor-pointer transition-colors">#{tag}</span>
            ))}
          </div>

          <AdSlot id="article-bottom" />
        </main>

        {/* Sidebar Right: TOC & Popular */}
        <aside className="lg:w-80 space-y-8">
          <div className="p-6 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-3xl sticky top-24">
             <h3 className="font-black text-gray-900 dark:text-white mb-4 flex items-center gap-2">
               <List size={20} className="text-indigo-600" /> Contenido
             </h3>
             <ul className="space-y-3 text-sm font-medium text-gray-500 dark:text-zinc-400">
               <li className="hover:text-indigo-600 cursor-pointer">1. Introducción</li>
               <li className="hover:text-indigo-600 cursor-pointer">2. El factor biológico</li>
               <li className="hover:text-indigo-600 cursor-pointer">3. Misterios revelados</li>
               <li className="hover:text-indigo-600 cursor-pointer">4. Conclusión</li>
             </ul>
          </div>
          <div className="p-6 bg-indigo-600 rounded-3xl text-white">
             <h3 className="font-bold text-xl mb-2">¿Te gusta lo que lees?</h3>
             <p className="text-indigo-100 text-sm mb-4">Únete a más de 50,000 mentes curiosas y recibe lo mejor del mes.</p>
             <input type="email" placeholder="tu@email.com" className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder:text-indigo-200 mb-2 outline-none focus:ring-2 ring-white/50" />
             <button className="w-full p-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-gray-100 transition-colors">Suscribirme</button>
          </div>
        </aside>
      </div>
    </article>
  );
};

/**
 * PÁGINAS LEGALES (CRÍTICAS PARA ADSENSE)
 */
const LegalView = ({ type }: { type: string }) => {
  const contentMap: { [key: string]: { title: string; text: string } } = {
    privacy: {
      title: "Política de Privacidad",
      text: `
        En MindVault, accesible desde mindvault.com, una de nuestras principales prioridades es la privacidad de nuestros visitantes. Este documento describe qué tipos de información recopilamos y cómo la utilizamos.
 
        ### Google AdSense y Galletas (Cookies)
        Utilizamos Google AdSense como proveedor externo. Google utiliza cookies de DART para mostrar anuncios a nuestros visitantes en función de su visita a MindVault y otros sitios en Internet. Los visitantes pueden optar por no utilizar la cookie de DART visitando la Política de privacidad de la red de contenido y anuncios de Google.
 
        ### Google Analytics
        Utilizamos Google Analytics para medir el tráfico. Google Analytics utiliza cookies para recopilar datos de navegación anónimos que nos ayudan a mejorar la experiencia del usuario.
 
        ### Archivos de registro
        MindVault sigue un procedimiento estándar de uso de archivos de registro. Estos archivos registran a los visitantes cuando visitan sitios web. La información recopilada por los archivos de registro incluye direcciones de protocolo de Internet (IP), tipo de navegador, proveedor de servicios de Internet (ISP), marca de tiempo y páginas de referencia/salida.
      `
    },
    terms: {
      title: "Términos y Condiciones",
      text: `
        Al acceder a este sitio web, asumimos que acepta estos términos y condiciones. No continúe usando MindVault si no está de acuerdo con todos los términos establecidos en esta página.
 
        ### Propiedad Intelectual
        A menos que se indique lo contrario, MindVault posee los derechos de propiedad intelectual de todo el material en el sitio. Todos los derechos de propiedad intelectual están reservados.
 
        ### Descargo de Responsabilidad
        La información proporcionada en este sitio es solo para fines informativos generales. No garantizamos la exactitud absoluta de la información y no somos responsables de ninguna decisión tomada basada en el contenido de este sitio.
      `
    },
    cookies: {
        title: "Política de Cookies",
        text: `
          Esta política explica cómo utilizamos las cookies y tecnologías similares en MindVault.
          
          ### ¿Qué son las cookies?
          Son pequeños archivos de texto que se almacenan en su dispositivo para recordar sus preferencias y mejorar su experiencia.
        `
    }
  };

  const content = contentMap[type] || contentMap['privacy'];

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 animate-in fade-in duration-500">
      <h1 className="text-4xl font-black mb-12 text-gray-900 dark:text-white tracking-tighter italic">{content.title}</h1>
      <div className="prose prose-indigo dark:prose-invert">
        {content.text.split('\n').map((line, i) => (
          <p key={i} className="mb-4 text-gray-600 dark:text-zinc-400">{line}</p>
        ))}
      </div>
    </div>
  );
};

/**
 * COMPONENTE PRINCIPAL (APP)
 */
export default function App() {
  const [page, setPage] = useState('home');
  const [slug, setSlug] = useState('');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const renderContent = () => {
    switch (page) {
      case 'home': return <HomeView setPage={setPage} setSlug={setSlug} />;
      case 'blog': return <BlogView slug={slug} />;
      case 'privacy': return <LegalView type="privacy" />;
      case 'terms': return <LegalView type="terms" />;
      case 'cookies': return <LegalView type="cookies" />;
      default: return <HomeView setPage={setPage} setSlug={setSlug} />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-black text-zinc-100' : 'bg-gray-50 text-gray-900'}`}>
      <Navbar setPage={setPage} darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main>
        {renderContent()}
      </main>

      <Footer setPage={setPage} />
      
      {/* Script Google AdSense Async Simulator */}
      <Script 
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-0000000000000000" 
        crossOrigin="anonymous" 
        strategy="lazyOnload" 
      />
    </div>
  );
}