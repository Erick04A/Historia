const textoCompleto = `En el año 356 antes de nuestra era, nació en Pella, capital de Macedonia, quien habría de convertirse en el conquistador más grande de la historia antigua. Alejandro, hijo del rey Filipo II y de la misteriosa Olimpia de Epiro, mostró desde temprana edad una naturaleza extraordinaria que presagiaba su destino legendario.

Educado por el mismísimo Aristóteles, el joven príncipe desarrolló una mente brillante y una sed insaciable de conocimiento. A los dieciséis años ya comandaba la caballería macedonia, y a los veinte, tras el asesinato de su padre, ascendió al trono con una determinación férrea: conquistar el mundo conocido.

Su primera gran hazaña fue someter las rebeliones griegas y destruir Tebas, dejando en pie únicamente la casa del poeta Píndaro por respeto a las artes. Luego, con apenas treinta y cinco mil hombres, cruzó el Helesponto en el año 334 a.C., iniciando una campaña que cambiaría para siempre el curso de la civilización.

Las victorias se sucedieron como rayos: Gránico, donde derrotó a los sátrapas persas; Issos, donde humilló al poderoso Darío III; el asedio de Tiro, considerada inexpugnable; la conquista de Egipto, donde fue proclamado faraón y fundó la gloriosa Alejandría. Cada batalla no solo expandía sus dominios, sino que fusionaba culturas en un imperio helenístico sin precedentes.

La batalla decisiva llegó en Gaugamela, donde con genialidad táctica aplastó definitivamente al Imperio Persa. Pero Alejandro no se conformó con la conquista; llegó hasta la India, donde sus tropas, exhaustas tras años de campaña, finalmente se negaron a continuar. El conquistador del mundo conocido debió regresar, pero su obra estaba completa.

En Babilonia, a los treinta y dos años, la muerte reclamó a quien había logrado lo imposible. Su imperio se fragmentó entre sus generales, pero su legado perduró: había creado un mundo donde las culturas griega, persa, egipcia e india se fusionaron, dando origen a una nueva era de esplendor intelectual y artístico que iluminaría la humanidad durante siglos.`;

let indiceTexto = 0;
let textoMostrado = '';
let escribiendo = false;

document.addEventListener('DOMContentLoaded', function() {
    inicializarEventos();
    crearParticulasIniciales();
});

function inicializarEventos() {
    const selloCera = document.getElementById('selloCera');
    const plumaEsquina = document.querySelector('.pluma-esquina');

    selloCera.addEventListener('click', function() {
        if (!escribiendo) {
            activarPergamino();
        }
    });

    plumaEsquina.addEventListener('mouseenter', function() {
        this.style.transform = 'rotate(15deg) scale(1.1)';
        this.style.filter = 'drop-shadow(4px 4px 8px rgba(0, 0, 0, 0.6))';
    });
    
    plumaEsquina.addEventListener('mouseleave', function() {
        this.style.transform = 'rotate(15deg) scale(1.05)';
        this.style.filter = 'drop-shadow(3px 3px 6px rgba(0, 0, 0, 0.4))';
    });
}

function activarPergamino() {
    const selloCera = document.getElementById('selloCera');
    const contenido = document.getElementById('contenido');

    selloCera.classList.add('clicked');

    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
    setTimeout(() => {
        contenido.classList.add('visible');
        iniciarEfectoEscritura();
    }, 1000);

    setTimeout(() => {
        crearParticulasEspeciales();
    }, 1500);
}

