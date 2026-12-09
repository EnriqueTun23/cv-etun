import type { Route } from "./+types/home";
import { LandingPage } from "../pages/landingPage/landingPage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Enrique Tun | Desarrollador Full Stack" },
    {
      name: "description",
      content:
        "Portafolio de Enrique de Jesus Tun Xix. Desarrollo web y móvil, proyectos y experiencia creando soluciones digitales centradas en las personas.",
    },
  ];
}

export default function Home() {
  return <LandingPage />;
}
