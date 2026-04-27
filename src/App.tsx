import React, { useState } from 'react';
import { Globe, MapPin, Clock, Users, ShieldCheck, Camera, Sun, Car, Calendar, ArrowRight, Droplets, Gift, Map, CheckCircle2, Moon, CreditCard } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

// ==========================================
// 1. DICIONÁRIO DE TRADUÇÕES (IDIOMAS)
// Adicionei os textos para o novo sistema de "Monte seu Roteiro"
// ==========================================
const translations = {
  pt: {
    header_title: "UNCOVERING RIO - Experiências Turísticas",
    hero_title: "Crie o Roteiro dos Seus Sonhos no Rio",
    hero_subtitle: "Sua guia privativa e tradutora. Selecione os locais que deseja visitar e montaremos uma experiência segura e exclusiva sob medida para você.",
    
    // Textos das Imagens de Qualidade
    exc_title1: "Transporte Privativo",
    exc_desc1: "Carro confortável e seguro só para você e seu grupo.",
    exc_title2: "Segurança em 1º Lugar",
    exc_desc2: "Roteiros pensados para acontecerem durante o dia com total tranquilidade.",
    exc_title3: "Multilíngue",
    exc_desc3: "Comunicação fluida em Inglês, Francês e Espanhol (Português nativo).",

    // Comodidades
    included_title: "Incluso em Nossa Experiência",
    inc_stress_free: "Logística 100% Planejada",
    inc_water: "Água a bordo",
    inc_polaroid: "Registros Fotográficos",
    inc_gift: "Brinde Local Personalizado",
    inc_repellent: "Repelente e Protetor Solar",

    // Categorias de Passeio
    day_tours: "Magia à Luz do Sol ☀️",
    day_tours_desc: "Sinta a energia vibrante do Rio: cartões-postais inesquecíveis, maravilhas naturais e nossa rica cultura, tudo com conforto e exclusividade.",
    night_tours: "A Alma da Noite Carioca 🌙",
    night_tours_desc: "Mergulhe no ritmo que faz a cidade pulsar: samba autêntico, boemia, bares badalados e a alegria única da nossa noite.",

    // Interface do "Carrinho"
    add_btn: "Adicionar",
    added_btn: "Selecionado",
    summary_title: "Seu Roteiro",
    summary_hours: "Horas Estimadas",
    summary_total: "Investimento (Guia)",
    btn_finalize: "Revisar e Reservar",
    btn_paypal: "Pagar com PayPal",
    
    // Alertas e Textos Finais
    long_tour_alert: "💡 Roteiros acima de 8 horas serão divididos em 2 ou mais dias para o seu conforto.",
    checkout_title: "Resumo da sua Reserva",
    people_count: "Número de Pessoas (Máx 4)",
    send_whatsapp: "Enviar para Andressa no WhatsApp",
    disclaimer: "* O valor cobre exclusivamente as horas de serviço da guia privativa bilíngue. Ingressos, alimentação e custos do carro/Uber serão combinados à parte."
  },
  en: {
    header_title: "UNCOVERING RIO - Tourist Experiences",
    hero_title: "Create Your Dream Itinerary in Rio",
    hero_subtitle: "Your private guide and translator. Select the places you want to visit and we will build a tailored, safe, and exclusive experience for you.",
    
    // Textos das Imagens de Qualidade
    exc_title1: "Private Transport",
    exc_desc1: "Comfortable and safe car just for you and your group.",
    exc_title2: "Safety First",
    exc_desc2: "Itineraries designed to take place during the day with total peace of mind.",
    exc_title3: "Multilingual",
    exc_desc3: "Fluent communication in English, French, and Spanish (Native Portuguese).",

    included_title: "Included in Our Experience",
    inc_stress_free: "100% Planned Logistics",
    inc_water: "Water on board",
    inc_polaroid: "Photography Assistance",
    inc_gift: "Personalized Local Gift",
    inc_repellent: "Sun & Mosquito Repellent",
    day_tours: "Daytime Magic ☀️",
    day_tours_desc: "Feel the vibrant energy of Rio: unforgettable postcards, natural wonders, and our rich culture, all with comfort and exclusivity.",
    night_tours: "The Soul of Rio's Night 🌙",
    night_tours_desc: "Dive into the rhythm that makes the city pulse: authentic samba, bohemia, trendy bars, and the unique joy of our night.",
    add_btn: "Add",
    added_btn: "Selected",
    summary_title: "Your Itinerary",
    summary_hours: "Estimated Hours",
    summary_total: "Investment (Guide)",
    btn_finalize: "Review & Book",
    btn_paypal: "Pay with PayPal",
    long_tour_alert: "💡 Itineraries over 8 hours will be split into 2 or more days for your comfort.",
    checkout_title: "Booking Summary",
    people_count: "Number of People (Max 4)",
    send_whatsapp: "Send to Andressa on WhatsApp",
    disclaimer: "* The amount covers exclusively the bilingual private guide's service hours. Tickets, food, and car/Uber costs will be arranged separately."
  },
  fr: {
    header_title: "UNCOVERING RIO - Expériences Touristiques",
    hero_title: "Créez l'Itinéraire de vos Rêves à Rio",
    hero_subtitle: "Votre guide privé et traductrice. Sélectionnez les lieux que vous souhaitez visiter pour une expérience sur mesure et sécurisée.",
    
    // Textos das Imagens de Qualidade
    exc_title1: "Transport Privé",
    exc_desc1: "Voiture confortable et sûre uniquement pour votre groupe.",
    exc_title2: "La Sécurité Avant Tout",
    exc_desc2: "Itinéraires conçus pour se dérouler en journée en toute sérénité.",
    exc_title3: "Multilingue",
    exc_desc3: "Communication fluide en anglais, français et espagnol (Portugais natif).",

    included_title: "Inclus dans Notre Expérience",
    inc_stress_free: "Logistique 100% Planifiée",
    inc_water: "Eau à bord",
    inc_polaroid: "Assistance Photographique",
    inc_gift: "Cadeau Local",
    inc_repellent: "Répulsif et Crème Solaire",
    day_tours: "Magie du Jour ☀️",
    day_tours_desc: "Ressentez l'énergie vibrante de Rio : cartes postales inoubliables, merveilles naturelles et culture riche, le tout dans le confort.",
    night_tours: "L'Âme de la Nuit Carioca 🌙",
    night_tours_desc: "Plongez dans le rythme de la ville : samba authentique, bohème, bars branchés et la joie unique de notre nuit.",
    add_btn: "Ajouter",
    added_btn: "Sélectionné",
    summary_title: "Votre Itinéraire",
    summary_hours: "Heures Estimées",
    summary_total: "Investissement (Guide)",
    btn_finalize: "Revoir et Réserver",
    btn_paypal: "Payer avec PayPal",
    long_tour_alert: "💡 Les itinéraires de plus de 8 heures seront répartis sur 2 jours ou plus pour votre confort.",
    checkout_title: "Résumé de la Réservation",
    people_count: "Nombre de Personnes (Max 4)",
    send_whatsapp: "Envoyer à Andressa sur WhatsApp",
    disclaimer: "* Le montant couvre exclusivement les heures de service du guide privé bilingue. Les billets, la nourriture et les frais de transport (voiture/Uber) seront organisés séparément."
  },
  es: {
    header_title: "UNCOVERING RIO - Experiencias Turísticas",
    hero_title: "Crea el Itinerario de tus Sueños en Río",
    hero_subtitle: "Tu guía privada y traductora. Selecciona los lugares que deseas visitar y armaremos una experiencia a medida, segura y exclusiva.",
    
    // Textos das Imagens de Qualidade
    exc_title1: "Transporte Privado",
    exc_desc1: "Coche cómodo y seguro solo para ti y tu grupo.",
    exc_title2: "Seguridad Primero",
    exc_desc2: "Itinerarios pensados para realizarse de día con total tranquilidad.",
    exc_title3: "Multilingüe",
    exc_desc3: "Comunicación fluida en inglés, francés y español (Portugués nativo).",

    included_title: "Incluido en Nuestra Experiencia",
    inc_stress_free: "Logística 100% Planificada",
    inc_water: "Agua a bordo",
    inc_polaroid: "Asistencia Fotográfica",
    inc_gift: "Regalo Local Personalizado",
    inc_repellent: "Repelente y Protector Solar",
    day_tours: "Magia a la Luz del Sol ☀️",
    day_tours_desc: "Siente la vibrante energía de Río: postales inolvidables, maravillas naturales y nuestra rica cultura, con confort y exclusividad.",
    night_tours: "El Alma de la Noche Carioca 🌙",
    night_tours_desc: "Sumérgete en el ritmo de la ciudad: samba auténtica, bohemia, bares de moda y la alegría única de nuestra noche.",
    add_btn: "Agregar",
    added_btn: "Seleccionado",
    summary_title: "Tu Itinerario",
    summary_hours: "Horas Estimadas",
    summary_total: "Inversión (Guía)",
    btn_finalize: "Revisar y Reservar",
    btn_paypal: "Pagar con PayPal",
    long_tour_alert: "💡 Los itinerarios de más de 8 horas se dividirán en 2 o más días para tu comodidad.",
    checkout_title: "Resumen de Reserva",
    people_count: "Número de Personas (Máx 4)",
    send_whatsapp: "Enviar a Andressa por WhatsApp",
    disclaimer: "* El monto cubre exclusivamente las horas de servicio de la guía privada bilingüe. Entradas, comida y costos de transporte (coche/Uber) se organizarán por separado."
  }
};

