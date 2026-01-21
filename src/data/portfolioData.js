import pf1 from "../assets/images/pf1.jpg"
import pf2 from "../assets/images/pf2.jpg"
import pf3 from "../assets/images/pf3.jpg"
import keav from "../assets/images/keav.jpg"

export const categories = [
  { value: "all", label: "Todo" },
  { value: "retouching", label: "Retoque" },
  { value: "design", label: "Diseño" },
  { value: "branding", label: "Branding" },
];

export const portfolioItems = [
  {
    id: "1",
    title: "Editorial Beauty",
    description: "Retoque de alta gama para editorial de belleza.",
    category: "retouching",
    client: "Vogue",
    year: "2024",
    image: pf1,
  },
  {
    id: "2",
    title: "Identidad Visual",
    description: "Diseño de marca completo para startup creativa.",
    category: "branding",
    client: "Studio X",
    year: "2023",
    image: keav,
  },
  {
    id: "3",
    title: "Campaña Digital",
    description: "Diseño gráfico para campaña digital.",
    category: "design",
    client: "Agency Pro",
    year: "2024",
    image: pf3,
  },
];
