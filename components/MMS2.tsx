
import React, { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';

export const MMS2 = (): React.ReactNode => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <AnimatedSection id="mms2" className="bg-white dark:bg-slate-900/50">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark dark:text-white mb-8">
                    ¿Qué es MMS 2 en cápsulas?
                </h2>
                
                <div
                    id="mms2-content"
                    className={`relative overflow-hidden transition-all duration-700 ease-in-out ${isExpanded ? 'max-h-[3000px]' : 'max-h-64'}`}
                >
                    <div className="space-y-4 text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                        <p>En esta parte mencionare todo referente a la MMS2, así mismo se complementara con lo que dice Jim Humble (Creador y desarrollador del MMS y fundador de la Iglesia Génesis II de la salud y la sanación). De igual manera se fundamenta con los estudios realizados por Wikipedia.</p>
                        
                        <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 dark:text-gray-400 my-6">
                            <p>Existen muchos productos químicos que el cuerpo ha estado usando de forma natural durante miles de años. Hoy la industria los ha estado utilizando por lo menos durante cien años para matar los agentes patógenos en el agua, la carne, en los suelos del hospital y en un centenar de otros lugares. Si la profesión médica estuviera buscando curar a la gente, estas cosas se hubieran descubierto hace mucho, porque han estado allí todo el tiempo.</p>
                            <cite className="block text-right not-italic mt-2 text-sm font-semibold text-blue-500 dark:text-blue-400">- Jim Humble</cite>
                        </blockquote>

                        <p>Recuerde la MMS2 se puede usar en cualquier momento y cuando MMS1 no esté disponible. En casos muy graves, añada siempre cápsulas de MMS2 al tratamiento. También se utilizar como uso tópico en la parte exterior del cuerpo.</p>
                        
                        <h3 className="text-2xl font-bold text-brand-dark dark:text-white pt-4">¿Qué es la MMS2?</h3>
                        
                        <figure className="my-6 w-52 sm:w-64 sm:float-right sm:ml-6 sm:my-2 mx-auto sm:mx-0">
                            <img src="https://i.imgur.com/z5nx4nP.png" alt="MMS 2 en Cápsulas" className="rounded-lg shadow-lg"/>
                            <figcaption className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2 italic">MMS2 – de 100 Capsulas – Autorizado por Jim Humble y la Iglesia Génesis II de Perú.</figcaption>
                        </figure>

                        <p>La MMS2 (Ácido hipocloroso), es un producto químico que en esencia, es utilizado por nuestro sistema inmunológico para matar agentes patógenos y otros microrganismos de los que el cuerpo necesita deshacerse, este mismo producto se utiliza en la industria para eliminar los agentes patógenos y otros organismos de los que la industria necesita deshacerse.</p>
                        
                        <h3 className="text-2xl font-bold text-brand-dark dark:text-white pt-4">¿Actualmente como se usa la MMS2 en los humanos?</h3>
                        <p>Se usa de muchas maneras, pero una de ellas es y la que se encuentra en contacto directo con nosotros.</p>
                        
                        <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 dark:text-gray-400 my-6">
                            <p>Tiene más del 90% de probabilidades de recuperación si tiene un cáncer en fase IV. Si coge la ruta médica, según la Sociedad Americana del Cáncer tendría una probabilidad de menos del 3% de recuperación.</p>
                            <cite className="block text-right not-italic mt-2 text-sm font-semibold text-blue-500 dark:text-blue-400">- Jim Humble</cite>
                        </blockquote>

                        <h3 className="text-2xl font-bold text-brand-dark dark:text-white pt-4">¿Porque la MMS2 o Ácidohipocloroso, se recomiendan a personas que padecemos de algún mal grave?</h3>
                        <p>El sistema inmune utiliza este ácido para deshacerse de muchas cosas, incluyendo agentes patógenos. Pero una de estas sustancias que el cuerpo fabrica para producir ácido hipocloroso es conocida como la mieloperoxidasa y es a menudo deficiente en el cuerpo humano, por lo tanto muchas veces no hay suficiente ácido hipocloroso y esto es sabido por la ciencia médica.</p>

                        <h3 className="text-2xl font-bold text-brand-dark dark:text-white pt-4">¿En pocas palabras, como funciona el ácido hipocloroso?</h3>
                        <p>Líneas atrás menciona Jim Humble, haber encontrado que el ácido hipocloroso es el ácido principal utilizado por el sistema inmune para destruir los agentes patógenos y otros microrganismos no deseados en el cuerpo. El mecanismo es algo diferente que el de MMS1 (dióxido de cloro). MMS1 oxida los patógenos directamente, separando los electrones que tienen sus moléculas.</p>
                        <p>En cambio el MMS2 (ácido hipocloroso), actúa de una manera diferente. Destruye los microrganismos porque les lleva oxígeno y a continuación, el oxígeno destruye el microrganismo. Por supuesto, una vez que el ácido hipocloroso proporciona el oxígeno, la destrucción es la misma. El oxígeno arranca los electrones que sostienen la “piel” del patógeno unida.</p>

                        <h4 className="text-xl font-semibold text-brand-dark dark:text-white pt-2">Esta es la idea básica de estos procesos:</h4>
                        <ol className="list-decimal list-outside pl-5 space-y-3">
                            <li>El oxígeno liberado por el ácido hipocloroso es conocido como el oxígeno naciente. Eso significa que es súper activo y mucho más poderoso de lo que el oxígeno es normalmente, pero sólo por un corto período de tiempo. En este caso ese corto período y es más del tiempo necesario para hacer el trabajo.</li>
                            <li>La fórmula del ácido hipocloroso es HOCl. Cuando el HOCl se acerca a un patógeno le quita un solo electrón. Cuando este electrón se acerca al HOCl lo destruye, liberando el oxígeno (O), el hidrógeno (H) y el cloro (Cl). Después el oxígeno destruye la molécula en el patógeno. El hidrógeno pasa a formar parte del agua del cuerpo, y el cloro se convierte en un cloruro, que es la sal de mesa. La naturaleza escogió este ácido para que el sistema inmune lo usara para viajar por todo el cuerpo y así llegar a zonas donde el oxígeno de la respiración no llega.</li>
                            <li>El ácido hipocloroso actúa como un portador. Transporta el oxígeno a lugares donde éste no puede llegar a cuando viaja solo. Viajando en el ácido hipocloroso, el oxigeno, se mantiene separado de las diversas partes del cuerpo que podría oxidar y cuando llega un patógeno oculto en un tejido, el oxígeno se libera como se menciona en el punto 2, en un estado naciente, para hacer su trabajo.</li>
                        </ol>
                        <p>Esto un mecanismo importante al que ningún agente patógeno ha desarrollado resistencia.</p>

                        <h3 className="text-2xl font-bold text-brand-dark dark:text-white pt-4">Entonces es cloro!!! o no?</h3>
                        <p>No es realmente el cloro en nuestro estómago se convierte en ácido hipocloroso. Las otras sustancias que vienen con él no son consideradas tóxicas. Son productos de sodio como el carbonato de sodio y el bicarbonato de sodio. Se usan en los alimentos y otros procesos que son completamente seguros.</p>
                        <p><strong>¡PERO NO ES VERDAD. No hay cloro en este producto eficaz!</strong></p>
                        <p>Cuando se disuelve en el agua se convierte en ácido hipocloroso, no en cloro. No hay cloro. Es el ácido hipocloroso.</p>
                        
                        <p>Algo sumamente importante que menciona Jim humble, en referencia al ácido hipocloroso y la sal de mesa.</p>
                        <p>En pocas palabras el ácido hipocloroso se ha usado con éxito para tratar la gripe porcina y otros cientos de enfermedades como los diferentes tipos de cáncer que existen en una situaciones de emergencia o donde el riesgo de la vida este al extremo.</p>
                        <p>El ácido hipocloroso, hace parte de un nuevo grupo de sustancia microbicidas conocidas como «moléculas antimicrobianas no antibióticas» que por su amplio espectro, rápida acción y amplio margen de seguridad puede ser utilizado para controlar y prevenir un amplio número de infecciones de piel y mucosas. Biológicamente, se clasifica dentro de un grupo de pequeñas moléculas conocidas como especies reactivas del oxígeno (ROS) sintetizadas por células del sistema inmune (Neutrófilos y Macrófagos) durante un proceso inmunológico conocido como «estallido respiratorio», durante la fagocitosis de antígenos en reacción con la enzima mieloperoxidasa, peróxido de hidrógeno (H2O2) y un ion de cloro. Funciona como una sustancia quimiotáctica que permite un excelente control microbiano y activación del sistema de defensa que facilita la rápida e inocua reparación de las zonas dañadas.</p>
                        
                        <div className="text-right font-semibold text-gray-800 dark:text-gray-200 pt-4">
                            <p>- Andreas Kalcker. Perú Salud</p>
                            <p>- Jim Humble. Descubridor y fundador.</p>
                        </div>
                    </div>
                    
                    <div className={`absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white dark:from-slate-900 to-transparent pointer-events-none transition-opacity duration-300 ${isExpanded ? 'opacity-0' : 'opacity-100'}`}></div>
                </div>

                <div className="text-center mt-8">
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        aria-expanded={isExpanded}
                        aria-controls="mms2-content"
                        className="bg-transparent border-2 border-blue-600 text-blue-600 dark:text-blue-300 dark:border-blue-400 font-semibold px-6 py-2 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white dark:hover:text-brand-dark transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900/50"
                    >
                        {isExpanded ? 'Leer menos' : 'Leer más'}
                    </button>
                </div>
            </div>
        </AnimatedSection>
    );
};