function iniciarEfectoEscritura() {
    const elemento = document.getElementById('textoNarrativo');
    elemento.classList.add('typing-text');
    escribiendo = true;
    
    function escribirCaracter() {
        if (indiceTexto < textoCompleto.length) {
            textoMostrado += textoCompleto.charAt(indiceTexto);
            elemento.textContent = textoMostrado;
            indiceTexto++;
            let velocidad;
            const caracterActual = textoCompleto.charAt(indiceTexto);
            
            switch (caracterActual) {
                case '.':
                case '!':
                case '?':
                    velocidad = 300;
                    break;
                case ',':
                case ';':
                case ':':
                    velocidad = 150;
                    break;
                case ' ':
                    velocidad = 40;
                    break;
                case '\n':
                    velocidad = 500;
                    break;
                default:
                    velocidad = Math.random() * 30 + 20; 
            }
            
            setTimeout(escribirCaracter, velocidad);
        } else {
            elemento.classList.remove('typing-text');
            escribiendo = false;
            activarEfectosFinales();
        }
    }
    
    escribirCaracter();
}

function activarEfectosFinales() {
    const silueta = document.querySelector('.silueta-alejandro');
    if (silueta) {
        silueta.style.animationDelay = '1s';
    }

    setTimeout(() => {
        crearParticulasDorradas();
    }, 2000);

    setTimeout(() => {
        const titulo = document.querySelector('.titulo-principal');
        titulo.style.textShadow = '3px 3px 6px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 215, 0, 0.6)';
    }, 3000);
}

function crearParticulasIniciales() {
    setInterval(() => {
        crearParticulaPolvo();
    }, 8000);
}

function crearParticulaPolvo() {
    const particula = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * window.innerWidth;
    const duration = Math.random() * 8 + 5;
    const delay = Math.random() * 2;
    
    particula.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: rgba(139, 69, 19, ${Math.random() * 0.4 + 0.2});
        pointer-events: none;
        border-radius: 50%;
        left: ${x}px;
        top: -10px;
        animation: caerParticula ${duration}s linear forwards;
        animation-delay: ${delay}s;
        z-index: 1;
    `;
    
    document.body.appendChild(particula);

    setTimeout(() => {
        if (particula.parentNode) {
            particula.remove();
        }
    }, (duration + delay + 1) * 1000);
}

function crearParticulasEspeciales() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const particula = document.createElement('div');
            const size = Math.random() * 4 + 2;
            const x = Math.random() * window.innerWidth;
            const rotation = Math.random() * 360;
            
            particula.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: rgba(160, 82, 45, 0.6);
                pointer-events: none;
                border-radius: 50%;
                left: ${x}px;
                top: -10px;
                transform: rotate(${rotation}deg);
                animation: caerParticulaEspecial 6s ease-out forwards;
                box-shadow: 0 0 4px rgba(139, 69, 19, 0.5);
                z-index: 2;
            `;
            
            document.body.appendChild(particula);
            
            setTimeout(() => {
                if (particula.parentNode) {
                    particula.remove();
                }
            }, 7000);
        }, i * 200);
    }
}

function crearParticulasDorradas() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const particula = document.createElement('div');
            const size = Math.random() * 5 + 2;
            const x = Math.random() * window.innerWidth;
            const rotation = Math.random() * 360;
            
            particula.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: linear-gradient(45deg, #FFD700, #FFA500);
                pointer-events: none;
                border-radius: 50%;
                left: ${x}px;
                top: -10px;
                transform: rotate(${rotation}deg);
                animation: caerParticulaDorada 8s ease-out forwards;
                box-shadow: 0 0 6px rgba(255, 215, 0, 0.8);
                z-index: 3;
            `;
            
            document.body.appendChild(particula);
            
            setTimeout(() => {
                if (particula.parentNode) {
                    particula.remove();
                }
            }, 9000);
        }, i * 150);
    }
}

function crearEstilosDinamicos() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes caerParticulaEspecial {
            0% {
                transform: translateY(-10px) translateX(0) rotate(0deg) scale(0);
                opacity: 0.8;
            }
            20% {
                opacity: 1;
                transform: translateY(100px) translateX(20px) rotate(90deg) scale(1);
            }
            100% {
                transform: translateY(calc(100vh + 20px)) translateX(80px) rotate(360deg) scale(0.3);
                opacity: 0;
            }
        }
        
        @keyframes caerParticulaDorada {
            0% {
                transform: translateY(-10px) translateX(0) rotate(0deg) scale(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
                transform: translateY(50px) translateX(10px) rotate(45deg) scale(1);
            }
            50% {
                opacity: 0.8;
                transform: translateY(300px) translateX(50px) rotate(180deg) scale(1.2);
            }
            100% {
                transform: translateY(calc(100vh + 20px)) translateX(100px) rotate(360deg) scale(0.2);
                opacity: 0;
            }
        }
        
        .silueta-alejandro:hover {
            transform: translateX(0) scale(1.05) !important;
            opacity: 0.9 !important;
            filter: drop-shadow(3px 3px 12px rgba(0, 0, 0, 0.8));
            transition: all 0.3s ease;
        }
        
        .pergamino-container:hover {
            transform: perspective(1000px) rotateX(1deg);
            box-shadow: 
                0 0 70px rgba(0, 0, 0, 0.95),
                inset 0 0 120px rgba(139, 69, 19, 0.15),
                inset 0 0 60px rgba(160, 82, 45, 0.15);
        }
    `;
    document.head.appendChild(style);
}

