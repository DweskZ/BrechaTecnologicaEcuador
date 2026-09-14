# Identidad visual institucional tecnológica

## Objetivo

Alinear el dashboard de Analítica Ecuador con su carácter de proyecto de tesis sobre brecha digital. La interfaz debe percibirse académica, confiable, tecnológica y vinculada visualmente con Ecuador, sin parecer una plantilla genérica.

## Dirección aprobada

Se adopta la dirección **Institucional tecnológica**. La interfaz conservará una estructura sobria de dashboard y derivará su identidad de los colores del logo.

La experiencia debe priorizar la lectura prolongada de indicadores, gráficos y resultados de investigación. Los elementos decorativos serán discretos y tendrán una función clara: orientar, jerarquizar o reforzar la identidad.

## Sistema cromático

- **Azul marino profundo:** color dominante de la navbar y de encabezados de alto nivel. Comunica rigor académico, confianza y tecnología.
- **Azul tecnológico:** color principal de interacción, enlaces, estados activos y series destacadas.
- **Amarillo ecuatoriano:** acento de progreso, selección y detalles de identidad. No se utilizará como fondo dominante de contenido.
- **Rojo ecuatoriano:** reservado para brechas, alertas, resultados negativos y énfasis crítico.
- **Verde:** reservado para mejoras, resultados positivos o indicadores favorables.
- **Fondos claros azulados:** superficies de lectura para mantener contraste y reducir fatiga visual.

Se eliminarán los violetas actuales porque no pertenecen al logo ni aportan significado al proyecto.

## Navbar

La navbar utilizará azul marino derivado del logo. El bloque de marca incluirá el logo, el nombre del proyecto y el subtítulo de investigación con una jerarquía clara.

El elemento activo combinará azul tecnológico y un indicador amarillo fino. Los estados hover y focus serán visibles, pero sobrios. Los iconos mantendrán un estilo lineal y coherente con análisis de datos.

La navegación móvil conservará la identidad cromática y permitirá desplazamiento horizontal sin perder legibilidad.

## Componentes y datos

Los botones primarios, enlaces y selecciones usarán azul tecnológico. El amarillo se empleará en pequeños bordes, marcadores o cifras relevantes. El rojo no se usará como simple decoración para evitar confundirlo con resultados negativos.

Las tarjetas KPI tendrán jerarquía mediante bordes superiores o indicadores laterales, sin depender de sombras genéricas. Los gráficos mantendrán una paleta semántica consistente entre páginas: acceso y valores nacionales en azul; brechas y desventajas en rojo; mejoras en verde; comparación secundaria en gris azulado.

## Tipografía y atmósfera

La interfaz seguirá siendo sobria y legible, apropiada para una tesis. Se reforzará la personalidad mediante una tipografía de títulos con presencia institucional y una tipografía de cuerpo optimizada para datos, siempre con alternativas locales para no depender de una conexión externa.

Los fondos podrán incluir detalles geométricos muy sutiles inspirados en redes, conectividad o cartografía, sin interferir con tablas y gráficos.

## Accesibilidad y comportamiento

- Mantener contraste WCAG AA en texto e interacción.
- Usar estados `focus-visible` derivados del azul y amarillo de marca.
- Respetar `prefers-reduced-motion`.
- Evitar `transition: all`; declarar únicamente las propiedades animadas.
- Mantener objetivos táctiles legibles y navegación por teclado.
- Definir `theme-color` para que el navegador coincida con la identidad visual.

## Alcance de implementación

La primera implementación actualizará los tokens de tema, estilos globales, navbar, selector de idioma, estados activos y metadatos de color. También normalizará los colores semánticos utilizados por los componentes existentes. No cambiará rutas, datos, lógica de negocio ni estructura funcional del dashboard.

## Verificación

La implementación se validará mediante compilación del frontend, pruebas existentes y revisión visual en escritorio y viewport móvil. Se comprobará especialmente la legibilidad de la navbar, la consistencia de estados activos y el uso semántico de amarillo y rojo.
