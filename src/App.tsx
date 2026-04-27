import React, { useState, useEffect } from 'react';
import { Globe, MapPin, Clock, Users, ShieldCheck, Camera, Sun, Car, Calendar, ArrowRight, Droplets, Gift, Map, CheckCircle2, Moon, CreditCard, TreePalm, Check, ChevronRight } from 'lucide-react';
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
    day_tours: "Magia à Luz do Sol",
    day_tours_desc: "Sinta a energia vibrante do Rio: cartões-postais inesquecíveis, maravilhas naturais e nossa rica cultura, tudo com conforto e exclusividade.",
    night_tours: "A Alma da Noite Carioca",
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
    long_tour_alert: "Observação: Roteiros acima de 8 horas serão divididos em 2 ou mais dias para o seu conforto.",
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
    day_tours: "Daytime Magic",
    day_tours_desc: "Feel the vibrant energy of Rio: unforgettable postcards, natural wonders, and our rich culture, all with comfort and exclusivity.",
    night_tours: "The Soul of Rio's Night",
    night_tours_desc: "Dive into the rhythm that makes the city pulse: authentic samba, bohemia, trendy bars, and the unique joy of our night.",
    add_btn: "Add",
    added_btn: "Selected",
    summary_title: "Your Itinerary",
    summary_hours: "Estimated Hours",
    summary_total: "Investment (Guide)",
    btn_finalize: "Review & Book",
    btn_paypal: "Pay with PayPal",
    long_tour_alert: "Note: Itineraries over 8 hours will be split into 2 or more days for your comfort.",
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
    day_tours: "Magie du Jour",
    day_tours_desc: "Ressentez l'énergie vibrante de Rio : cartes postales inoubliables, merveilles naturelles et culture riche, le tout dans le confort.",
    night_tours: "L'Âme de la Nuit Carioca",
    night_tours_desc: "Plongez dans le rythme de la ville : samba authentique, bohème, bars branchés et la joie unique de notre nuit.",
    add_btn: "Ajouter",
    added_btn: "Sélectionné",
    summary_title: "Votre Itinéraire",
    summary_hours: "Heures Estimées",
    summary_total: "Investissement (Guide)",
    btn_finalize: "Revoir et Réserver",
    btn_paypal: "Payer avec PayPal",
    long_tour_alert: "Note : Les itinéraires de plus de 8 heures seront répartis sur 2 jours ou plus pour votre confort.",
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
    day_tours: "Magia a la Luz del Sol",
    day_tours_desc: "Siente la vibrante energía de Río: postales inolvidables, maravillas naturales y nuestra rica cultura, con confort y exclusividad.",
    night_tours: "El Alma de la Noche Carioca",
    night_tours_desc: "Sumérgete en el ritmo de la ciudad: samba auténtica, bohemia, bares de moda y la alegría única de nuestra noche.",
    add_btn: "Agregar",
    added_btn: "Seleccionado",
    summary_title: "Tu Itinerario",
    summary_hours: "Horas Estimadas",
    summary_total: "Inversión (Guía)",
    btn_finalize: "Revisar y Reservar",
    btn_paypal: "Pagar con PayPal",
    long_tour_alert: "Nota: Los itinerarios de más de 8 horas se dividirán en 2 o más días para tu comodidad.",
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
    image: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "pao", category: "day", hours: 3,
    title: { pt: "Pão de Açúcar", en: "Sugarloaf Mountain", fr: "Pain de Sucre", es: "Pan de Azúcar" },
    desc: { pt: "Passeio clássico de bondinho e vistas deslumbrantes.", en: "Classic cable car ride and stunning views.", fr: "Balade classique en téléphérique et vues imprenables.", es: "Clásico paseo en teleférico y vistas impresionantes." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1552554746-d82c4cc31230?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "centro", category: "day", hours: 2,
    title: { pt: "Centro Histórico & Praça XV", en: "Historical Center & Praça XV", fr: "Centre Historique & Praça XV", es: "Centro Histórico y Praça XV" },
    desc: { pt: "A história do Brasil Império caminhando pelo centro.", en: "The history of the Brazilian Empire walking through the center.", fr: "L'histoire de l'Empire brésilien en se promenant dans le centre.", es: "La historia del Brasil Imperio caminando por el centro." },
    days: { pt: "Segunda a Sexta", en: "Monday to Friday", fr: "Lundi au Vendredi", es: "Lunes a Viernes" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "selaron", category: "day", hours: 1,
    title: { pt: "Escadaria Selarón & Lapa (Dia)", en: "Selarón Steps & Lapa (Day)", fr: "Escalier Selarón & Lapa (Jour)", es: "Escalera Selarón y Lapa (Día)" },
    desc: { pt: "O mosaico mais famoso do mundo para fotos incrívels.", en: "The most famous mosaic in the world for amazing photos.", fr: "La mosaïque la plus célèbre au monde pour des photos incroyables.", es: "El mosaico más famoso del mundo para fotos increíbles." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1543362157-b080517799ce?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "jardim", category: "day", hours: 2,
    title: { pt: "Jardim Botânico ou Parque Lage", en: "Botanical Garden or Parque Lage", fr: "Jardin Botanique ou Parque Lage", es: "Jardín Botánico o Parque Lage" },
    desc: { pt: "Caminhada relaxante na natureza exuberante do Rio.", en: "Relaxing walk in the lush nature of Rio.", fr: "Promenade relaxante dans la nature luxuriante de Rio.", es: "Paseo relajante en la exuberante naturaleza de Río." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1511181827495-2ebcd538fc17?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "praias", category: "day", hours: 2,
    title: { pt: "Orla de Copacabana, Leme e Ipanema", en: "Copacabana, Leme & Ipanema Beaches", fr: "Plages de Copacabana, Leme & Ipanema", es: "Playas de Copacabana, Leme e Ipanema" },
    desc: { pt: "Caminhada na orla mais famosa do Brasil com água de coco.", en: "Walk on the most famous coastline in Brazil with coconut water.", fr: "Promenade sur le littoral le plus célèbre du Brésil avec de l'eau de coco.", es: "Paseo por la costa más famosa de Brasil con agua de coco." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "pedra", category: "day", hours: 3,
    title: { pt: "Trilha da Pedra Bonita", en: "Pedra Bonita Trail", fr: "Sentier de Pedra Bonita", es: "Sendero de Pedra Bonita" },
    desc: { pt: "Trilha leve com vista para a zona sul e rampa de voo livre.", en: "Light trail overlooking the south zone and hang gliding ramp.", fr: "Sentier léger surplombant la zone sud et rampe de deltaplane.", es: "Sendero ligero con vista a la zona sur y rampa de vuelo libre." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1563297775-9c86940a049d?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "arraial", category: "day", hours: 12,
    title: { pt: "Região dos Lagos (Arraial do Cabo)", en: "Lakes Region (Arraial do Cabo)", fr: "Région des Lacs (Arraial do Cabo)", es: "Región de los Lagos (Arraial do Cabo)" },
    desc: { pt: "Um dia inteiro no Caribe Brasileiro (Transporte e barco inclusos).", en: "A full day in the Brazilian Caribbean (Transport and boat included).", fr: "Une journée complète dans les Caraïbes brésiliennes (Transport et bateau inclus).", es: "Un día entero en el Caribe Brasileño (Transporte y barco incluidos)." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "santateresa", category: "day", hours: 3,
    title: { pt: "Santa Teresa & Bondinho", en: "Santa Teresa & Cable Car", fr: "Santa Teresa & Tramway", es: "Santa Teresa y Tranvía" },
    desc: { pt: "Subida histórica, ateliês charmosos e verdadeira vibe boêmia.", en: "Historic ride, charming studios and true bohemian vibe.", fr: "Balade historique, charmants ateliers et ambiance bohème.", es: "Paseo histórico, talleres con encanto y onda bohemia." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1623307525287-6e5a62e3d36b?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "boulevard", category: "day", hours: 3,
    title: { pt: "Boulevard Olímpico & Amanhã", en: "Olympic Boulevard & Tomorrow", fr: "Boulevard Olympique & Demain", es: "Bulevar Olímpico y Mañana" },
    desc: { pt: "Caminhada pela Praça Mauá, Mural das Etnias e Museu do Amanhã.", en: "Walk through Praça Mauá, Ethnicities Mural and Museum of Tomorrow.", fr: "Promenade sur la Praça Mauá, Mur des ethnies et Musée de demain.", es: "Caminata por Praça Mauá, Mural de Etnias y Museo del Mañana." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1559868350-13f572459737?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "arpoador", category: "day", hours: 2,
    title: { pt: "Pôr do Sol no Arpoador", en: "Sunset at Arpoador", fr: "Coucher de Soleil à Arpoador", es: "Atardecer en Arpoador" },
    desc: { pt: "Tradição carioca de aplaudir o sol se pendo no mar.", en: "Rio tradition of applauding the sun setting into the sea.", fr: "Tradition de Rio d'applaudir le soleil se couchant dans la mer.", es: "Tradición carioca de aplaudir el atardecer en el mar." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1518998053702-942f778a53e3?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "favela", category: "day", hours: 3,
    title: { pt: "Tour Cultural na Favela", en: "Favela Cultural Tour", fr: "Tour Culturel Favela", es: "Tour Cultural en Favela" },
    desc: { pt: "Visita guiada estruturada para entender a dinâmica das comunidades (Rocinha/Vidigal).", en: "Structured guided tour to understand the dynamics of the communities.", fr: "Visite structurée pour comprendre la dynamique des communautés.", es: "Visita estructurada para comprender la dinámica de las comunidades." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "maracana", category: "day", hours: 2,
    title: { pt: "Tour Estádio do Maracanã", en: "Maracanã Stadium Tour", fr: "Visite Stade Maracanã", es: "Tour Estadio Maracaná" },
    desc: { pt: "O templo do futebol: vestiários e caminhada próxima ao gramado.", en: "The temple of football: locker rooms and walk near the pitch.", fr: "Le temple du football: vestiaires et promenade près du terrain.", es: "El templo del fútbol: vestuarios y caminata cerca de la cancha." },
    days: { pt: "Verificar agenda", en: "Check schedule", fr: "Vérifier agenda", es: "Verificar agenda" },
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "prainha", category: "day", hours: 4,
    title: { pt: "Praia da Barra & Prainha", en: "Barra Beach & Prainha", fr: "Plage de Barra & Prainha", es: "Playa de Barra y Prainha" },
    desc: { pt: "Natureza exuberante, santuário de surfe e conservação ambiental.", en: "Lush nature, surf sanctuary and environmental conservation.", fr: "Nature luxuriante, sanctuaire de surf et conservation.", es: "Naturaleza exuberante, santuario de surf y conservación." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=80&w=600"
  },

  // --- PASSEIOS DE NOITE ---
  {
    id: "scenarium", category: "night", hours: 3,
    title: { pt: "Rio Scenarium (Lapa)", en: "Rio Scenarium (Lapa)", fr: "Rio Scenarium (Lapa)", es: "Rio Scenarium (Lapa)" },
    desc: { pt: "O casarão mais famoso de samba, choro e gafieira.", en: "The most famous mansion for samba, choro, and gafieira.", fr: "Le manoir le plus célèbre pour la samba, le choro et la gafieira.", es: "La mansión más famosa de samba, choro y gafieira." },
    days: { pt: "Terça a Sábado", en: "Tuesday to Saturday", fr: "Mardi au Samedi", es: "Martes a Sábado" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pedrasal", category: "night", hours: 3,
    title: { pt: "Samba na Pedra do Sal", en: "Samba at Pedra do Sal", fr: "Samba à Pedra do Sal", es: "Samba en Pedra do Sal" },
    desc: { pt: "A raiz do samba carioca em um ambiente de rua histórico.", en: "The roots of Rio samba in a historic street environment.", fr: "Les racines de la samba de Rio dans un environnement de rue historique.", es: "Las raíces de la samba carioca en un entorno de calle histórico." },
    days: { pt: "Segunda e Sexta", en: "Monday & Friday", fr: "Lundi et Vendredi", es: "Lunes y Viernes" },
    image: "https://images.unsplash.com/photo-1552554746-d82c4cc31230?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "escola", category: "night", hours: 4,
    title: { pt: "Escola de Samba & Ensaios Sapucaí", en: "Samba School & Sapucaí Rehearsals", fr: "École de Samba & Répétitions Sapucaí", es: "Escuela de Samba y Ensayos Sapucaí" },
    desc: { pt: "Visita noturna a uma quadra ou aos ensaios técnicos na Sapucaí (período pré-carnaval).", en: "Night visit to a samba court or technical rehearsals at Sapucaí (pre-carnival).", fr: "Visite nocturne d'une cour ou répétitions techniques à Sapucaí (pré-carnaval).", es: "Visita nocturna a una cancha o ensayos técnicos en Sapucaí (pre-carnaval)." },
    days: { pt: "Fins de Semana (Verificar agenda)", en: "Weekends (Check schedule)", fr: "Week-ends (Vérifier agenda)", es: "Fines de Semana (Verificar agenda)" },
    image: "https://images.unsplash.com/photo-1511181827495-2ebcd538fc17?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "barzinhos", category: "night", hours: 3,
    title: { pt: "Barzinhos Zona Sul (Ipanema/Leblon)", en: "South Zone Bars (Ipanema/Leblon)", fr: "Bars de la Zone Sud (Ipanema/Leblon)", es: "Bares Zona Sur (Ipanema/Leblon)" },
    desc: { pt: "Noite descontraída degustando petiscos e drinks locais.", en: "Relaxed evening tasting local snacks and drinks.", fr: "Soirée détendue dégustant des collations et des boissons locales.", es: "Noche relajada degustando aperitivos y bebidas locales." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "urca", category: "night", hours: 2,
    title: { pt: "Mureta da Urca", en: "Urca Sea Wall", fr: "Mur d'Urca", es: "Muro de Urca" },
    desc: { pt: "Alegria descontraída com cerveja, empadas e vista para a baía.", en: "Relaxed joy with beer, pies and views of the bay.", fr: "Joie détendue avec bière, tartes et vue sur la baie.", es: "Alegría relajada con cerveza, empanadas y vista a la bahía." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "beco", category: "night", hours: 3,
    title: { pt: "Beco das Garrafas", en: "Beco das Garrafas", fr: "Beco das Garrafas", es: "Beco das Garrafas" },
    desc: { pt: "Bar tradicional em Copacabana e berço autêntico da Bossa Nova.", en: "Traditional bar in Copacabana and birthplace of Bossa Nova.", fr: "Bar traditionnel à Copacabana, berceau de la Bossa Nova.", es: "Bar tradicional en Copacabana, cuna de la Bossa Nova." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "botafogo", category: "night", hours: 3,
    title: { pt: "Noite em Botafogo", en: "Botafogo Nightlife", fr: "Nuit à Botafogo", es: "Noche en Botafogo" },
    desc: { pt: "Vida noturna jovem com bares descolados e excelente gastronomia.", en: "Young nightlife with cool bars and excellent gastronomy.", fr: "Vie nocturne jeune avec des bars branchés et une excellente gastronomie.", es: "Vida nocturna joven con bares de moda y excelente gastronomía." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "olegario", category: "night", hours: 3,
    title: { pt: "Rua Olegário Maciel", en: "Olegário Maciel Street", fr: "Rue Olegário Maciel", es: "Calle Olegário Maciel" },
    desc: { pt: "Polo badalado de restaurantes e bares na Barra da Tijuca.", en: "Trendy hub of restaurants and bars in Barra da Tijuca.", fr: "Pôle branché de restaurants et bars à Barra da Tijuca.", es: "Centro de moda de restaurantes y bares en Barra da Tijuca." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1552554746-d82c4cc31230?auto=format&fit=crop&q=80&w=600"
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
  
  // ==========================================
  // ESTADOS DE CÂMBIO E VALORES
  // ==========================================
  const HOURLY_RATE_BRL = 130; // 130 BRL por hora
  const [exchangeRates, setExchangeRates] = useState({ USD: 0.20, EUR: 0.18, BRL: 1 });

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/BRL');
        const data = await response.json();
        setExchangeRates({
          USD: data.rates.USD,
          EUR: data.rates.EUR,
          BRL: 1
        });
      } catch (error) {
        console.error("Failed to fetch exchange rates", error);
      }
    };
    fetchRates();
  }, []);

  const getCurrencyInfo = () => {
    if (lang === 'en') return { code: 'USD', symbol: 'US$', rate: exchangeRates.USD };
    if (lang === 'fr' || lang === 'es') return { code: 'EUR', symbol: '€', rate: exchangeRates.EUR };
    return { code: 'BRL', symbol: 'R$', rate: exchangeRates.BRL };
  };

  const currencyInfo = getCurrencyInfo();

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

  // NOVO CÁLCULO: Agora converte de BRL para a moeda selecionada
  const totalPriceBRL = totalHours * HOURLY_RATE_BRL * peopleCount;
  const totalPrice = (totalPriceBRL * currencyInfo.rate).toFixed(2);

  // URLs para os botões do Checkout
  const getWhatsAppUrl = () => {
    const phone = "5521992730461"; 
    const selectedNames = selectedPlaceIds.map(id => {
      const place = placesData.find(p => p.id === id);
      return `- ${place.title[lang]} (${place.hours}h)`;
    }).join('\n');

    const message = `Olá! Vim pelo site. Gostaria de organizar o seguinte roteiro:
    
*Passeios Escolhidos:*
${selectedNames}

*Número de pessoas:* ${peopleCount}
*Tempo Total Estimado:* ${totalHours} horas
*Valor Estimado (Guia):* ${currencyInfo.symbol} ${totalPrice}

Gostaria de ver as opções de datas disponíveis para agendarmos!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const getPayPalUrl = () => {
    // ANDRESSA: Substitua "andressarebecca" pelo final do seu link do PayPal.Me
    const paypalUser = "SEU_NOME_DE_USUARIO_PAYPAL"; 
    return `https://paypal.me/${paypalUser}/${totalPrice}${currencyInfo.code}`;
  };

  // Função para salvar a intenção de agendamento por WhatsApp
  const logWhatsAppBooking = () => {
    if (selectedPlaceIds.length === 0) return;
    logInteraction("booking_whatsapp", {
      lang,
      peopleCount,
      totalHours,
      totalPrice,
      places: selectedPlaceIds
    }).catch(console.error);
  };

  // Função para salvar a intenção de agendamento por PayPal
  const logPayPalBooking = () => {
    if (selectedPlaceIds.length === 0) return;
    logInteraction("booking_paypal", {
      lang,
      peopleCount,
      totalHours,
      totalPrice,
      places: selectedPlaceIds
    }).catch(console.error);
  };

  // Separa os passeios por categoria para exibir na tela
  const dayPlaces = placesData.filter(p => p.category === 'day');
  const nightPlaces = placesData.filter(p => p.category === 'night');

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 pb-32">
      
      {/* Hide Scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar { display: none; }
        * { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      {/* ================= HEADER ================= */}
      <header className="absolute top-0 w-full z-50 py-6 px-4 md:px-8 flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-700 rounded-full flex flex-col items-center justify-center shadow-2xl border border-emerald-500/30">
            {/* Elegant TreePalm indicating Rio / Tropical nature, sophisticated */}
            <TreePalm className="text-yellow-400" size={24} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <h1 className="font-black text-2xl md:text-3xl tracking-tighter text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
              UNCOVERING RIO
            </h1>
            <span className="text-yellow-400 text-[10px] md:text-xs uppercase font-extrabold tracking-[0.2em] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
              "Isso aqui é o Brasil!"
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20 shadow-lg">
          <Globe size={18} className="text-white" />
          <select 
            className="bg-transparent text-white text-sm font-bold focus:outline-none cursor-pointer appearance-none outline-none"
            value={lang}
            onChange={(e) => {
              setLang(e.target.value);
              logInteraction("changed_language", { newLanguage: e.target.value });
            }}
          >
            <option value="pt" className="text-slate-900">Português</option>
            <option value="en" className="text-slate-900">English</option>
            <option value="fr" className="text-slate-900">Français</option>
            <option value="es" className="text-slate-900">Español</option>
          </select>
        </div>
      </header>

      {/* ================= HERO SECTION (Premium Editorial) ================= */}
      <section className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=100&w=2000')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/90"></div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mt-16">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight drop-shadow-xl">
            {t.hero_title}
          </h2>
          <p className="text-lg md:text-2xl text-slate-200 mb-10 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md">
            {t.hero_subtitle}
          </p>

          <button 
            onClick={() => document.getElementById('tours-section').scrollIntoView({ behavior: 'smooth' })}
            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-600 text-white text-sm font-extrabold uppercase tracking-widest rounded-full overflow-hidden transition-all hover:bg-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.4)]"
          >
            <span className="relative z-10 transition-transform group-hover:-translate-x-1">Explore Rio</span>
            <ArrowRight size={18} className="relative z-10 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Feature Highlights docked at the bottom of hero */}
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-slate-900 to-transparent pt-24 pb-8">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center flex-shrink-0">
                <Car className="text-emerald-400" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{t.exc_title1}</h3>
                <p className="text-xs text-slate-300 font-medium">{t.exc_desc1}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{t.exc_title2}</h3>
                <p className="text-xs text-slate-300 font-medium">{t.exc_desc2}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-white">
              <div className="w-12 h-12 rounded-full bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center flex-shrink-0">
                <Globe className="text-yellow-400" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{t.exc_title3}</h3>
                <p className="text-xs text-slate-300 font-medium">{t.exc_desc3}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INCLUDED / COMODIDADES (Sleek Minimal Grid) ================= */}
      <section className="bg-white py-16 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col items-center justify-center text-center mb-12">
            <span className="text- emerald-600 text-xs font-black uppercase tracking-[0.2em] mb-2">{t.included_title}</span>
            <div className="h-1 w-12 bg-yellow-400 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-6">
            
            <div className="flex flex-col group items-center">
              <div className="w-full aspect-square rounded-2xl overflow-hidden relative mb-4 shadow-md bg-slate-100">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600')" }}></div>
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <p className="text-sm font-bold text-slate-800 text-center uppercase tracking-wide leading-tight">{t.inc_stress_free}</p>
            </div>

            <div className="flex flex-col group items-center">
              <div className="w-full aspect-square rounded-2xl overflow-hidden relative mb-4 shadow-md bg-slate-100">
                {/* Updated requested water bottle link */}
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1548839140-29a749e1bc4c?auto=format&fit=crop&q=80&w=600')" }}></div>
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <p className="text-sm font-bold text-slate-800 text-center uppercase tracking-wide leading-tight">{t.inc_water}</p>
            </div>

            <div className="flex flex-col group items-center">
              <div className="w-full aspect-square rounded-2xl overflow-hidden relative mb-4 shadow-md bg-slate-100">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600')" }}></div>
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <p className="text-sm font-bold text-slate-800 text-center uppercase tracking-wide leading-tight">{t.inc_polaroid}</p>
            </div>

            <div className="flex flex-col group items-center">
              <div className="w-full aspect-square rounded-2xl overflow-hidden relative mb-4 shadow-md bg-slate-100">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600')" }}></div>
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <p className="text-sm font-bold text-slate-800 text-center uppercase tracking-wide leading-tight">{t.inc_gift}</p>
            </div>

            <div className="flex flex-col group items-center">
              <div className="w-full aspect-square rounded-2xl overflow-hidden relative mb-4 shadow-md bg-slate-100">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1528746200230-058b29be3121?auto=format&fit=crop&q=80&w=600')" }}></div>
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <p className="text-sm font-bold text-slate-800 text-center uppercase tracking-wide leading-tight">{t.inc_repellent}</p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= SELEÇÃO DE ROTEIROS ================= */}
      <section id="tours-section" className="py-20 px-4 max-w-6xl mx-auto">
        
        {/* PASSEIOS DE DIA */}
        <div className="mb-24">
          <div className="mb-12 border-l-4 border-yellow-400 pl-6 py-2">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">{t.day_tours}</h2>
            <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-2xl">{t.day_tours_desc}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dayPlaces.map(place => {
              const isSelected = selectedPlaceIds.includes(place.id);
              return (
                <div 
                  key={place.id} 
                  onClick={() => togglePlace(place.id)}
                  className={`group relative cursor-pointer bg-white rounded-[2rem] flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2
                    ${isSelected ? 'shadow-2xl ring-2 ring-emerald-500' : 'shadow-md border border-slate-100'}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 filter contrast-150 saturate-[2.5]" style={{ backgroundImage: `url('${place.image}')` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                    
                    {/* Floating Info */}
                    <div className="absolute top-5 left-5 flex gap-2">
                       <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-900 bg-white px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                        <Clock size={12} className="text-blue-600" /> {place.hours}h
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute top-5 right-5 bg-emerald-500 text-white rounded-full p-2 shadow-lg animate-in zoom-in duration-200">
                        <Check strokeWidth={3} size={18} />
                      </div>
                    )}

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-black text-2xl leading-tight text-white mb-2">
                        {place.title[lang]}
                      </h3>
                      <p className="text-sm text-slate-200 font-medium line-clamp-2 leading-relaxed">
                        {place.desc[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow bg-white">
                    <div className="flex justify-between items-center mt-auto">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest relative">
                        <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
                        {place.days[lang]}
                      </div>
                      <div className={`text-xs font-black uppercase tracking-widest rounded-full px-5 py-2.5 transition-colors duration-300 ${isSelected ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-900 group-hover:text-white'}`}>
                        {isSelected ? t.added_btn : t.add_btn}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PASSEIOS DE NOITE */}
        <div className="mb-24">
          <div className="mb-12 border-l-4 border-blue-600 pl-6 py-2">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">{t.night_tours}</h2>
            <p className="text-slate-500 font-medium text-lg leading-relaxed max-w-2xl">{t.night_tours_desc}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nightPlaces.map(place => {
              const isSelected = selectedPlaceIds.includes(place.id);
              return (
                <div 
                  key={place.id} 
                  onClick={() => togglePlace(place.id)}
                  className={`group relative cursor-pointer bg-white rounded-[2rem] flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2
                    ${isSelected ? 'shadow-2xl ring-2 ring-emerald-500' : 'shadow-md border border-slate-100'}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 filter contrast-150 saturate-[2.5]" style={{ backgroundImage: `url('${place.image}')` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                    
                    <div className="absolute top-5 left-5 flex gap-2">
                       <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-900 bg-white px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                        <Clock size={12} className="text-blue-600" /> {place.hours}h
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute top-5 right-5 bg-emerald-500 text-white rounded-full p-2 shadow-lg animate-in zoom-in duration-200">
                        <Check strokeWidth={3} size={18} />
                      </div>
                    )}

                    <div className="absolute bottom-5 left-5 right-5">
                      <h3 className="font-black text-2xl leading-tight text-white mb-2">
                        {place.title[lang]}
                      </h3>
                      <p className="text-sm text-slate-200 font-medium line-clamp-2 leading-relaxed">
                        {place.desc[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow bg-white">
                     <div className="flex justify-between items-center mt-auto">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                        {place.days[lang]}
                      </div>
                      <div className={`text-xs font-black uppercase tracking-widest rounded-full px-5 py-2.5 transition-colors duration-300 ${isSelected ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-900 group-hover:text-white'}`}>
                        {isSelected ? t.added_btn : t.add_btn}
                      </div>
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
        <section id="checkout" className="py-20 px-4 w-full bg-slate-900 text-white">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 text-center">
              <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">
                {t.checkout_title}
              </h2>
              <div className="w-16 h-1 bg-emerald-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-slate-800 p-8 md:p-12 rounded-[2rem] shadow-2xl border border-slate-700">
              
              <div className="mb-10">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4 text-center">
                  {t.people_count}
                </label>
                <div className="flex items-center justify-center gap-6 max-w-xs mx-auto">
                  <button 
                    onClick={() => {
                      const newCount = Math.max(1, peopleCount - 1);
                      setPeopleCount(newCount);
                      logInteraction("changed_people_count", { count: newCount });
                    }}
                    className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-xl font-black text-white transition-colors"
                  >
                    -
                  </button>
                  <div className="flex-1 bg-slate-900 p-4 rounded-2xl border border-slate-700 flex justify-center items-center gap-3 text-2xl font-black text-white">
                    <Users className="text-emerald-500" size={24} />
                    {peopleCount}
                  </div>
                  <button 
                    onClick={() => {
                      const newCount = Math.min(4, peopleCount + 1);
                      setPeopleCount(newCount);
                      logInteraction("changed_people_count", { count: newCount });
                    }}
                    className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-xl font-black text-white transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {totalHours > 8 && (
                <div className="mb-10 bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 p-5 rounded-2xl text-sm font-bold flex gap-3 text-center items-center justify-center">
                   {t.long_tour_alert}
                </div>
              )}

              <div className="flex flex-col gap-4">
                <a 
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={logWhatsAppBooking}
                  className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white text-base font-extrabold uppercase tracking-widest rounded-full shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-3"
                >
                  {t.send_whatsapp} <ArrowRight size={20} />
                </a>

                <a 
                  href={getPayPalUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={logPayPalBooking}
                  className="w-full py-5 bg-slate-700 hover:bg-slate-600 text-white text-base font-extrabold uppercase tracking-widest rounded-full transition-all flex items-center justify-center gap-3"
                >
                  <CreditCard size={20} /> {t.btn_paypal}
                </a>
              </div>
              
              <p className="text-[11px] text-slate-500 mt-8 text-center uppercase tracking-wider font-bold">
                {t.disclaimer}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ================= BARRA FLUTUANTE (CARRINHO) ================= */}
      {selectedPlaceIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] p-4 z-50 transition-all">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            
            <div className="flex items-center gap-8 px-4">
              <div>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1">{t.summary_hours}</p>
                <p className="text-2xl font-black text-slate-900 leading-none">{totalHours}h</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mb-1">{t.summary_total}</p>
                <p className="text-2xl font-black text-emerald-600 leading-none">{currencyInfo.symbol} {totalPrice}</p>
              </div>
            </div>

            <button 
              onClick={() => document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' })}
              className="w-full md:w-auto px-10 py-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold uppercase tracking-widest rounded-full shadow-lg transition-colors flex items-center justify-center gap-2"
            >
              {t.btn_finalize} <ChevronRight size={18} />
            </button>

          </div>
        </div>
      )}

      {/* ================= RODAPÉ ================= */}
      <footer className="bg-[#f8fafc] text-slate-400 py-16 flex flex-col items-center justify-center text-xs gap-3 font-bold uppercase tracking-widest border-t border-slate-200 pb-40">
        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center mb-2">
          <TreePalm size={14} className="text-slate-400" />
        </div>
        <p className="text-slate-500">Desenvolvido por: André Brito</p>
        <p>britodeandrade@gmail.com</p>
        <p className="mt-4 opacity-50">Versão 1.0</p>
      </footer>

    </div>
  );
}