// ==========================================
// 2. BANCO DE DADOS DOS PASSEIOS (COM TEMPO EM HORAS E DIAS DE FUNCIONAMENTO)
// Adicionamos os dias de funcionamento (days) e atualizamos a Sapucaí
// ==========================================
const placesData = [
  // --- PASSEIOS DE DIA ---
  {
    id: "cristo", category: "day", hours: 3,
    title: { pt: "Cristo Redentor", en: "Christ the Redeemer", fr: "Christ Rédempteur", es: "Cristo Redentor" },
    desc: { pt: "Uma das 7 maravilhas do mundo com vista panorâmica.", en: "One of the 7 wonders of the world with panoramic views.", fr: "L'une des 7 merveilles du monde avec vue panoramique.", es: "Una de las 7 maravillas del mundo con vista panorámica." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pao", category: "day", hours: 3,
    title: { pt: "Pão de Açúcar", en: "Sugarloaf Mountain", fr: "Pain de Sucre", es: "Pan de Azúcar" },
    desc: { pt: "Passeio clássico de bondinho e vistas deslumbrantes.", en: "Classic cable car ride and stunning views.", fr: "Balade classique en téléphérique et vues imprenables.", es: "Clásico paseo en teleférico y vistas impresionantes." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "centro", category: "day", hours: 2,
    title: { pt: "Centro Histórico & Praça XV", en: "Historical Center & Praça XV", fr: "Centre Historique & Praça XV", es: "Centro Histórico y Praça XV" },
    desc: { pt: "A história do Brasil Império caminhando pelo centro.", en: "The history of the Brazilian Empire walking through the center.", fr: "L'histoire de l'Empire brésilien en se promenant dans le centre.", es: "La historia del Brasil Imperio caminando por el centro." },
    days: { pt: "Segunda a Sexta", en: "Monday to Friday", fr: "Lundi au Vendredi", es: "Lunes a Viernes" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "selaron", category: "day", hours: 1,
    title: { pt: "Escadaria Selarón & Lapa (Dia)", en: "Selarón Steps & Lapa (Day)", fr: "Escalier Selarón & Lapa (Jour)", es: "Escalera Selarón y Lapa (Día)" },
    desc: { pt: "O mosaico mais famoso do mundo para fotos incrívels.", en: "The most famous mosaic in the world for amazing photos.", fr: "La mosaïque la plus célèbre au monde pour des photos incroyables.", es: "El mosaico más famoso del mundo para fotos increíbles." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1552554746-d82c4cc31230?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "jardim", category: "day", hours: 2,
    title: { pt: "Jardim Botânico ou Parque Lage", en: "Botanical Garden or Parque Lage", fr: "Jardin Botanique ou Parque Lage", es: "Jardín Botánico o Parque Lage" },
    desc: { pt: "Caminhada relaxante na natureza exuberante do Rio.", en: "Relaxing walk in the lush nature of Rio.", fr: "Promenade relaxante dans la nature luxuriante de Rio.", es: "Paseo relajante en la exuberante naturaleza de Río." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1511181827495-2ebcd538fc17?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "praias", category: "day", hours: 2,
    title: { pt: "Orla de Copacabana, Leme e Ipanema", en: "Copacabana, Leme & Ipanema Beaches", fr: "Plages de Copacabana, Leme & Ipanema", es: "Playas de Copacabana, Leme e Ipanema" },
    desc: { pt: "Caminhada na orla mais famosa do Brasil com água de coco.", en: "Walk on the most famous coastline in Brazil with coconut water.", fr: "Promenade sur le littoral le plus célèbre du Brésil avec de l'eau de coco.", es: "Paseo por la costa más famosa de Brasil con agua de coco." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pedra", category: "day", hours: 3,
    title: { pt: "Trilha da Pedra Bonita", en: "Pedra Bonita Trail", fr: "Sentier de Pedra Bonita", es: "Sendero de Pedra Bonita" },
    desc: { pt: "Trilha leve com vista para a zona sul e rampa de voo livre.", en: "Light trail overlooking the south zone and hang gliding ramp.", fr: "Sentier léger surplombant la zone sud et rampe de deltaplane.", es: "Sendero ligero con vista a la zona sur y rampa de vuelo libre." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "arraial", category: "day", hours: 12,
    title: { pt: "Região dos Lagos (Arraial do Cabo)", en: "Lakes Region (Arraial do Cabo)", fr: "Région des Lacs (Arraial do Cabo)", es: "Región de los Lagos (Arraial do Cabo)" },
    desc: { pt: "Um dia inteiro no Caribe Brasileiro (Transporte e barco inclusos).", en: "A full day in the Brazilian Caribbean (Transport and boat included).", fr: "Une journée complète dans les Caraïbes brésiliennes (Transport et bateau inclus).", es: "Un día entero en el Caribe Brasileño (Transporte y barco incluidos)." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1598418047055-6617a26f3af7?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "santateresa", category: "day", hours: 3,
    title: { pt: "Santa Teresa & Bondinho", en: "Santa Teresa & Cable Car", fr: "Santa Teresa & Tramway", es: "Santa Teresa y Tranvía" },
    desc: { pt: "Subida histórica, ateliês charmosos e verdadeira vibe boêmia.", en: "Historic ride, charming studios and true bohemian vibe.", fr: "Balade historique, charmants ateliers et ambiance bohème.", es: "Paseo histórico, talleres con encanto y onda bohemia." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1571217731776-88b1f8fb5d82?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "boulevard", category: "day", hours: 3,
    title: { pt: "Boulevard Olímpico & Amanhã", en: "Olympic Boulevard & Tomorrow", fr: "Boulevard Olympique & Demain", es: "Bulevar Olímpico y Mañana" },
    desc: { pt: "Caminhada pela Praça Mauá, Mural das Etnias e Museu do Amanhã.", en: "Walk through Praça Mauá, Ethnicities Mural and Museum of Tomorrow.", fr: "Promenade sur la Praça Mauá, Mur des ethnies et Musée de demain.", es: "Caminata por Praça Mauá, Mural de Etnias y Museo del Mañana." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1596489376176-8f3a3a414e03?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "arpoador", category: "day", hours: 2,
    title: { pt: "Pôr do Sol no Arpoador", en: "Sunset at Arpoador", fr: "Coucher de Soleil à Arpoador", es: "Atardecer en Arpoador" },
    desc: { pt: "Tradição carioca de aplaudir o sol se pondo no mar.", en: "Rio tradition of applauding the sun setting into the sea.", fr: "Tradition de Rio d'applaudir le soleil se couchant dans la mer.", es: "Tradición carioca de aplaudir el atardecer en el mar." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1585800034440-272e50cf58ff?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "favela", category: "day", hours: 3,
    title: { pt: "Tour Cultural na Favela", en: "Favela Cultural Tour", fr: "Tour Culturel Favela", es: "Tour Cultural en Favela" },
    desc: { pt: "Visita guiada estruturada para entender a dinâmica das comunidades (Rocinha/Vidigal).", en: "Structured guided tour to understand the dynamics of the communities.", fr: "Visite structurée pour comprendre la dynamique des communautés.", es: "Visita estructurada para comprender la dinámica de las comunidades." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1506821217700-1c9cd126b911?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "maracana", category: "day", hours: 2,
    title: { pt: "Tour Estádio do Maracanã", en: "Maracanã Stadium Tour", fr: "Visite Stade Maracanã", es: "Tour Estadio Maracaná" },
    desc: { pt: "O templo do futebol: vestiários e caminhada próxima ao gramado.", en: "The temple of football: locker rooms and walk near the pitch.", fr: "Le temple du football: vestiaires et promenade près du terrain.", es: "El templo del fútbol: vestuarios y caminata cerca de la cancha." },
    days: { pt: "Verificar agenda", en: "Check schedule", fr: "Vérifier agenda", es: "Verificar agenda" },
    image: "https://images.unsplash.com/photo-1563820921477-932cf078ce09?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "prainha", category: "day", hours: 4,
    title: { pt: "Praia da Barra & Prainha", en: "Barra Beach & Prainha", fr: "Plage de Barra & Prainha", es: "Playa de Barra y Prainha" },
    desc: { pt: "Natureza exuberante, santuário de surfe e conservação ambiental.", en: "Lush nature, surf sanctuary and environmental conservation.", fr: "Nature luxuriante, sanctuaire de surf et conservation.", es: "Naturaleza exuberante, santuario de surf y conservación." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1517585098276-8098c42a27ff?auto=format&fit=crop&q=80&w=600"
  },

  // --- PASSEIOS DE NOITE ---
  {
    id: "scenarium", category: "night", hours: 3,
    title: { pt: "Rio Scenarium (Lapa)", en: "Rio Scenarium (Lapa)", fr: "Rio Scenarium (Lapa)", es: "Rio Scenarium (Lapa)" },
    desc: { pt: "O casarão mais famoso de samba, choro e gafieira.", en: "The most famous mansion for samba, choro, and gafieira.", fr: "Le manoir le plus célèbre pour la samba, le choro et la gafieira.", es: "La mansión más famosa de samba, choro y gafieira." },
    days: { pt: "Terça a Sábado", en: "Tuesday to Saturday", fr: "Mardi au Samedi", es: "Martes a Sábado" },
    image: "https://images.unsplash.com/photo-1582148452441-28cf84d9af5b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pedrasal", category: "night", hours: 3,
    title: { pt: "Samba na Pedra do Sal", en: "Samba at Pedra do Sal", fr: "Samba à Pedra do Sal", es: "Samba en Pedra do Sal" },
    desc: { pt: "A raiz do samba carioca em um ambiente de rua histórico.", en: "The roots of Rio samba in a historic street environment.", fr: "Les racines de la samba de Rio dans un environnement de rue historique.", es: "Las raíces de la samba carioca en un entorno de calle histórico." },
    days: { pt: "Segunda e Sexta", en: "Monday & Friday", fr: "Lundi et Vendredi", es: "Lunes y Viernes" },
    image: "https://images.unsplash.com/photo-1555182963-71822818c5e9?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "escola", category: "night", hours: 4,
    title: { pt: "Escola de Samba & Ensaios Sapucaí", en: "Samba School & Sapucaí Rehearsals", fr: "École de Samba & Répétitions Sapucaí", es: "Escuela de Samba y Ensayos Sapucaí" },
    desc: { pt: "Visita noturna a uma quadra ou aos ensaios técnicos na Sapucaí (período pré-carnaval).", en: "Night visit to a samba court or technical rehearsals at Sapucaí (pre-carnival).", fr: "Visite nocturne d'une cour ou répétitions techniques à Sapucaí (pré-carnaval).", es: "Visita nocturna a una cancha o ensayos técnicos en Sapucaí (pre-carnaval)." },
    days: { pt: "Fins de Semana (Verificar agenda)", en: "Weekends (Check schedule)", fr: "Week-ends (Vérifier agenda)", es: "Fines de Semana (Verificar agenda)" },
    image: "https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "barzinhos", category: "night", hours: 3,
    title: { pt: "Barzinhos Zona Sul (Ipanema/Leblon)", en: "South Zone Bars (Ipanema/Leblon)", fr: "Bars de la Zone Sud (Ipanema/Leblon)", es: "Bares Zona Sur (Ipanema/Leblon)" },
    desc: { pt: "Noite descontraída degustando petiscos e drinks locais.", en: "Relaxed evening tasting local snacks and drinks.", fr: "Soirée détendue dégustant des collations et des boissons locales.", es: "Noche relajada degustando aperitivos y bebidas locales." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1572116469696-fb2a4aa9eec6?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "urca", category: "night", hours: 2,
    title: { pt: "Mureta da Urca", en: "Urca Sea Wall", fr: "Mur d'Urca", es: "Muro de Urca" },
    desc: { pt: "Alegria descontraída com cerveja, empadas e vista para a baía.", en: "Relaxed joy with beer, pies and views of the bay.", fr: "Joie détendue avec bière, tartes et vue sur la baie.", es: "Alegría relajada con cerveza, empanadas y vista a la bahía." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1533618608249-14a51eb8f420?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "beco", category: "night", hours: 3,
    title: { pt: "Beco das Garrafas", en: "Beco das Garrafas", fr: "Beco das Garrafas", es: "Beco das Garrafas" },
    desc: { pt: "Bar tradicional em Copacabana e berço autêntico da Bossa Nova.", en: "Traditional bar in Copacabana and birthplace of Bossa Nova.", fr: "Bar traditionnel à Copacabana, berceau de la Bossa Nova.", es: "Bar tradicional en Copacabana, cuna de la Bossa Nova." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "botafogo", category: "night", hours: 3,
    title: { pt: "Noite em Botafogo", en: "Botafogo Nightlife", fr: "Nuit à Botafogo", es: "Noche en Botafogo" },
    desc: { pt: "Vida noturna jovem com bares descolados e excelente gastronomia.", en: "Young nightlife with cool bars and excellent gastronomy.", fr: "Vie nocturne jeune avec des bars branchés et une excellente gastronomie.", es: "Vida nocturna joven con bares de moda y excelente gastronomía." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1538593704904-4538d1365985?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "olegario", category: "night", hours: 3,
    title: { pt: "Rua Olegário Maciel", en: "Olegário Maciel Street", fr: "Rue Olegário Maciel", es: "Calle Olegário Maciel" },
    desc: { pt: "Polo badalado de restaurantes e bares na Barra da Tijuca.", en: "Trendy hub of restaurants and bars in Barra da Tijuca.", fr: "Pôle branché de restaurants et bars à Barra da Tijuca.", es: "Centro de moda de restaurantes y bares en Barra da Tijuca." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=600"
  }
];

export default function App() {
  const [lang, setLang] = useState('en'); 
  const t = translations[lang];

  // ==========================================
  // ESTADOS DO CARRINHO (ROTEIRO)
  // ==========================================
  const [selectedPlaceIds, setSelectedPlaceIds] = useState([]);
  const [peopleCount, setPeopleCount] = useState(1);
  const HOURLY_RATE_USD = 35; // O valor da sua hora configurado aqui!

  // Função genérica para salvar qualquer atualização do usuário na nuvem (Firebase)
  const logInteraction = async (actionName, details) => {
    try {
      await addDoc(collection(db, 'user_interactions'), {
        action: actionName,
        ...details,
        timestamp: serverTimestamp()
      });
    } catch (error) {
      console.error("Erro ao salvar atualização no Firebase:", error);
    }
  };

  // Função para adicionar ou remover um passeio do roteiro
  const togglePlace = (id) => {
    let newSelection;
    if (selectedPlaceIds.includes(id)) {
      newSelection = selectedPlaceIds.filter(placeId => placeId !== id); // Remove
      logInteraction("removed_place", { placeId: id, currentLanguage: lang });
    } else {
      newSelection = [...selectedPlaceIds, id]; // Adiciona
      logInteraction("added_place", { placeId: id, currentLanguage: lang });
    }
    setSelectedPlaceIds(newSelection);
  };

  // Cálculos Automáticos
  const totalHours = selectedPlaceIds.reduce((sum, id) => {
    const place = placesData.find(p => p.id === id);
    return sum + (place ? place.hours : 0);
  }, 0);

  // NOVO CÁLCULO: Agora multiplica pela quantidade de pessoas (peopleCount)
  const totalPrice = totalHours * HOURLY_RATE_USD * peopleCount;

  // Função para gerar link do WhatsApp
  const handleWhatsAppBooking = async () => {
    if (selectedPlaceIds.length === 0) return;

    // Salvar a intenção de reserva no Firebase
    await logInteraction("booking_whatsapp", {
      lang,
      peopleCount,
      totalHours,
      totalPrice,
      places: selectedPlaceIds
    });

    const phone = "5521999999999"; // ANDRESSA: COLOQUE SEU WHATSAPP AQUI
    
    // Pega o nome de todos os lugares selecionados na língua que o cliente escolheu
    const selectedNames = selectedPlaceIds.map(id => {
      const place = placesData.find(p => p.id === id);
      return `- ${place.title[lang]} (${place.hours}h)`;
    }).join('\n');

    const message = `Olá! Vim pelo site "Monte Seu Roteiro". Gostaria de reservar o seguinte roteiro personalizado:
    
Idioma: ${lang.toUpperCase()}
Número de pessoas: ${peopleCount}

*Locais Escolhidos:*
${selectedNames}

*Resumo:*
Tempo Total Estimado: ${totalHours} horas
Valor (Guia): US$ ${totalPrice}

Podemos verificar a sua disponibilidade e organizar os detalhes de transporte e ingressos?`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  };

  // Função para gerar link de cobrança do PayPal
  const handlePayPalBooking = async () => {
    if (selectedPlaceIds.length === 0) return;
    
    // Salvar a intenção de reserva no Firebase
    await logInteraction("booking_paypal", {
      lang,
      peopleCount,
      totalHours,
      totalPrice,
      places: selectedPlaceIds
    });
    
    // ANDRESSA: Substitua "andressarebecca" pelo final do seu link do PayPal.Me
    // Exemplo: se seu link for paypal.me/andressaguia, coloque apenas "andressaguia"
    const paypalUser = "SEU_NOME_DE_USUARIO_PAYPAL"; 
    
    // Abre o PayPal já com o valor exato em Dólares (USD)
    window.open(`https://paypal.me/${paypalUser}/${totalPrice}USD`, '_blank');
  };

  // Separa os passeios por categoria para exibir na tela
  const dayPlaces = placesData.filter(p => p.category === 'day');
  const nightPlaces = placesData.filter(p => p.category === 'night');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-32">
      
      {/* Código CSS para esconder a barra de rolagem globalmente e manter a tela limpa */}
      <style dangerouslySetInnerHTML={{__html: `
        /* Esconde a barra para Chrome, Safari e Opera */
        ::-webkit-scrollbar {
          display: none;
        }
        /* Esconde a barra para IE, Edge e Firefox */
        * {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      {/* ================= HEADER ================= */}
      <header className="bg-emerald-800 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <MapPin className="text-amber-400" />
            <span className="font-bold text-lg md:text-xl tracking-wide">{t.header_title}</span>
          </div>
          <div className="flex items-center gap-2 bg-emerald-900 rounded-full px-3 py-1 border border-emerald-700">
            <Globe size={18} className="text-emerald-300" />
            <select 
              className="bg-transparent text-white text-sm font-medium focus:outline-none cursor-pointer"
              value={lang}
              onChange={(e) => {
                setLang(e.target.value);
                logInteraction("changed_language", { newLanguage: e.target.value });
              }}
            >
              <option value="pt" className="text-slate-900">🇧🇷 Português</option>
              <option value="en" className="text-slate-900">🇺🇸 English</option>
              <option value="fr" className="text-slate-900">🇫🇷 Français</option>
              <option value="es" className="text-slate-900">🇪🇸 Español</option>
            </select>
          </div>
        </div>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-b from-emerald-800 to-emerald-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
            {t.hero_title}
          </h1>
          <p className="text-base md:text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            {t.hero_subtitle}
          </p>

          {/* Cards de Qualidade (Transporte, Segurança, Multilingue) mantidos do design anterior */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-2xl h-48 group shadow-xl border border-emerald-700/50 text-left">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                  <Car className="text-amber-400" size={20} />
                  <h3 className="font-bold text-lg text-white">{t.exc_title1}</h3>
                </div>
                <p className="text-xs text-slate-300">{t.exc_desc1}</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-48 group shadow-xl border border-emerald-700/50 text-left">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck className="text-amber-400" size={20} />
                  <h3 className="font-bold text-lg text-white">{t.exc_title2}</h3>
                </div>
                <p className="text-xs text-slate-300">{t.exc_desc2}</p>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-48 group shadow-xl border border-emerald-700/50 text-left">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-1">
                  <Globe className="text-amber-400" size={20} />
                  <h3 className="font-bold text-lg text-white">{t.exc_title3}</h3>
                </div>
                <p className="text-xs text-slate-300">{t.exc_desc3}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= COMODIDADES (Banner Fotográfico Premium) ================= */}
      <section className="bg-emerald-900 py-12 border-b-4 border-amber-500 shadow-inner">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-center text-xl md:text-2xl font-black text-amber-400 mb-8 uppercase tracking-widest flex items-center justify-center gap-2">
            <CheckCircle2 size={28} />
            {t.included_title}
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
            
            {/* Card 1: Logística Planejada */}
            <div className="relative overflow-hidden rounded-xl h-40 md:h-48 group shadow-lg border border-emerald-700/50 text-left cursor-default">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <Map className="text-amber-400 mb-2" size={24} />
                <p className="text-sm font-bold text-white leading-snug">{t.inc_stress_free}</p>
              </div>
            </div>

            {/* Card 2: Água a bordo (LINK CORRIGIDO DE FORMA DEFINITIVA) */}
            <div className="relative overflow-hidden rounded-xl h-40 md:h-48 group shadow-lg border border-emerald-700/50 text-left cursor-default">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1546182749-063aaea81ad0?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <Droplets className="text-amber-400 mb-2" size={24} />
                <p className="text-sm font-bold text-white leading-snug">{t.inc_water}</p>
              </div>
            </div>

            {/* Card 3: Registros Fotográficos (Sem ser Polaroid) */}
            <div className="relative overflow-hidden rounded-xl h-40 md:h-48 group shadow-lg border border-emerald-700/50 text-left cursor-default">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <Camera className="text-amber-400 mb-2" size={24} />
                <p className="text-sm font-bold text-white leading-snug">{t.inc_polaroid}</p>
              </div>
            </div>

            {/* Card 4: Brinde Local */}
            <div className="relative overflow-hidden rounded-xl h-40 md:h-48 group shadow-lg border border-emerald-700/50 text-left cursor-default">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <Gift className="text-amber-400 mb-2" size={24} />
                <p className="text-sm font-bold text-white leading-snug">{t.inc_gift}</p>
              </div>
            </div>

            {/* Card 5: Repelente e Protetor */}
            <div className="relative overflow-hidden rounded-xl h-40 md:h-48 group shadow-lg border border-emerald-700/50 text-left cursor-default">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1528746200230-058b29be3121?auto=format&fit=crop&q=80&w=600')" }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <Sun className="text-amber-400 mb-2" size={24} />
                <p className="text-sm font-bold text-white leading-snug">{t.inc_repellent}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SELEÇÃO DE ROTEIROS ================= */}
      <section className="py-12 px-4 max-w-5xl mx-auto">
        
        {/* PASSEIOS DE DIA */}
        <div className="mb-20">
          <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center gap-6 bg-gradient-to-r from-amber-50 to-orange-50 p-6 sm:p-8 rounded-[2rem] border border-amber-200 shadow-sm relative overflow-hidden">
            <div className="absolute -right-10 -top-10 text-amber-500/10 pointer-events-none">
              <Sun size={180} />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md text-amber-500 relative z-10">
              <Sun size={40} className="drop-shadow-sm" />
            </div>
            <div className="relative z-10 w-full">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-amber-900 mb-2">{t.day_tours}</h2>
              <p className="text-amber-800/80 font-medium text-lg leading-snug">{t.day_tours_desc}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {dayPlaces.map(place => {
              const isSelected = selectedPlaceIds.includes(place.id);
              return (
                <div 
                  key={place.id} 
                  onClick={() => togglePlace(place.id)}
                  className={`relative cursor-pointer rounded-2xl transition-all duration-300 flex flex-col h-full bg-white group overflow-hidden
                    ${isSelected ? 'ring-4 ring-emerald-500 shadow-xl scale-[1.02]' : 'ring-1 ring-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1'}`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${place.image}')` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                    
                    {/* Tags Over image */}
                    <div className="absolute top-4 left-4 flex gap-2">
                       <span className="flex items-center gap-1 text-xs font-bold text-slate-800 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm">
                        <Clock size={12} /> {place.hours}h
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute top-4 right-4 bg-emerald-500 text-white rounded-full p-1 shadow-lg">
                        <CheckCircle2 size={24} />
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className={`font-extrabold text-2xl leading-tight drop-shadow-md ${isSelected ? 'text-emerald-300' : 'text-white'}`}>
                        {place.title[lang]}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow bg-white">
                    <p className="text-sm text-slate-600 mb-6 flex-grow font-medium leading-relaxed">{place.desc[lang]}</p>
                    
                    <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-slate-50 px-2.5 py-1.5 rounded-md border border-slate-100 uppercase tracking-wider">
                        <Calendar size={12} className="text-amber-500" /> {place.days[lang]}
                      </span>
                      <button className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'}`}>
                        {isSelected ? t.added_btn : t.add_btn}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PASSEIOS DE NOITE */}
        <div className="mb-20">
          <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center gap-6 bg-gradient-to-r from-emerald-50 to-emerald-100 p-6 sm:p-8 rounded-[2rem] border border-emerald-200 shadow-sm relative overflow-hidden">
            <div className="absolute -right-10 -top-10 text-emerald-500/10 pointer-events-none">
              <Moon size={180} />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-md text-emerald-600 relative z-10">
              <Moon size={40} className="drop-shadow-sm" />
            </div>
            <div className="relative z-10 w-full">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900 mb-2">{t.night_tours}</h2>
              <p className="text-emerald-800/80 font-medium text-lg leading-snug">{t.night_tours_desc}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {nightPlaces.map(place => {
              const isSelected = selectedPlaceIds.includes(place.id);
              return (
                <div 
                  key={place.id} 
                  onClick={() => togglePlace(place.id)}
                  className={`relative cursor-pointer rounded-2xl transition-all duration-300 flex flex-col h-full bg-white group overflow-hidden
                    ${isSelected ? 'ring-4 ring-emerald-500 shadow-xl scale-[1.02]' : 'ring-1 ring-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1'}`}
                >
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${place.image}')` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent"></div>
                    
                    {/* Tags Over image */}
                    <div className="absolute top-4 left-4 flex gap-2">
                       <span className="flex items-center gap-1 text-xs font-bold text-slate-800 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm">
                        <Clock size={12} /> {place.hours}h
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute top-4 right-4 bg-emerald-500 text-white rounded-full p-1 shadow-lg">
                        <CheckCircle2 size={24} />
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className={`font-extrabold text-2xl leading-tight drop-shadow-md ${isSelected ? 'text-emerald-300' : 'text-white'}`}>
                        {place.title[lang]}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow bg-white">
                    <p className="text-sm text-slate-600 mb-6 flex-grow font-medium leading-relaxed">{place.desc[lang]}</p>
                    
                    <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100">
                      <span className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 bg-slate-50 px-2.5 py-1.5 rounded-md border border-slate-100 uppercase tracking-wider">
                        <Calendar size={12} className="text-emerald-500" /> {place.days[lang]}
                      </span>
                      <button className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors shadow-sm ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'}`}>
                        {isSelected ? t.added_btn : t.add_btn}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* ================= FINALIZAR ROTEIRO (CHECKOUT) ================= */}
      {selectedPlaceIds.length > 0 && (
        <section id="checkout" className="py-12 px-4 max-w-3xl mx-auto mt-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100">
            <div className="bg-emerald-800 p-6 text-white text-center">
              <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
                <Calendar /> {t.checkout_title}
              </h2>
            </div>
            
            <div className="p-8">
              
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-500 uppercase mb-3">
                  {t.people_count}
                </label>
                <div className="flex items-center gap-4 max-w-xs">
                  <button 
                    onClick={() => {
                      const newCount = Math.max(1, peopleCount - 1);
                      setPeopleCount(newCount);
                      logInteraction("changed_people_count", { count: newCount });
                    }}
                    className="w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-2xl font-bold text-emerald-800 transition-colors"
                  >
                    -
                  </button>
                  <div className="flex-1 bg-emerald-50 p-4 rounded-xl border border-emerald-200 flex justify-center items-center gap-2 text-xl font-bold text-emerald-800">
                    <Users className="text-emerald-600" />
                    {peopleCount}
                  </div>
                  <button 
                    onClick={() => {
                      const newCount = Math.min(4, peopleCount + 1);
                      setPeopleCount(newCount);
                      logInteraction("changed_people_count", { count: newCount });
                    }}
                    className="w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-2xl font-bold text-emerald-800 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {totalHours > 8 && (
                <div className="mb-8 bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl text-sm font-medium">
                  {t.long_tour_alert}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleWhatsAppBooking}
                  className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  {t.send_whatsapp} <ArrowRight size={20} />
                </button>

                <button 
                  onClick={handlePayPalBooking}
                  className="flex-1 py-4 bg-[#00457C] hover:bg-[#003665] text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard size={20} /> {t.btn_paypal}
                </button>
              </div>
              
              <p className="text-xs text-slate-400 mt-4 text-center">
                {t.disclaimer}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================= BARRA FLUTUANTE (CARRINHO) ================= */}
      {selectedPlaceIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-4 z-50">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">{t.summary_hours}</p>
                <p className="text-xl font-black text-slate-800">{totalHours}h</p>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">{t.summary_total}</p>
                <p className="text-2xl font-black text-amber-500">US$ {totalPrice}</p>
              </div>
            </div>

            <button 
              onClick={() => document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' })}
              className="w-full md:w-auto px-8 py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl shadow-md transition-colors"
            >
              {t.btn_finalize}
            </button>

          </div>
        </div>
      )}

      {/* ================= RODAPÉ ================= */}
      <footer className="bg-emerald-950 text-emerald-100/60 py-10 mt-12 flex flex-col items-center justify-center text-sm gap-1">
        <p className="font-medium text-emerald-100/90">Desenvolvido por: André Brito</p>
        <p>Contato: britodeandrade@gmail.com</p>
        <p className="text-xs text-emerald-100/40 mt-2">Versão: 1.0</p>
      </footer>

    </div>
  );
}
