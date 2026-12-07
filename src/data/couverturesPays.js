import japon from '../assets/couvertures/JPN.webp'
import algerie from '../assets/couvertures/DZA.webp'
import france from '../assets/couvertures/FRA.webp'
import italie from '../assets/couvertures/ITA.webp'
import suisse from '../assets/couvertures/CHE.webp'
import norvege from '../assets/couvertures/NOR.webp'
import photosCommons from './photosCommons.json'

const partageIdentique = {
  licence: 'CC BY-SA 4.0',
  lienLicence: 'https://creativecommons.org/licenses/by-sa/4.0/',
}

export const couverturesPays = {
  ...photosCommons,
  JPN: {
    image: japon,
    alt: 'La pagode rouge Chūreitō surplombe la ville, avec le mont Fuji enneigé à l’arrière-plan.',
    legende: 'Mont Fuji et pagode Chūreitō, Fujiyoshida',
    auteur: 'Stjepko Krehula',
    source: 'https://commons.wikimedia.org/wiki/File:Chureito_Pagoda_and_Mount_Fuji_2023-03-07.jpg',
    licence: 'CC BY 4.0',
    lienLicence: 'https://creativecommons.org/licenses/by/4.0/',
  },
  DZA: {
    image: algerie,
    alt: 'Les toits d’Alger descendent vers le port et la baie, sous un ciel bleu.',
    legende: 'La baie d’Alger depuis la Casbah',
    auteur: 'MohAdm',
    source: 'https://commons.wikimedia.org/wiki/File:Algiers_view_from_Casbah.jpg',
    ...partageIdentique,
  },
  FRA: {
    image: france,
    alt: 'La tour Eiffel se détache au-dessus des arbres, sur les quais de la Seine.',
    legende: 'La tour Eiffel depuis la Seine, Paris',
    auteur: 'Udit Kapoor',
    source: 'https://commons.wikimedia.org/wiki/File:Eiffel_Tower_from_Seine_river.jpg',
    ...partageIdentique,
  },
  ITA: {
    image: italie,
    alt: 'Les arcades de pierre du Colisée sous un ciel bleu.',
    legende: 'Le Colisée, Rome',
    auteur: 'Nicholas Hartmann',
    source: 'https://commons.wikimedia.org/wiki/File:Rome_Colosseum_exterior_panorama.jpg',
    ...partageIdentique,
  },
  CHE: {
    image: suisse,
    alt: 'Le Cervin enneigé au loin, derrière le lac du Riffelsee et un pré de linaigrettes.',
    legende: 'Le Cervin depuis le Riffelsee, près de Zermatt',
    auteur: 'Docter73',
    source: 'https://commons.wikimedia.org/wiki/File:Matterhorn_Riffelsee.jpg',
    licence: 'Domaine public',
    lienLicence: 'https://commons.wikimedia.org/wiki/File:Matterhorn_Riffelsee.jpg#Licensing',
  },
  NOR: {
    image: norvege,
    alt: 'Des bateaux traversent le fjord entre des versants escarpés, au-dessus du village de Geiranger.',
    legende: 'Le fjord de Geiranger depuis Flydalsjuvet',
    auteur: 'Guillaume Baviere',
    source: 'https://commons.wikimedia.org/wiki/File:Geiranger_2011-07-12_03.jpg',
    licence: 'CC BY 2.0',
    lienLicence: 'https://creativecommons.org/licenses/by/2.0/',
  },
}

export function variantesPhoto(photo) {
  if (!photo.miniature) return undefined
  return `${photo.miniature} ${photo.largeurMiniature}w, ${photo.image} ${photo.largeurImage}w`
}
