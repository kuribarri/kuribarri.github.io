// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-portafolio",
          title: "Portafolio",
          description: "Cosas que a uno se le ocurren en luna llena.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-bibliografía",
          title: "Bibliografía",
          description: "Libros y artículos publicados por Pedro Uribarri.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/bibliografia/";
          },
        },{id: "nav-sobre-mi",
          title: "Sobre mi",
          description: "Sobre el autor",
          section: "Navigation",
          handler: () => {
            window.location.href = "/sobre/";
          },
        },{id: "nav-contacto",
          title: "Contacto",
          description: "Conecta conmigo de forma segura y directa.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contacto/";
          },
        },{id: "post-otro-nuevo-actor-en-el-revelado-raw-greycard",
      
        title: "Otro nuevo actor en el revelado RAW, Greycard.",
      
      description: "Un nuevo software de revelado RAW muy prometedor. Greycard es una herramienta nueva que se sitúa en la línea de Darktable en la gestión de color y en RapidRaw por tener un interfaz amigable con el fotógrafo.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/greycard/";
        
      },
    },{id: "post-software-de-revelado-raw-dando-estopa",
      
        title: "Software de revelado RAW, dando estopa.",
      
      description: "Comparativa a grandes rasgos de reveladores RAW. Capture One (profesional y rápido), Darktable (potente, open source, curva alta) y RapidRaw (nuevo, open source, interfaz simple, futuro prometedor). Análisis de pros, contras y flujos de trabajo.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/dando-estopa-raw/";
        
      },
    },{id: "post-entre-el-hater-premium-y-el-fanboy-chino-reflexiones-antes-de-sacar-la-cartera",
      
        title: "Entre el “hater” premium y el “fanboy” chino, reflexiones antes de sacar la...",
      
      description: "¿Es tan necesario gastar miles de euros en equipamiento cuando realmente se puede gastar menos obteniendo lo mismo? Una reflexión para todo fotógrafo, no solo amateurs de poca monta como un servidor o amateurs avanzados, sino también profesionales.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/reflexiones-compra/";
        
      },
    },{id: "post-dale-una-segunda-vida-a-tu-mac-antiguo",
      
        title: "Dale una segunda vida a tu Mac antiguo",
      
      description: "Si posees un Mac de 2011 o anterior con procesador Intel y Apple te dice que ya no es compatible con las últimas versiones de macOS, afortunadamente, existe un parche llamado **OpenCore Legacy Patcher (OCLP)**, que te permite instalar otras versiones del sistema operativo.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/actualizar-un-mac/";
        
      },
    },{id: "post-el-laborioso-trabajo-de-editar-y-clasificar-fotografías",
      
        title: "El laborioso trabajo de editar y clasificar fotografías",
      
      description: "Os enseño mi flujo de trabajo cuando tengo que catalogar y editar imágenes sin acabar por saturarse o colapsar cuando son de miles de fotografías",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/laborioso-trabajo-de-clasificar-fotos/";
        
      },
    },{id: "post-borrachera-olfativa",
      
        title: "Borrachera olfativa",
      
      description: "Entre los aspectos que más cuesta entender a mucha gente es lo que denomino «borrachera olfativa». Hoy comento lo que comúnmente llamamos «borrachera olfativa» (cuando saturas tu nariz probando perfumes o aromas) es fatiga olfativa o adaptación olfativa.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/borrachera-olfativa/";
        
      },
    },{id: "post-cómo-incluir-una-firma-o-marca-de-agua-en-darktable-5-0",
      
        title: "Cómo incluir una firma o marca de agua en Darktable 5.0",
      
      description: "Siguiendo estos sencillos pasos, puedes crear  firmas o marcas de agua personalizadas disponibles para usar en cualquier imagen que desees en Darktable.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/firmas-marca-agua-darktable/";
        
      },
    },{id: "post-darktable-5-0-nuevo-lanzamiento-del-procesador-raw-open-source",
      
        title: "Darktable 5.0 Nuevo lanzamiento del procesador RAW Open Source",
      
      description: "¡Ya está aquí Darktable 5.0! Esta nueva versión del popular software de procesamiento RAW Open Source llega con una gran cantidad de características nuevas y mejoras.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/darktable-5/";
        
      },
    },{id: "post-affinity-photo-2-una-suit-gráfica-que-uso-y-recomiendo",
      
        title: "Affinity Photo 2. Una suit gráfica que uso y recomiendo.",
      
      description: "Affinity Photo 2 es una potente alternativa a Adobe Photoshop que ofrece una amplia gama de funciones de edición de imágenes a un precio más accesible.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/affiniy-photo-2/";
        
      },
    },{id: "post-huion-inspiroy-h950p-la-tableta",
      
        title: "Huion Inspiroy H950P, la tableta",
      
      description: "La Huion Inspiroy H950P es una tableta gráfica de tamaño mediano que actualmente uso con mis aplicaciones, con una excelente relación calidad-precio.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/inspiroy-h950p/";
        
      },
    },{id: "post-principios-fundamentales-del-perfume",
      
        title: "Principios fundamentales del perfume",
      
      description: "Cómo conocer qué fragancia armoniza con el pH de nuestra piel. Saber más la intensidad deseada, distinguir entre un Eau de Toilette, un Eau de Parfum o un Eau de Cologne. Un articulo para acertar con una fragancia-",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/principios-perfume/";
        
      },
    },{id: "post-lo-que-el-perfume-la-naturaleza-y-la-fotografía-tienen-en-común",
      
        title: "Lo que el perfume, la naturaleza y la fotografía tienen en común",
      
      description: "Un día te despiertas y te preguntas cómo el perfume, la naturaleza y la fotografía, que pueden parecer tan diferentes, se conectan entre sí. Estos tres conceptos representan un trabajo, una pasión y, aunque pueda parecerte mentira, un arte.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/perfume-naturaleza-fotografia/";
        
      },
    },{id: "post-fragancia-digital-2011-2024-trece-años-divulgando-la-cultura-del-perfume",
      
        title: "Fragancia Digital (2011-2024), trece años divulgando la cultura del perfume",
      
      description: "La historia de un blog que divulgó la cultura del perfume durante más de una década.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/fraganciadigital/";
        
      },
    },{id: "post-chaguaceda-cuando-la-naturaleza-reclamó-lo-suyo",
      
        title: "Chaguaceda, cuando la naturaleza reclamó lo suyo",
      
      description: "En el noroeste de la provincia de Zamora, en el término municipal de Robleda-Cervantes, se encuentra Chaguaceda, un pueblo abandonado que guarda los ecos de su historia entre ruinas y vegetación.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/chaguaceda/";
        
      },
    },{id: "post-kanteragorria-de-ereño-fotografíando-en-rojo",
      
        title: "Kanteragorria de Ereño. Fotografíando en rojo",
      
      description: "La cantera de mármol rojo de Ereño, es uno de los enclaves más fascinantes de Bizkaia. Situada en Urdaibai, esta mina combina historia, geología y un magnetismo visual que atrae.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/mina-marmol-ere%C3%B1o/";
        
      },
    },{id: "post-flechas-de-aliste-un-pueblo-y-su-cantera",
      
        title: "Flechas de Aliste. Un pueblo y su cantera",
      
      description: "La cantera de Flechas de Aliste es una cantera de extracción de pizarra en la comarca de Aliste.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/flechas-aliste-cantera/";
        
      },
    },{id: "post-oporto-una-ciudad-para-descubrir-con-tu-cámara",
      
        title: "Oporto. Una ciudad para descubrir con tu cámara",
      
      description: "Una ciudad para descubrir con una perspectiva diferente, cómo disfrutar de Oporto a través de la fotografía de calle, o street photography.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/oporto-street-photo/";
        
      },
    },{id: "post-ruta-la-chorrera-de-hervás-y-las-charcas-verdes",
      
        title: "Ruta La Chorrera de Hervás y Las Charcas Verdes",
      
      description: "Una ruta bien conocida, interesante para la fotografía de naturaleza y sobre todo el salto de agua que encontrarás al final.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/ruta-hervas-la-chorrera-charcas-verdes/";
        
      },
    },{id: "post-la-mouillette",
      
        title: "La mouillette",
      
      description: "La mouillette o Touche à sentir (en francés) es una pequeña tira de papel  con pH neutro, que se utiliza en la industria de la perfumería para probar aceites esenciales y perfumes.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/mouillete/";
        
      },
    },{id: "post-objetivo-cosinon-s-50mm-f-1-8",
      
        title: "Objetivo Cosinon-S 50mm f/1.8",
      
      description: "Objetivo Cosinon-S 50mm f/1.8 Un clásico versátil y asequible. Este objetivo es conocido por su excelente relación calidad-precio.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/cosinon-50mm/";
        
      },
    },{id: "post-objetivo-tamron-sp-90mm-f-2-5",
      
        title: "Objetivo Tamron SP 90mm f/2.5",
      
      description: "Hablar de objetivos legendarios es hablar del Tamron SP 90mm f/2.5 Macro (modelo 52BB), una joya óptica que combina calidad, robustez y versatilidad.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2023/tamron-sp-90mm-52BB/";
        
      },
    },{id: "post-fotografiando-eventos-musicales-con-poca-luz",
      
        title: "Fotografiando eventos musicales con poca luz",
      
      description: "Guía práctica para fotografiar conciertos y eventos musicales con poca luz. Equipo, apertura, velocidad de obturación, ISO, balance de blancos, medición, enfoque y ráfaga.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/fotografiando-musicos/";
        
      },
    },{id: "post-cámara-en-mano-por-la-sierra-de-la-culebra",
      
        title: "Cámara en mano por la Sierra de la Culebra",
      
      description: "Artículo publicado en El norte de Castilla, después del gran incendio que asoló la Sierra de la culebra en Zamora.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2022/camara-en-mano/";
        
      },
    },{id: "post-el-hayedo-de-otzarreta-un-rincón-mágico-en-bizkaia",
      
        title: "El Hayedo de Otzarreta. Un rincón mágico en Bizkaia",
      
      description: "Ubicado en el Parque Natural de Gorbeia, es uno de los bosques más icónicos de Bizkaia. Considerado uno de los bosques más bellos del mundo por National Geographic, Otzarreta destaca por sus hayas centenarias y su atmósfera mágica.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/hayedo-otzarreta/";
        
      },
    },{id: "post-fotografiando-la-triumph-bonneville",
      
        title: "Fotografiando la Triumph Bonneville",
      
      description: "A simple vista, fotografiar una moto podría parecer una tarea sencilla. Sin embargo, cuando te enfrentas a los reflejos del metal, y los detalles que desafían la nitidez, descubres que hay todo un trabajo detrás.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/fotografiando-triumph-bonneville/";
        
      },
    },{id: "post-ruta-corral-de-los-lobos-prioro-león",
      
        title: "Ruta Corral de los Lobos - Prioro (León)",
      
      description: "Esta ruta es una de las más populares y accesibles en la zona de Prioro, situada dentro del Parque Regional Montaña de Riaño y Mampodre.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/ruta-corral-de-lobos/";
        
      },
    },{id: "post-santa-cruz-de-cuerragos-desafío-al-tiempo",
      
        title: "Santa Cruz de Cuerragos. Desafío al tiempo",
      
      description: "Santa Cruz de los Cuérragos es un pequeño pueblo enclavado entre Sanabria y Carballeda, en la Sierra de la Culebra (Zamora), y muy cerca de la frontera con Portugal.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2021/santa-cruz-cuerragos/";
        
      },
    },{id: "post-objetivo-zeiss-touit-12mm-el-quot-patito-feo-quot",
      
        title: "Objetivo Zeiss Touit 12mm el &quot;Patito feo&quot;",
      
      description: "El Zeiss Touit 12mm f/2.8  Uno de mis objetivos, un gran angular diseñado específicamente para cámaras con sensor APS-C, como las series Fujifilm X y Sony E.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/zeiss-touit-12mm/";
        
      },
    },{id: "post-prioro-latido-ancestral-de-la-montaña-leonesa",
      
        title: "Prioro. Latido ancestral de la montaña leonesa",
      
      description: "Prioro es un pueblo que está a 1.120 metros de altitud, en los Picos de Europa. Ideal para hacer senderismo, como para hacer fotografías.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/prioro/";
        
      },
    },{id: "post-mi-salto-a-fujifilm-la-callejera-fuji-x100s",
      
        title: "Mi salto a Fujifilm, la callejera Fuji X100S",
      
      description: "Si algo destaca en esta cámara es su aspecto retro, su calidad de imagen y lo ideal que es para street photo.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/fuji-X100S/";
        
      },
    },{id: "post-pequeñas-carpetas-de-negativos",
      
        title: "Pequeñas carpetas de negativos",
      
      description: "Pequeñas carpetas de negativos",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/carpetas-negativos/";
        
      },
    },{id: "post-las-bardenas-reales-más-allá-de-las-tipicas-imágenes",
      
        title: "Las Bardenas Reales, más allá de las tipicas imágenes",
      
      description: "Las Bardenas Reales, un paraje semidesértico de más de 40.000 hectáreas en Navarra, España, es una maravilla natural que ha inspirado a fotógrafos, cineastas y viajeros.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2020/bardenas-reales-navarra/";
        
      },
    },{id: "post-nikon-d7000-cuando-pasé-hacia-un-equipo-semiprofesional",
      
        title: "Nikon D7000, cuando pasé hacia un equipo semiprofesional",
      
      description: "Después de unos gratos años con Olympus, en 2013 salto a las SLR de Nikon, un sensor APS-C y nuevas experiencias.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/nikon-d7000/";
        
      },
    },{id: "post-mi-cambio-a-la-olympus-e-520-una-cámara-muy-completa-para-su-coste",
      
        title: "Mi cambio a la Olympus E-520, una cámara muy completa para su coste...",
      
      description: "La Olympus E-520, fue para mi una cámara réflex ligera y ergonómica, con excelente calidad de imagen para su época, y estabilizador de imagen efectivo con buena relación calidad-precio.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/olympus-E520/";
        
      },
    },{id: "post-olympus-e-300-mi-primera-rareza-como-cámara-fotográfica",
      
        title: "Olympus E-300, mi primera rareza como cámara fotográfica",
      
      description: "La Olympus E-300, una cámara pionera en el segmento amateur que fue valorada en su día por su robustez y diseño innovador.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/olympus-e300/";
        
      },
    },{id: "post-la-vida-y-el-tiempo",
      
        title: "La Vida y el Tiempo",
      
      description: "Meros pensamientos sobre la vida y el tiempo, acompañado de una foto enternecedora de una arrantzale jubilado viendo pasar un barco hacia el puerto.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/el-tiempo-te-debilita/";
        
      },
    },{id: "post-olympus-c-5050-mis-paso-del-carrete-al-pixel",
      
        title: "Olympus C-5050, mis paso del carrete al pixel",
      
      description: "La Olympus C-5050 Zoom, marcó un momento crucial en 2002 en mi transición hacia la fotografía digital de nivel más pro con una cámara compacta.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/olympus-c5050z/";
        
      },
    },{id: "post-tarjetas-de-memoria-sd-una-pieza-pequeña-pero-importante",
      
        title: "Tarjetas de memoria SD, una pieza pequeña, pero importante",
      
      description: "Siempre he procurado adquirir las mejores tarjetas de memoria las cámaras que he tenido. Actualmente uso el formato SD y sobre las que uso voy a comentar SanDisk y Lexar.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/SD-tarjeta/";
        
      },
    },{id: "post-la-pentax-p30t-mi-quinta-cámara",
      
        title: "La Pentax P30t, mi quinta cámara",
      
      description: "La Pentax P30t es una cámara réflex de 35mm lanzada en 1990, con el Pentax-A SMC 28-80mm f/3.5-4.5",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/pentax-p30t/";
        
      },
    },{id: "post-cosina-ct-20-una-japonesa-que-compré-en-alemania",
      
        title: "Cosina CT-20, una japonesa que compré en Alemania",
      
      description: "Mi cuarta cámara, con la que entré por primera vez en automatismos, fue una Cosina CT-20 que compré en Ansberg (Alemania) en 1982.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2019/cosina-ct-20/";
        
      },
    },{id: "post-fotografiando-cementerios-arte-silencio-y-pasión-por-la-imagen",
      
        title: "Fotografiando Cementerios. Arte, silencio y pasión por la imagen",
      
      description: "Entre los lugares que me gusta fotografias se encuentran los cementerios. Estos lugares, cargados de historia y serenidad, ofrecen un escenario único para capturar el arte",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/fotografiando-cementerios/";
        
      },
    },{id: "post-la-historia-de-mi-zenit-e-una-cámara-acorazada",
      
        title: "La Historia de mi Zenit E. Una cámara acorazada",
      
      description: "Esta es la historia de una cámara curiosa, robusta y pesada, que marcó el comienzo de mi experiencia con las cámaras réflex, la Zenit E.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/zenit-e/";
        
      },
    },{id: "post-la-fotografía-del-lobo-ibérico-un-encuentro-con-el-rey-de-la-península-ibérica",
      
        title: "La fotografía del lobo ibérico, un encuentro con el rey de la Península...",
      
      description: "El lobo es, por naturaleza, un animal esquivo y muy inteligente. Las fotos que comparto hoy son el resultado de esos momentos vividos en la Sierra de la Culebra",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/fotografiando-el-lobo/";
        
      },
    },{id: "post-la-werlisa-color-la-cámara-que-marcó-una-época-en-mi-adolescencia",
      
        title: "La Werlisa Color. La cámara que marcó una época en mi adolescencia",
      
      description: "La Werlisa Color fue mi segunda cámara, y su impacto en mi vida adolescente fue enorme. Esto marcó nueva adquisición marcó un salto cualitativo en mi experiencia fotográfica.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/werlisa-color/";
        
      },
    },{id: "post-la-passacaglia-della-vita",
      
        title: "La Passacaglia della vita...",
      
      description: "También conocida como &quot;Chi vuol esser lieto sia&quot;, es una obra atribuida a Stefano Landi (1587-1639), un compositor y cantante italiano del período barroco. Esta pieza probablemente fue compuesta a principios del siglo XVII",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/passacaglia-della-vita/";
        
      },
    },{id: "post-mi-primera-cámara-kodak-instamatic-25",
      
        title: "Mi primera cámara Kodak Instamatic 25",
      
      description: "Mi primera cámara. Una cámara compacta popular lanzada en 1966 como parte de la línea Instamatic de Kodak. Fabricada entre 1966 y 1972, con una lente fija.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2018/kodak-instamatic-25/";
        
      },
    },{id: "post-melancolía-sombra-infame-que-se-posa-en-el-alma",
      
        title: "Melancolía, sombra infame que se posa en el alma",
      
      description: "Pensamientos &amp; Fotografía. Melancolía, enfermedad que marchita en vida, que enreda la soledad en los hilos del alma.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2017/melancolia/";
        
      },
    },{id: "post-fijadores-en-la-perfumería-el-ámbar-gris",
      
        title: "Fijadores en la perfumería, el Ámbar Gris",
      
      description: "Hablemos del Ámbar Gris, una secreción biliar producida por el cachalote. De forma cerosa, inflamable, tiene un color gris mate antiguamente se usaba como fijador en la alta perfumería, hoy es de un uso ocasional.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2017/fijadores-perfume-el-ambar-gris/";
        
      },
    },{id: "post-un-día-como-hoy",
      
        title: "Un día como hoy",
      
      description: "Ensayo y fotografía",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2017/un-dia-como-hoy/";
        
      },
    },{id: "post-marketing-olfativo",
      
        title: "Marketing Olfativo",
      
      description: "Breve introducción al marketing olfativo",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2014/marketing-olfativo/";
        
      },
    },{id: "post-la-colmena",
      
        title: "La Colmena",
      
      description: "La vida en La Colmena",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2014/la-colmena/";
        
      },
    },{id: "post-litostown",
      
        title: "Litostown",
      
      description: "Litos and the four seasons",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2013/litostown/";
        
      },
    },{id: "post-familias-olfativas-en-el-perfume",
      
        title: "Familias olfativas en el perfume",
      
      description: "Conoce las principales familias olfativas. En este artículo abordaré las seis más importantes, cada una con sus respectivas subfamilias.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2011/las-familias-olfativas/";
        
      },
    },{id: "post-tipología-del-perfume",
      
        title: "Tipología del perfume",
      
      description: "El concepto del perfume es muy amplio por lo que abarca desde productos para el cuerpo como perfumadores del ambiente. En este artículo explico un pequeño detalle sobre la composición principal de un perfume.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2011/tipologia-del-perfume/";
        
      },
    },{id: "post-principios-del-perfume-las-notas-olfativas",
      
        title: "Principios del Perfume, las notas olfativas",
      
      description: "Seguramente te suene o has oído hablar de las notas olfativas. Si tienes dudas a qué se refiere, este pequeño artículo te lo va a enseñar. Una introducción al mundo del perfume.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2011/las-notas-olfativas/";
        
      },
    },{id: "news-el-hayedo-de-otzarreta-un-rincón-mágico-en-bizkaia",
          title: 'El Hayedo de Otzarreta. Un rincón mágico en Bizkaia',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_1/";
            },},{id: "news-oporto-una-ciudad-para-descubrir-con-tu-cámara",
          title: 'Oporto. Una ciudad para descubrir con tu cámara',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-el-laborioso-trabajo-de-editar-y-clasificar-fotografías",
          title: 'El laborioso trabajo de editar y clasificar fotografías.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_3/";
            },},{id: "projects-pig-noise",
          title: 'Pig Noise',
          description: "Agosto de 2015 - Sesión de 10 fotografías, en escenario",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_project/";
            },},{id: "projects-saray-muerciego",
          title: 'Saray Muerciego',
          description: "Agosto de 2013 - Sesión de 6 fotografías, en escenario",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11_project/";
            },},{id: "projects-varios-artistas",
          title: 'Varios Artistas',
          description: "Otros artistas y grupos fotografiados entre los años 2013-2017",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_project/";
            },},{id: "projects-donde-habita-la-esencia-libro",
          title: 'Donde habita la esencia (Libro)',
          description: "El potencial del marketing sensorial aplicado a la aromatización. Este libro descubre el mundo del perfume y la aromatización de espacios desde una perspectiva que une ciencia, creatividad y conocimiento.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/13_project/";
            },},{id: "projects-mesa-de-luz-para-digitalizar-negativos-y-diapositivas",
          title: 'Mesa de luz para digitalizar negativos y diapositivas',
          description: "Mesa de luz para digitalizar negativos",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-por-donde-tú-vas-yo-vuelvo-libro",
          title: 'Por donde tú vas, yo vuelvo (Libro)',
          description: "Un proyecto personal sin terminar que está encaminado a convertirse en un libro. Un cuaderno de campo de montes, rutas de la zona más oriental de la Sierra de la Culebra",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-memoria-y-motivos-libro",
          title: 'Memoria y Motivos (Libro)',
          description: "Memoria y Motivos es el resumen de algunos de los pensamientos que todo ser humano antes o después en su vida se suele hacer",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-exposición-fotográfica-fotos-antiguas-2015",
          title: 'Exposición Fotográfica - Fotos antiguas 2015',
          description: "Una pausa para la nostalgia. Exposición de fotos antiguas realizada en el Ayuntamiento de Litos (Zamora), en 2015.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-escudo-del-ayuntamiento-de-litos",
          title: 'Escudo del Ayuntamiento de Litos',
          description: "El boceto del escudo que diseñé para el Ayuntamiento de Litos refleja fielmente la identidad del pueblo. A través de elementos como la montaña, el lobo, el arroyo Castrón y las encinas, se rinde homenaje a su cultura, tradiciones y espíritu comunitario",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-grupo-radar",
          title: 'Grupo Radar',
          description: "Agosto de 2013 - Sesión de 12 fotografías",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-soraya-arnelas",
          title: 'Soraya Arnelas',
          description: "Agosto de 2015 - Sesión de 12 fotografías, en escenario",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-con-mora",
          title: 'Con Mora',
          description: "Agosto de 2015 - Sesión de 10 fotografías, en escenario",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-nuria-martinez",
          title: 'Nuria Martinez',
          description: "Agosto de 2013 -Sesión de 10 fotografías, en escenario",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/pedrouribarri.bsky.social", "_blank");
        },
      },{
        id: 'social-instagram',
        title: 'Instagram',
        section: 'Socials',
        handler: () => {
          window.open("https://instagram.com/kuribarri", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/barripedrouribarri", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://pedrouribarri.com/sobre/", "_blank");
        },
      },{
        id: 'social-wikilock',
        title: 'Wikilock',
        section: 'Socials',
        handler: () => {
          window.open("https://es.wikiloc.com/wikiloc/user.do?id=4230607", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
