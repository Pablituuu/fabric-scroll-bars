# Fabric Scroll Bar

Un sistema de scroll bars personalizado para Fabric.js que simula el comportamiento nativo de scroll de un div, con scroll bars horizontales y verticales que se mantienen siempre visibles y accesibles.

## 🚀 Características

- **Scroll Bars Dinámicas**: Aparecen automáticamente cuando el contenido excede los límites del canvas
- **Compensación Inteligente**: Las scroll bars se mantienen fijas en sus posiciones correctas durante el scroll
- **Interactividad Completa**: Arrastra las scroll bars para navegar por el contenido
- **Wheel Support**: Soporte completo para scroll con rueda del mouse (horizontal y vertical)
- **Z-Index Automático**: Las scroll bars siempre se mantienen encima de otros objetos
- **Estilo Personalizable**: Scroll bars semi-transparentes con bordes definidos

## 🛠️ Tecnologías

- **React** - Framework de UI
- **TypeScript** - Tipado estático
- **Fabric.js** - Manipulación de canvas
- **Vite** - Build tool y dev server

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/fabric-scroll-bar.git

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
```

## 🎯 Uso

### Componente Principal

```tsx
import FabricCanvas from "./components/FabricCanvas";

function App() {
  return (
    <div className="App">
      <FabricCanvas width={800} height={600} />
    </div>
  );
}
```

### Controles Disponibles

- **Ancho/Alto**: Define las dimensiones del rectángulo
- **Posición X/Y**: Especifica la posición exacta del objeto
- **Agregar Rectángulo**: Crea un nuevo rectángulo con las dimensiones especificadas
- **Eliminar Seleccionado**: Borra el objeto actualmente seleccionado

### Scroll Bars

- **Horizontal**: Aparece en la parte inferior cuando el contenido excede el ancho del canvas
- **Vertical**: Aparece en el lado derecho cuando el contenido excede la altura del canvas
- **Compensación**: Se mantienen fijas en sus posiciones durante el scroll del eje opuesto

## 🎨 Personalización

### Estilo de Scroll Bars

```typescript
// En ScrollBarHorizontal.ts y ScrollBarVertical.ts
{
  fill: "rgba(255, 255, 255, 0.5)", // Fondo semi-transparente
  stroke: "#000000", // Borde negro
  strokeWidth: 2, // Grosor del borde
  rx: 10, // Esquinas redondeadas
  ry: 10
}
```

### Configuración del Canvas

```typescript
const canvas = new FabricCustomCanvas(element, {
  width: 800,
  height: 600,
  backgroundColor: "#f0f0f0",
});
```

## 🏗️ Arquitectura

```
src/
├── components/
│   ├── FabricCanvas.tsx          # Componente React principal
│   └── App.tsx                   # Componente raíz
├── classes/
│   ├── FabricCustomCanvas.ts     # Canvas personalizado de Fabric.js
│   ├── ScrollBarHorizontal.ts    # Scroll bar horizontal
│   └── ScrollBarVertical.ts      # Scroll bar vertical
└── events/
    ├── index.ts                  # Coordinador de eventos
    └── custom-events/
        └── add-custom-event.ts   # Lógica de scroll bars
```

## 🔧 API

### FabricCustomCanvas

Extiende `fabric.Canvas` con funcionalidades de scroll:

```typescript
interface FabricCustomCanvasOptions extends Partial<CanvasOptions> {
  width?: number;
  height?: number;
  backgroundColor?: string;
  setScrollLeft?: (value: number) => void;
}
```

### ScrollBar Classes

```typescript
interface ScrollBarHorizontalProps extends Partial<RectProps> {
  initialTop: number;
}

interface ScrollBarVerticalProps extends Partial<RectProps> {
  initialLeft: number;
}
```

## 🎮 Eventos

- `object:added` - Actualiza visibilidad de scroll bars
- `object:removed` - Actualiza visibilidad de scroll bars
- `object:modified` - Recalcula posiciones de scroll bars
- `mouse:wheel` - Maneja scroll con rueda del mouse

## 🚀 Funcionalidades Avanzadas

### Scroll Automático

Cuando el scroll excede el objeto más alejado, automáticamente ajusta la posición para mantener una distancia de 10px.

### Compensación de Posición

- **Scroll Horizontal**: La scroll bar vertical se mantiene fija al lado derecho
- **Scroll Vertical**: La scroll bar horizontal se mantiene fija en la parte inferior

### Límites de Movimiento

Las scroll bars tienen límites de seguridad para prevenir movimientos fuera del canvas.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [Fabric.js](https://fabricjs.com/) - Biblioteca de manipulación de canvas
- [React](https://reactjs.org/) - Framework de UI
- [Vite](https://vitejs.dev/) - Build tool moderno
# fabric-scroll-bars
