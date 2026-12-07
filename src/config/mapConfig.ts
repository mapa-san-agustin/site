/**
 * Configuración del mapa interactivo de San Agustín Inteligente.
 *
 * INSTRUCCIONES PARA INSERTAR EL MAPA DE uMap:
 * 1. Abre tu mapa en uMap (https://umap.openstreetmap.fr/).
 * 2. Haz clic en el icono de "Compartir" y copia la URL de inserción (atributo `src` del iframe).
 * 3. Pega esa URL dentro de las comillas de `UMAP_EMBED_URL`.
 *
 * Mientras `UMAP_EMBED_URL` permanezca vacía (""), el portal mostrará automáticamente
 * el mapa demostrativo de OpenStreetMap centrado en San Agustín, Usulután, El Salvador,
 * junto con un aviso de vista preliminar.
 */
export const UMAP_EMBED_URL =
  'https://umap.hotosm.org/es/map/san-agustin-mapa-digital_8976?scaleControl=false&miniMap=false&scrollWheelZoom=false&zoomControl=true&editMode=disabled&moreControl=true&searchControl=null&tilelayersControl=null&embedControl=null&datalayersControl=true&onLoadPanel=none&captionBar=false&captionMenus=true#16/13.431598988/-88.593200281';

/**
 * Coordenadas de referencia del casco urbano del distrito de San Agustín, Usulután Oeste, El Salvador.
 */
export const SAN_AGUSTIN_COORDINATES = {
  latitude: 13.431598988046156,
  longitude: -88.59320028119797,
  label: '13.431599° N, -88.593200° O',
} as const;

/**
 * Mapa demostrativo oficial de OpenStreetMap centrado en San Agustín, Usulután.
 */
export const OPENSTREETMAP_DEMO_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=-88.6040%2C13.4190%2C-88.5620%2C13.4480&layer=mapnik&marker=13.4333%2C-88.5833';

export function getActiveMapConfig() {
  const customUrl = UMAP_EMBED_URL.trim();
  const isCustomUmap = customUrl.length > 0;

  return {
    embedUrl: isCustomUmap ? customUrl : OPENSTREETMAP_DEMO_URL,
    isPreviewMode: !isCustomUmap,
    sourceLabel: isCustomUmap ? 'Mapa comunitario en uMap' : 'Vista preliminar · OpenStreetMap',
  };
}