function iniciarParallax() {
    window.addEventListener('mousemove', (e) => {
        const pergamino = document.querySelector('.pergamino-container');
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        
        pergamino.style.transform = `perspective(1000px) rotateX(${2 + y * 0.01}deg) rotateY(${(x - 50) * 0.02}deg)`;
    });
}

function simularSonidoEscritura() {
    if (navigator.vibrate && escribiendo) {
        const vibrationPattern = [10, 50, 5, 30];
        navigator.vibrate(vibrationPattern);
    }
}

function observarVisibilidad() {
    const pergamino = document.querySelector('.pergamino-container');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                pergamino.style.animation = 'aparecerPergamino 2s ease-out forwards';
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(pergamino);

    const style = document.createElement('style');
    style.textContent = `
        @keyframes aparecerPergamino {
            0% {
                opacity: 0;
                transform: perspective(1000px) rotateX(10deg) translateY(50px);
            }
            100% {
                opacity: 1;
                transform: perspective(1000px) rotateX(2deg) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

function reiniciarPergamino() {
    indiceTexto = 0;
    textoMostrado = '';
    escribiendo = false;
    
    const selloCera = document.getElementById('selloCera');
    const contenido = document.getElementById('contenido');
    const texto = document.getElementById('textoNarrativo');
    
    selloCera.classList.remove('clicked');
    selloCera.style.display = 'flex';
    contenido.classList.remove('visible');
    texto.textContent = '';
    texto.classList.remove('typing-text');
}

function activarEasterEgg() {
    const silueta = document.querySelector('.silueta-alejandro');
    let clickCount = 0;
    
    silueta.addEventListener('click', () => {
        clickCount++;
        
        if (clickCount === 2) {
            for (let i = 0; i < 50; i++) {
                setTimeout(() => crearParticulasDorradas(), i * 50);
            }

            const titulo = document.querySelector('.titulo-principal');
            titulo.style.color = '#FFD700';
            titulo.style.textShadow = '3px 3px 6px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 215, 0, 0.9)';
            
            setTimeout(() => {
                titulo.style.color = '#8B4513';
                titulo.style.textShadow = '3px 3px 6px rgba(0, 0, 0, 0.4), 0 0 15px rgba(139, 69, 19, 0.6)';
            }, 5000);
            
            clickCount = 0;
        }
        
        setTimeout(() => clickCount = 0, 500);
    });
}

window.addEventListener('load', () => {
    crearEstilosDinamicos();
    iniciarParallax();
    observarVisibilidad();
    activarEasterEgg();

    document.addEventListener('keydown', (e) => {
        if (escribiendo && (e.key === ' ' || e.key.match(/[a-zA-Z]/))) {
            simularSonidoEscritura();
        }
    });
});