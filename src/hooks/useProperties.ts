import { useQuery } from "@tanstack/react-query";
import { fetchProperties, CBFProperty } from "@/lib/cbf";

const FALLBACK_PROPERTIES: CBFProperty[] = [
  {
    id: "fallback-1",
    nombre: "Residencia Contemporánea Valle Escondido",
    descripcion: "Espectacular residencia minimalista en el fraccionamiento más seguro y exclusivo de Atizapán. Acabados de mármol importado, paneles solares, techos de doble altura, espectacular jardín plano de 300m² y cocina gourmet de autor totalmente equipada.",
    tipo: "casa",
    precio: 28500000,
    area: 850,
    habitaciones: 4,
    banios: 5,
    estacionamientos: 6,
    direccion: "Prado Largo",
    colonia: "Hacienda de Valle Escondido",
    id_tipo_accion: 1, // Venta
    latitud: 19.5448,
    longitud: -99.2882,
    imagenes_propiedades: [{ image_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop" }]
  },
  {
    id: "fallback-2",
    nombre: "Sayavedra Forest Mansion",
    descripcion: "Diseño contemporáneo de autor integrado perfectamente con la naturaleza de Sayavedra. Vistas panorámicas boscosas, terraza calefactable con asador integrado, cava subterránea y seguridad integral con caseta de control las 24 horas.",
    tipo: "casa",
    precio: 19800000,
    area: 720,
    habitaciones: 3,
    banios: 4,
    estacionamientos: 4,
    direccion: "Condado de Sayavedra",
    colonia: "Condado de Sayavedra",
    id_tipo_accion: 1, // Venta
    latitud: 19.5583,
    longitud: -99.3005,
    imagenes_propiedades: [{ image_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop" }]
  },
  {
    id: "fallback-3",
    nombre: "Villa Chiluca Golf Premium",
    descripcion: "Residencia frente al green con acceso directo al campo de golf de Chiluca. Amplia sala con chimenea, alberca interior climatizada con jacuzzi, paneles solares, acabados en madera de nogal y bar de diseño.",
    tipo: "casa",
    precio: 24500000,
    area: 650,
    habitaciones: 4,
    banios: 4,
    estacionamientos: 4,
    direccion: "Club de Golf Chiluca",
    colonia: "Chiluca",
    id_tipo_accion: 1, // Venta
    latitud: 19.5401,
    longitud: -99.2789,
    imagenes_propiedades: [{ image_url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=800&auto=format&fit=crop" }]
  },
  {
    id: "fallback-4",
    nombre: "Penthouse de Autor Prado Largo",
    descripcion: "Exclusivo departamento en dos niveles con vistas espectaculares de la Zona Esmeralda. Acabados premium, terraza de 80m², cocina abierta italiana y seguridad privada las 24 horas.",
    tipo: "departamento",
    precio: 12500000,
    area: 420,
    habitaciones: 3,
    banios: 3,
    estacionamientos: 3,
    direccion: "Prado Largo",
    colonia: "Zona Esmeralda",
    id_tipo_accion: 1, // Venta
    latitud: 19.5342,
    longitud: -99.2815,
    imagenes_propiedades: [{ image_url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=800&auto=format&fit=crop" }]
  },
  {
    id: "fallback-5",
    nombre: "Sayavedra Luxury Rent",
    descripcion: "Hermosa residencia en renta completamente amueblada y decorada con el mejor gusto. Cuenta con bar, salón de juegos, amplia cocina y terraza techada para eventos sociales.",
    tipo: "casa",
    precio: 85000,
    area: 580,
    habitaciones: 3,
    banios: 3,
    estacionamientos: 4,
    direccion: "Sayavedra",
    colonia: "Condado de Sayavedra",
    id_tipo_accion: 2, // Renta
    latitud: 19.5601,
    longitud: -99.2985,
    imagenes_propiedades: [{ image_url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop" }]
  }
];

export function useProperties(params?: {
  limit?: number;
  offset?: number;
  tipo?: string;
  id_tipo_accion?: number;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["properties", params],
    queryFn: () => fetchProperties(params),
    staleTime: 2 * 60 * 1000,
    retry: false,
  });

  const apiProperties = (data?.data ?? []) as CBFProperty[];
  
  // If API returns no properties, fall back to our beautiful hardcoded properties
  const properties = apiProperties.length > 0 ? apiProperties : FALLBACK_PROPERTIES;

  return {
    properties: properties as CBFProperty[],
    pagination: data?.pagination || { limit: params?.limit || 10, offset: params?.offset || 0, total: properties.length },
    isLoading,
    error,
  };
}
