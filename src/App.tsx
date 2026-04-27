import React, { useState, useEffect } from 'react';
import { Globe, MapPin, Clock, Users, ShieldCheck, Camera, Sun, Car, Calendar, ArrowRight, Droplets, Gift, Map, CheckCircle2, Moon, CreditCard, TreePalm, Check, ChevronRight, Ticket, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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
    tour_date: "Data Principal da Viagem",
    send_whatsapp: "Enviar para Andressa no WhatsApp",
    disclaimer: "* O valor cobre os serviços de guiamento, transporte e tradução. Os ingressos para as atrações devem ser adquiridos à parte.",
    ticket_needed: "Ingresso Não Incluso",
    add_to_itinerary: "Adicionar ao Roteiro",
    remove_from_itinerary: "Remover do Roteiro"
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
    tour_date: "Main Tour Date",
    send_whatsapp: "Send to Andressa on WhatsApp",
    disclaimer: "* The value covers guiding, transportation, and translation services. Admission tickets for attractions must be purchased separately.",
    ticket_needed: "Ticket Not Included",
    add_to_itinerary: "Add to Itinerary",
    remove_from_itinerary: "Remove from Itinerary"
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
    tour_date: "Date Principale de la Visite",
    send_whatsapp: "Envoyer à Andressa sur WhatsApp",
    disclaimer: "* Le prix couvre les services de guide, de transport et de traduction. Les billets d'entrée aux attractions doivent être achetés séparément.",
    ticket_needed: "Billet Non Inclus",
    add_to_itinerary: "Ajouter à l'itinéraire",
    remove_from_itinerary: "Retirer de l'itinéraire"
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
    tour_date: "Fecha Principal del Tour",
    send_whatsapp: "Enviar a Andressa por WhatsApp",
    disclaimer: "* El valor cubre los servicios de guía, transporte y traducción. Las entradas a las atracciones deben adquirirse por separado.",
    ticket_needed: "Entrada No Incluida",
    add_to_itinerary: "Añadir al Itinerario",
    remove_from_itinerary: "Quitar del Itinerario"
  }
};

// ==========================================
// 2. BANCO DE DADOS DOS PASSEIOS (COM TEMPO EM HORAS E DIAS DE FUNCIONAMENTO)
// Adicionamos os dias de funcionamento (days) e atualizamos a Sapucaí
// ==========================================
const placesData = [
  // --- PASSEIOS DE DIA ---
  {
    id: "cristo", category: "day", hours: 3, ticket: true,
    title: { pt: "Cristo Redentor", en: "Christ the Redeemer", fr: "Christ Rédempteur", es: "Cristo Redentor" },
    desc: { pt: "O maior ícone do Brasil, coroa o topo do Corcovado. Uma grandiosa estátua Art Déco de 1931. É obrigatório! Você viverá a experiência máxima mundial e garantirá a foto mais icônica que despertará o desejo de todos no Instagram. Visitar o Rio e não subir o Cristo é não ter vindo.", en: "Brazil’s biggest icon crowns the Corcovado. A grand Art Deco statue from 1931. It is a must-do! You will live the ultimate world-class experience and capture the most iconic photo that triggers instant envy on Instagram. Visiting Rio without seeing Christ is not visiting at all.", fr: "La plus grande icône du Brésil couronne le Corcovado. Une statue Art Déco de 1931. C'est incontournable ! Vous vivrez l'expérience ultime et capturerez la photo emblématique qui suscitera l'envie sur Instagram. Visiter Rio sans voir le Christ, c’est ne pas y être allé.", es: "El mayor ícono de Brasil corona el Corcovado. Una grandiosa estatua Art Déco de 1931. ¡Debe hacerlo! Vivirá la máxima experiencia mundial y obtendrá la foto más icónica que despertará envidia en Instagram. Visitar Río sin ver al Cristo es no haber venido." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "pao", category: "day", hours: 3, ticket: true,
    title: { pt: "Pão de Açúcar", en: "Sugarloaf Mountain", fr: "Pain de Sucre", es: "Pan de Azúcar" },
    desc: { pt: "Um monolito natural famoso. Seu bondinho histórico de 1912 já transportou realeza e celebridades. A experiência de subir aos céus numa cabine de vidro é indispensável. Oferece o anoitecer premium do país. Perder essa vista não é uma opção para quem exige o melhor.", en: "A world-famous natural monolith. Its historic 1912 cable car has transported royalty and celebrities. Ascending to the skies in a glass cabin is an absolute must. It offers the most premium sunset in the country. Missing this view is simply not an option for top-tier travelers.", fr: "Un monolithe naturel. Son téléphérique de 1912 a transporté des stars et la royauté. Monter en cabine vitrée est indispensable pour vivre le coucher de soleil le plus premium. Manquer cette vue n'est pas une option pour ceux qui exigent le meilleur.", es: "Un monolito natural famoso. Su teleférico de 1912 ha transportado celebridades. Subir en la cabina de cristal es indispensable. Ofrece el atardecer más premium del país. Perderse esta vista no es opción para quienes buscan disfrutar lo mejor." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1552554746-d82c4cc31230?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "centro", category: "day", hours: 2,
    title: { pt: "Centro Histórico & Praça XV", en: "Historical Center & Praça XV", fr: "Centre Historique & Praça XV", es: "Centro Histórico y Praça XV" },
    desc: { pt: "Onde o Brasil colonial e imperial tomou forma. Palcos reais e vielas cheias de segredos. Uma verdadeira imersão na cultura de elite do século XIX. Uma oportunidade exclusiva de caminhar pela história viva e entender a ascensão de um império. Não fique de fora.", en: "Where colonial and imperial Brazil took shape. Royal stages and alleys full of secrets. A true immersion into 19th-century elite culture. An exclusive chance to walk through living history and understand an empire. Don’t miss out on grasping Rio's true essence.", fr: "Là où le Brésil impérial a pris forme. Palais et ruelles pleines de secrets. Une véritable immersion dans l'élite du 19ème. Une occasion exclusive de marcher dans l'histoire vivante. Ne passez pas à côté de la véritable essence de Rio.", es: "Donde el Brasil imperial tomó forma. Palacios y callejones secretos. Inmersión en la élite del siglo XIX. Una oportunidad exclusiva de caminar por la historia viva y comprender el auge de un imperio. No se quede afuera de la verdadera esencia." },
    days: { pt: "Segunda a Sexta", en: "Monday to Friday", fr: "Lundi au Vendredi", es: "Lunes a Viernes" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "selaron", category: "day", hours: 1,
    title: { pt: "Escadaria Selarón & Lapa (Dia)", en: "Selarón Steps & Lapa (Day)", fr: "Escalier Selarón & Lapa (Jour)", es: "Escalera Selarón y Lapa (Día)" },
    desc: { pt: "A obra-prima vibrante de 1990 com azulejos de 60 países. Tornou-se um fenômeno pop, aparecendo em clipes de astros (Snoop Dogg). Garantir sua foto aqui é o passaporte carimbado do viajante cosmopolita global. O símbolo definitivo de vida vivida: inegociável.", en: "The 1990 vibrant masterpiece with tiles from 60 countries. It became a global pop phenomenon, featured by stars like Snoop Dogg. Getting your picture here is the ultimate passport stamp of the cosmopolitan traveler. The absolute proof of lived life.", fr: "Le chef-d'œuvre de 1990 vibrant aux azulejos de 60 pays. Devenu un phénomène pop vu avec Snoop Dogg. Avoir sa photo ici est la preuve du voyageur cosmopolite et accompli. Statut d'initié garanti, cette étape est tout simplement non négociable.", es: "La obra vibrante de 1990 con azulejos de 60 países. Es un fenómeno pop mundial, visto con estrellas globales. Tu foto aquí es el sello definitivo del viajero cosmopolita moderno. Una compra visual para tu currículum de viajes innegociable." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1543362157-b080517799ce?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "jardim", category: "day", hours: 2, ticket: true,
    title: { pt: "Jardim Botânico ou Parque Lage", en: "Botanical Garden or Parque Lage", fr: "Jardin Botanique ou Parque Lage", es: "Jardín Botánico o Parque Lage" },
    desc: { pt: "Criado por D. João VI em 1808. Um exuberante oásis com palmeiras-imperiais que simbolizam poder. Consuma a paz e a sofisticação da elite carioca num passeio imensamente instagramável. A sensação de andar por esse paraíso estético agrega um valor supremo inestimável.", en: "Created by King John VI in 1808. An exuberant oasis with imperial palms symbolizing monarchy power. Consume the peace and sophistication of Rio’s elite in a highly instagrammable walk. Strolling through this aesthetic paradise elevates your entire luxury trip.", fr: "Créé par le Roi Jean VI (1808). Un oasis avec des palmiers impériaux symbolisant le pouvoir. Consommez la sophistication de l'élite de Rio dans une balade ultra instagrammable. Se promener dans ce paradis esthétique vous offre une valeur d'exclusivité absolue.", es: "Creado por el Rey Juan VI en 1808. Un oasis con palmeras imperiales que simbolizan la monarquía. Consuma la paz y sofisticación de la élite carioca en este paseo premium. Exhibir sus fotos en este paraíso elevará inmediatamente la percepción de sus viajes." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1511181827495-2ebcd538fc17?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "praias", category: "day", hours: 2,
    title: { pt: "Orla de Copacabana, Leme e Ipanema", en: "Copacabana, Leme & Ipanema Beaches", fr: "Plages de Copacabana, Leme & Ipanema", es: "Playas de Copacabana, Leme e Ipanema" },
    desc: { pt: "O calçadão mais famoso do planeta. Berço da Bossa Nova, época de ouro dos cassinos (anos 50). Exibir o lifestyle tropical na praia com status masterclass enquanto saboreia água de coco é consumir o luxo mundial por excelência. Seja visto ostentando onde a lenda e mundo estão.", en: "The most famous boardwalk on Earth. Birthplace of Bossa Nova, 50s golden casino era setting. Flashing the tropical beach lifestyle while sipping premium coconut water is the ultimate status symbol of exclusive vacations. Be absolutely seen where the whole world wants to be.", fr: "La promenade la plus célèbre. Berceau de Bossa Nova et du glamour (années 50). Afficher l'ambiance tropicale tout en goûtant la noix de coco est le symbole suprême des vacances haut de gamme. Faites-vous voir là où la jet set mondiale se prélasse incontestablement.", es: "El paseo más famoso del globo. Cuna Bossa Nova, edad de oro casino 50s. Mostrar un estilo de vida de playa premium bebiendo coco afirma su poder adquisitivo mundial. Posiciónese en el top vacacional exactamente donde los dueños de este planeta buscan descansar." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "pedra", category: "day", hours: 3,
    title: { pt: "Trilha da Pedra Bonita", en: "Pedra Bonita Trail", fr: "Sentier de Pedra Bonita", es: "Sendero de Pedra Bonita" },
    desc: { pt: "No coração da floresta atlântica em pedras maciças. A elite do voo livre nacional decola aqui. Atingir o topo domina visualmente a costa milionária de São Conrado. Você provará a experiência 'premium venture' e sua foto perante a montanha será exibição incontestável de vitalidade.", en: "In the Atlantic forest heart atop massive rocks. Elite national hang-gliders launch here. Summiting visually masters the millionaire coast of São Conrado. Proven 'premium venture' experience, extracting epic prestige. Ensure your cliffside shot screams elite vitality and power.", fr: "Au cœur de la forêt atlantique de pierres massives. Le vol libre élitaire s'élance ici. Atteindre ce sommet domine visuellement la côte millionnaire de São Conrado. Afficher ce cliché devant le vide assure un succès retentissant imposant sur le marché de la grande aventure.", es: "En la selva de grandes rocas donde la élite del vuelo libre se avienta. Dominar la cima te hace conquistar la costa millonaria de São Conrado visualmente. Sumérjase en experiencia de aventuras premium y presuma una postal valiosa llena de arrojo, salud y envidiable distinción." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1563297775-9c86940a049d?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "arraial", category: "day", hours: 12, ticket: true,
    title: { pt: "Região dos Lagos (Arraial do Cabo)", en: "Lakes Region (Arraial do Cabo)", fr: "Région des Lacs (Arraial do Cabo)", es: "Región de los Lagos (Arraial do Cabo)" },
    desc: { pt: "O 'Caribe Brasileiro' descoberto por Américo Vespúcio em 1503. Águas idílicas e cristalinas. Exija viver essa exclusividade isolada: passeios de barco maravilhosos. O luxo natural com ingressos para um grupo de privilégio que pode consumir este recanto tropical valiosíssimo.", en: "The 'Brazilian Caribbean' found by Amerigo Vespucci (1503). Crystal idyllic waters. You must demand to experience this isolated exclusivity: boat tours are a profound luxury only the privileged consumer class attains here. Attract the pinnacle of extreme tropical vacation value.", fr: "Les 'Caraïbes brésiliennes' découvertes par Vespucci (1503). Exigez cette exclusivité sans fin : parcours de bateau privé, réservé à la classe qui sait s'offrir le luxe paradisiaque brésilien. Profitez ardemment et prouvez votre énorme pouvoir d'intégration du beau mondial.", es: "El 'Caribe' por Vespucio (1503). Aguas idílicas. Exija su lugar en esta aislada y extrema exclusividad: las inmersiones en barco demuestran un lujo natural imbatible reservado al consumo del privilegiado estratega de vida. Alcance el edén y exponga lo mejor del trópico selecto." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "santateresa", category: "day", hours: 3,
    title: { pt: "Santa Teresa & Bondinho", en: "Santa Teresa & Cable Car", fr: "Santa Teresa & Tramway", es: "Santa Teresa y Tranvía" },
    desc: { pt: "A montanha colonial abençoada desde o Séc XVIII. Casarões elitizados e ateliês caríssimos abraçam o centenário bondinho. Adentre a vida boêmia-chic restrita dos intelectuais brasileiros. Consumir aqui significa adquirir cultura nobre de nível altamente colecionável, sem banalidades.", en: "The blessed colonial mountain since the 18th century. Elite mega mansions and extremely valuable ateliers surround the tram. Step firmly inside the restricted bohemian-chic society of Brazilian intellects. Consuming this route brings highly noble, collectible cultural status instantly.", fr: "La montagne coloniale choyée depuis le 18e siècle. Majestueux manoirs et ateliers de haut vol l'enserrent. Infiltrez l'authentique bulle des esprits chic et intellectuels brésiliens. Vos visites et achats ici transmettront immédiatement un vernis mondain envié de très haute extraction.", es: "Montaña colonial de alto valor desde el s. XVIII. Mansiones y talleres caros donde la alta cultura choca con el tranvía de siglo. Penetre las filas bohemio-chic que rigen las mentes del arte. Invertir su mirada acá transfiere nobleza estética altamente codiciada." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1623307525287-6e5a62e3d36b?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "boulevard", category: "day", hours: 3, ticket: true,
    title: { pt: "Boulevard Olímpico & Amanhã", en: "Olympic Boulevard & Tomorrow", fr: "Boulevard Olympique & Demain", es: "Bulevar Olímpico y Mañana" },
    desc: { pt: "O porto revitalizado em bilhões de dólares para as Olimpíadas(2016). Com o Museu do Amanhã e os megamurais mundiais de Kobra. Símbolo do consumo da alta tecnologia. Mostre que é uma mente atual trilhando ativamente o marco onde inovação, ciência e arte capitalizam seu sucesso.", en: "Billion-dollar revitalized port for the 2016 Olympics. Housing the Museum of Tomorrow and Kobra mega-murals. Total high-tech consumption symbol. Demand to stay ahead demonstrating your sharp mind navigates right where vast innovation, tech, and premier global arts capitalize rapidly.", fr: "Le port aux milliards de 2016. Abritant le Musée de Demain et Kobra, l'avant-garde extrême de haute-technologie urbaine. Assurez-vous cette expérience démontrant par nature que vous vous déplacez où les arts internationaux et la science valident l'avenir hyper-lucratif à succès.", es: "Puerto de varios millones remozado para Olimpiadas 2016. Sede del Museo del Mañana. Emblema del consumo tecnológico mundial. Destáquese y corone su agilidad de mente probando su cercanía contundente al lujo del arte futuro y del saber supremo que multiplica la fama global." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1559868350-13f572459737?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "arpoador", category: "day", hours: 2,
    title: { pt: "Pôr do Sol no Arpoador", en: "Sunset at Arpoador", fr: "Coucher de Soleil à Arpoador", es: "Atardecer en Arpoador" },
    desc: { pt: "A lendária pedra formadora da moda praia de Ipanema e Copacabana. Aplaudir o Sol se pondo no mar carioca consagra seu lugar entre os bem-sucedidos desde os anos 80. Estar lá corrobora de forma invejável o clímax da ostentação balnear, uma foto obrigatória de férias insuperáveis.", en: "The legendary rock structuring Ipanema/Copacabana. Applauding the Rio setting sun instantly consecrates your tier among the profoundly successful (a ritzy 80s tradition). You simply must be there grabbing the climax shot of absolute seaside flex, forcing envy across your whole network.", fr: "La roche légendaire qui rythme la mode d'Ipanema. L'applaudissement du soleil déclinant consacre indéniablement votre position de vacancier mondain triomphant des années 80. Profiter du paroxysme côtier et le capturer oblige absolument une profonde admiration respectueuse et incontestée.", es: "Mítica roca pilar de la moda litoral carioca. Aplaudir al Sol zambulléndose sella tu posición de triunfador moderno (tradición ochentera). Lograr esa imagen lo eleva y valida con el grado cumbre en prestigio, un derroche exclusivo vital para impactantes vacaciones envidiables." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1518998053702-942f778a53e3?auto=format&fit=crop&q=100&w=600"
  },
  {
    id: "favela", category: "day", hours: 3,
    title: { pt: "Tour Cultural na Favela", en: "Favela Cultural Tour", fr: "Tour Culturel Favela", es: "Tour Cultural en Favela" },
    desc: { pt: "Berço visceral do samba, e formadora secular da identidade carioca enraizada. O acesso VIP aos morros converteu-se na demanda de ouro do turismo mundial para caçadores de vida real. Assuma e consuma essa experiência para multiplicar instantaneamente seu capital cultural global aclamado.", en: "The visceral cradle of samba, shaping secular carioca identity. High-standard VIP access to these hills is now gold-plated global demand for real-life elite hunters. Aggressively absorb this authentic package; doing so instantly multiplies your globally verified cultural and social capital.", fr: "Berceau viscéral du samba. Le tourisme VIP s’arrache l’accès profond, car c'est la véritable orfèvrerie d'expériences du chasseur de l'exclusivité réelle planétaire. Absorber sciemment tout le réseau en enrichissant formidablement et ostensiblement votre grand et immense capital des richesses culturelles.", es: "Cuna y creador visceral del samba y cultura secular de raíz. Su VIP tour pasó a ser fiebre turística dorada, buscada por captadores de la verdadera vida del mundo. Trague la exclusión y expóngalo elevando astronómicamente, y a fuerza de autenticidad indomable, todo su gran valor." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "maracana", category: "day", hours: 2, ticket: true,
    title: { pt: "Tour Estádio do Maracanã", en: "Maracanã Stadium Tour", fr: "Visite Stade Maracanã", es: "Tour Estadio Maracaná" },
    desc: { pt: "Palco de duas finais de Copa do Mundo. Entrar nesta Meca de luxo dos bilionários esportivos. Cheque seu poder acessando o vestiário VIP em um tour premium invejável que entrega credencial máxima. Onde super astros pisam, lá deve estar incrustrado o triunfo da sua trajetória.", en: "Stage to two mammoth World Cup finals. Step inside this grand mecca mapped by billionaire athletes. Flex immense power scoring VIP locker room access on an outrageously enviable premium tour. Where football super-elites tread globally, there explicitly lays your conquering presence path.", fr: "Stade double finaliste Mondial, Mecque pure d'excellence des athlètes milliardaires. Affirmez vigoureusement  votre aura suprême pour l'accès aux lieux sacrés intimes VIP qui suscite une immense jalousie indéfiniment. Marchez dans la gloire inestimable et montrez fièrement les honneurs du temple sublime de vainqueurs.", es: "Casa de dos finales del Mundo, la gran meca adorada globalmente por billonarios estrellas. Validé e infle con orgullo el goce al camerino VIP dentro de un tour excelso, de alto lujo y envidiable. Inyecta prestigio puro porque usted domina precisamente en los senderos exclusivos de gigantes mundiales." },
    days: { pt: "Verificar agenda", en: "Check schedule", fr: "Vérifier agenda", es: "Verificar agenda" },
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "prainha", category: "day", hours: 4,
    title: { pt: "Praia da Barra & Prainha", en: "Barra Beach & Prainha", fr: "Plage de Barra & Prainha", es: "Playa de Barra y Prainha" },
    desc: { pt: "Reserva de bioma da elite. Águas intocadas de paraíso recluso escondem condomínios hollywoodianos de altíssimo sigilo. Guias privados despacham VIPs aclamados para este consumo voraz de sol de primeira linha de difícil acesso: garanta já o auge majestoso privativo da exclusividade em praias.", en: "Elite biome reserve and untouchable paradise shores burying heavily-secured Hollywood-list communities. Exclusive private guides rush distinguished VIPs into this ferocious, extremely hard-to-access sunbed consumption. Make mandatory arrangements right now for majestic pristine exclusivity coastal privacy scaling.", fr: "Réserve élitaire luxueuse dissimulant villas très haut niveau et paradisiaque balnéaire immaculé. Guides exclusifs projettent les magnats pour engloutir soleil inattendu dur à obtenir. Investissez en achetant fermement la merveille spectaculaire garantissant du prestige de luxe et la gloire imprenable majestueuse des plages.", es: "Reserva paradisíaca VIP de la realeza y resguardo de residencias sigilosas ultra acaudaladas. Sólo guías privados de la cima le otorgan sol directo inalcanzable, de primera. Pida acceder para consumir insaciablemente lo alto y el esplendor majestad en esa franja costera estelar prohibitiva inmaculada." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=80&w=600"
  },

  // --- PASSEIOS DE NOITE ---
  {
    id: "scenarium", category: "night", hours: 3, ticket: true,
    title: { pt: "Rio Scenarium (Lapa)", en: "Rio Scenarium (Lapa)", fr: "Rio Scenarium (Lapa)", es: "Rio Scenarium (Lapa)" },
    desc: { pt: "Casarão imponente eleito topo global pela elite das resenhas (2001). Antiguidades formam o ambiente de luxo roots para chorinho. Obter assento VIP aqui é consumir o brilho do show que magnatas valorizam intensamente. Seja estrela irrefutável comemorando com ostentação incalculável nesta magia.", en: "Massive mansion voted as global highest elite summit (since 2001). Rare antiques furnish roots-luxury choro music backdrops. Buying your supreme VIP entry swallows the very magical shine intensely sought by millionaires. Be the absolute undeniable star celebrating with staggering ostentation luxury inside old power.", fr: "Manoir imposant et gloire primée par l'élite élite depuis 2001. Antiguités tissent magnifiquement ce club luxueux de samba/choro de racine. Dépenser gros pour acquérir cette aura nocturne majestueuse décuplée brille d'une puissance financière rare, un marqueur de triomphe éclatant inouï et démesurément puissant et beau.", es: "Baluarte y mansión votada en los ránkings de alta noche premium. El anticuario millonario aloja samba suntuosa. Obtenga acceso a costosas mesas donde el oro desfila como norma. Brille absolutamente como estrella global celebrando victoria en la poderosa majestuosidad y total goce histórico magnate." },
    days: { pt: "Terça a Sábado", en: "Tuesday to Saturday", fr: "Mardi au Samedi", es: "Martes a Sábado" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pedrasal", category: "night", hours: 3,
    title: { pt: "Samba na Pedra do Sal", en: "Samba at Pedra do Sal", fr: "Samba à Pedra do Sal", es: "Samba en Pedra do Sal" },
    desc: { pt: "Pequena África de escravizados forjou a lenda sagrada do samba. Consumir essa ancestralidade viva hoje é ouro: atrai alta aristocracia boêmia em sede pelo 'roots' da rua. Revezar energia com magnatas desfilando o hype purista ativará imeditalmente seu prestígio incrivelmente luxuoso na rede.", en: "The Little Africa of the formerly enslaved eternally forged the sacred samba legend. Imbibing this vibrant living ancestry is solid gold: deeply drawing hip aristocracy into primeval 'street roots' night thirst. Mixing energy where moguls flash purist hype triggers extreme digital prestige instantaneously outclassing everyone.", fr: "L'esclavagisme révolu a poli sa Petite Afrique dans l'impeccable joyau de la légende samba. Les sphères bohémiennes aristocratiques assoiffées des nuits originelles payent tout son poids du culte brut. Élever ce luxe authentique rue s'allumera inlassablement en incalculable capital prestige résonnant auprès de l'impressionnante jet set noctambule.", es: "África de ex-esclavizados puliendo la imbatible joya magna del samba. Succionarla atrae bohemios súper acaudalados bebiendo raíces del frenesí. Cruzar sangre pura fundiendo euforias en la calzada le otorgará enseguida a usted un tesoro de culto e inconmensurable poder desbordante validado altísimamente entre magnates mundiales." },
    days: { pt: "Segunda e Sexta", en: "Monday & Friday", fr: "Lundi et Vendredi", es: "Lunes y Viernes" },
    image: "https://images.unsplash.com/photo-1552554746-d82c4cc31230?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "escola", category: "night", hours: 4, ticket: true,
    title: { pt: "Escola de Samba & Ensaios Sapucaí", en: "Samba School & Sapucaí Rehearsals", fr: "École de Samba & Répétitions Sapucaí", es: "Escuela de Samba y Ensayos Sapucaí" },
    desc: { pt: "O Espetáculo Maior do Planeta forjado em quadras espetaculares (década de 20). Garantir ingresso neste VIP colossal dos bastidores, pré-Carnaval elitista, incendeia inveja voraz. Exija consumir o mega ensaio suntuoso cobiçado brutalmente pelos figurões poderosos nas mais abastadas redes high-end mundiais.", en: "The planet’s Biggest Spectacle forged in monumental courts (1920s). Snapping monumental VIP backstage tickets into this elitist multi-million dollar prep aggressively incites voracious envy drops. Command presence devouring these sumptuous giant rehearsals fiercely craved by powerful head-turners globally among the mega-rich networks' most affluent.", fr: "Spectacle Majestueux du millénaire moulid (depuis les années 20). Le grand art d'acheter un tel passe VIP colossal de ces galas colossales avant l'événement déclenche d’affreuses et mortelles envies. Poussez sans remords l’immense répétition convoitée et exigeante assise sous les dieux riches, magnifiant votre profil mondain de haut prix exclusif.", es: "Macro espectáculo más asombroso de la creación (1920). Obtenga con altísimo valor de oro las colosales espaldas VIP en pre-carnaval fastuoso: infame voracidad por envidia de lo inaccesible y millonario brotará en su nombre. Consuma mega ensayos adorados agresivamente por redes exclusivísimas plagadas de poderosos y gigantes magnates de súper riquezas exclusivas." },
    days: { pt: "Fins de Semana (Verificar agenda)", en: "Weekends (Check schedule)", fr: "Week-ends (Vérifier agenda)", es: "Fines de Semana (Verificar agenda)" },
    image: "https://images.unsplash.com/photo-1511181827495-2ebcd538fc17?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "barzinhos", category: "night", hours: 3,
    title: { pt: "Barzinhos Zona Sul (Ipanema/Leblon)", en: "South Zone Bars (Ipanema/Leblon)", fr: "Bars de la Zone Sud (Ipanema/Leblon)", es: "Bares Zona Sur (Ipanema/Leblon)" },
    desc: { pt: "Epicentro elitista (anos 60). Bairro mais escandalosamente caro nacional. Gastar noite exuberante provando mixologia esnobe é o auge efervescente de realeza. Desfilar trajes e esnobar status consumindo petiscos grife firma indeléveis sucessos do ápice máximo do privilégio vital irrefutável e estelar e absurdamente cobiçado.", en: "Elitist epicenter (1960s). Ridiculously the nation's most wildly expensive zip code living room. Expending nights pouring snob-approved cocktail mixology establishes the bubbling supreme royalty heights. Flaunt threads to flex absolute status snacking lavishly out loud, thereby forever locking down the top untouchable luxury pinnacle tier desperately, brutally coveted.", fr: "L’épicentre riche. Code résidentiel outrageusement inestimable du sud noble national de la royauté. Gaspiller les soirées pour s'emplir de cocktails pompeusement mixés est l’indélébile somment majestueux d'aristocraties vibrantes. Afficher votre luxe criant les assiettes gastronomiques ancre avec véhémence l'immense triomphe personnel du grand faîte mondial redouté incontestablement et furieusement chéri.", es: "Élite y origen vivo desde el sesenta de nobleza sudaca imperiosa de Leblon. Derramar euros sin medida y deleite de altísima y presumida mixología es consumar la rotunda apoteosis magnánima embriagante. Ejerza pasarela vistiendo las mieles altivas consumiendo delicias caras; fijando imborrable el trono supremo aplastante del envidiosísimo triunfo que todos aman de élites inalcanzables top." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1583099956637-23b9d0b00569?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "urca", category: "night", hours: 2,
    title: { pt: "Mureta da Urca", en: "Urca Sea Wall", fr: "Mur d'Urca", es: "Muro de Urca" },
    desc: { pt: "O Muro Sagrado debruçado no ouro imperial desde 1565 (Militar). 'High society' acotovela-se por esta paisagem milionária para drinques. Exigir farto cardápio tradicional caro cravando a vista suprema investe duramente no seu capital mental estelar do bem-estar, forçando todos à submissão visual da sua tremenda prosperidade radiante.", en: "Sacred wall hung over 1565 Imperial military gold. Flailing 'High Society' fiercely elbows inside to bask over a multi-million-dollar drink paradise scape. Forcibly ordering notoriously loaded seafood tabs cementing elite supreme sightlines invests profoundly massive sky-high mental stellar wealth forces submission instantly reflecting immense roaring unyielding radiant prosperity completely.", fr: "Mur Doré béni sur le littoral originel protégé (depuis 1565). 'High-society' bagarre ardemment cette vue à plusieurs millions en dînant face océan magnifique élévateur du cerveau. Ordonnez les plateaux fastueux face à la déesse vision impériale suprême en injectant sauvagement de riches doses immensément célestes d’arrogance financière majestueuse d'exception rare obligeant tous à regarder humblement votre triomphale réussite en plein regard radieux et parfait extravagant.", es: "Pórtico Militar y Mar Dorado exclusivo y máximo impoluto naciente de rey fortificado, 1565. Estrellas chocan para ganar lugar de bar millonario impostergable al sol caer divino supremo. Demande excesivo consumo de la exquisitez altamar imponiendo grandiosamente vista de oro y consienta majestuosamente este bien mental top y envidioso derribando suplicantes a rendición, frente al estelar éxito desbordante indiscutible rotundo de estatus glorioso soberano." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "beco", category: "night", hours: 3,
    title: { pt: "Beco das Garrafas", en: "Beco das Garrafas", fr: "Beco das Garrafas", es: "Beco das Garrafas" },
    desc: { pt: "Beco dourado(1950), nascedouro jazz-elite bossa. O luxo desmedido ao estourar champanhes cunhou o espaço esnobe. Bebericar caros drinques ouvindo vozes lendárias restritas assinala grandiosa pompa de aquisição hiper-cultural da abastança suprema imperando na nobreza cult de fortíssimos bolsos elitistas formidáveis e refinamentos gigantescos imperando sobre massas.", en: "Golden alley (1950s) birthing bossa jazz-elite myths intimately. Rampant unmeasured luxury endlessly popping massive champagne corks named this totally snob corner completely. Sipping aggressively expensive concoctions catching impossibly restricted legend live sessions marks astronomical mega-cultural purchasing grandeur from extreme, towering immense wallets over mass peasantry in totally enormous and gigantic, imposing supreme untouchable elite class refinements globally.", fr: "Recoin orifié noblement Bossa-jazz d’antan prestigieux (années 50). Innombrables extravagants jets et luxes de vins et grands champagnes nomment cette bulle. Boire un divin vin horriblement hors ligne sous voix de légende atteste formellement pompe exubérante follement éprise par de profondes acquisitions folles pour grandes fortunes sur le plus impressionnant piédestal culturel mondial colossalement suprême triomphateur qui nargue amèrement la simple populace massive, un gigantesque règne précieux de très riches majestés.", es: "El Dorado antro elitista originario de bossafusion legendaria (anos cincuenta). Opulencia sin recato estallando espumas francesas top rebautizaron la vía. Destape trago exageradamente cotizado consumiendo exclusividad de estrellas supremas atestigua tremenda gran adquisición gigantesca de estirpes elitistas riquísimas oprimiendo envidia masiva mediante bolsillos insondables fortificados desde su altísima casta ultra fina inalcanzable refinada al mundo y con gusto inmaculado absoluto de dioses." },
    days: { pt: "Terça a Domingo", en: "Tuesday to Sunday", fr: "Mardi au Dimanche", es: "Martes a Domingo" },
    image: "https://images.unsplash.com/photo-1591888741348-18e001859841?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "botafogo", category: "night", hours: 3,
    title: { pt: "Noite em Botafogo", en: "Botafogo Nightlife", fr: "Nuit à Botafogo", es: "Noche en Botafogo" },
    desc: { pt: "Império Fabril do ontem no Soho 'esnobe' Rio atual. Gourmet caríssimo e baladas mega blindadas disparam pulsação na nova onda burguesa farta. Torrar dinheiro forte em vinhos aqui consagra sua intocável reputação jovem capital vanguardista ditadora no pináculo sagrado e incontestavelmente esnobe que dita vertiginosas regras bilionárias do mundo.", en: "Former massive Imperial factories transfigured to blindingly snob current global Soho heights. Blazingly costly premium gourmet dining and brutally guarded speakeasy night raves rocket pulses for massive heavy fat bourgeoisie pockets loudly. Incinerating big cash on wines unequivocally seals your completely untouchable absolute young vanguard capital dictator status atop a profoundly sacred, ridiculously snooty pinnacle fiercely imposing crazy billionaire rules worldwide globally instantly today.", fr: "Héritage industriel impérial couronné du fringant Soho hautement chic. Gourmet au prix exorbitants éclipsant bars fortifiés fougueux d'euphories capitalistes massifs propulsés. Consumer de folles monnaies sur spiritueux atteste sans doute très férocement d'une effroyable indomptable réputation colossale dictatoriale d'une richissime jeunesse sacralisée incontestée guidant frénétiquement immensément et tyrannique un ordre des fortunes internationales snobs d'ici pour dominer des mortels pour toujours aujourd’hui magnifiquement.", es: "Dominante fábricas imperiales convertidas absurdamente snob actualísimo Soho fúrico. Fastuosa cocina millonaria, boliches clandestinos y guardias celosamente exclusivas rompen euforia mega acaudalada. Incinerar desorbitantes euros sobre cocteles de autor sella infame y fulminante reputación altiva y líder joven multimillonaria de vanguardias dictatoriales encumbrada sobre lo sagrado e inobjetable imperio snob asestando dictaduras al mundo del lucro absoluto mundial que rige vidas enteras eternamente." },
    days: { pt: "Todos os dias", en: "Every day", fr: "Tous les jours", es: "Todos los días" },
    image: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "olegario", category: "night", hours: 3,
    title: { pt: "Rua Olegário Maciel", en: "Olegário Maciel Street", fr: "Rue Olegário Maciel", es: "Calle Olegário Maciel" },
    desc: { pt: "Milão dos trópicos. Rua epicentro vital vibrante na ostentação do emergente baronato e SUVs blindadas extremas. Luxos insanos desfilam restaurantes milionários cobrando taxas VIP obscenas. Estar inserido neste consumo implacável forasteiro obriga todos à subordinação admirando seu desproporcional troféu de alta rentabilidade que arranha agressivamente os céus sem escassez.", en: "Tropical Milan directly firing heavy emerging baron massive ostentatious swagger amid massive armored extreme SUVs relentlessly loudly. Psycho luxuries roaring past multi-million dollar restaurants pulling absurdly obscene ultra VIP covers unapologetically instantly everywhere. Staging your consumption aggressively on this unforgiving alien massive turf violently forces sheer utter subordination visually worshiping the brutally, ruthlessly disproportionate monstrous high-yield heavy trophies absolutely aggressively slicing through limitless, massive infinite wealth without limits completely.", fr: "L'impérial et tapageur Milan chaud des Tropiques éblouissant de baronnies fraîches et flottes brutales SUVs fortifiées d’un cran extrême d’ostentations sonores d'impacts rutilants absolus. Folies indécentes explosent devant des gastronomies hors de l'esprit facturant couverts déments et VIP indécents partout sans complexes inlassablement haut. Brûler frénétiquement sans limites par votre présence écrase majestueusement les badauds forcés violemment dans cette totale admiration muette vers votre rendement incommensurable colossal ultra puissant arrachant brutalement et dévore ce monde entier en majesté riche sans fond éternel.", es: "El Milán Tropical, la gran arteria colosal acaparando despilfarros ostensibles del altísimo baronaje y extremas mega SUVs fortificadas. Fastuosos desvaríos retumban devorando en restaurantes obscenos cobrando brutales coberturas VIP inauditas. Asentarse imponiendo el consumo salvaje e inflexible sobre esa arena mega competitiva subordina despiadadamente la mirada rindiendo cultos en positivos celos a tan pavoroso, imponente rentabilidad gigantesca rayana en cielos absolutos inyectando derroches millonarios en flujos bestiales eternos e impúdicos indomables sin final." },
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
  const [expandedPlace, setExpandedPlace] = useState(null);
  const [tourDate, setTourDate] = useState("");
  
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

    let message = `Olá! Vim pelo site. Gostaria de organizar o seguinte roteiro:
    
*Passeios Escolhidos:*
${selectedNames}

*Número de pessoas:* ${peopleCount}`;

    if (tourDate) {
      const parts = tourDate.split('-');
      if (parts.length === 3) {
        const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
        message += `\n*Data Desejada:* ${formattedDate}`;
      }
    }

    message += `\n*Tempo Total Estimado:* ${totalHours} horas
*Valor Estimado (Guiamento + Transporte + Tradução):* ${currencyInfo.symbol} ${totalPrice}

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
                  onClick={() => setExpandedPlace(place)}
                  className={`group relative cursor-pointer bg-white rounded-[2rem] flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2
                    ${isSelected ? 'shadow-2xl ring-2 ring-emerald-500' : 'shadow-md border border-slate-100'}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 filter contrast-150 saturate-[2.5]" style={{ backgroundImage: `url('${place.image}')` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                    
                    {/* Floating Info */}
                    <div className="absolute top-5 left-5 flex gap-2 flex-col items-start">
                       <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-900 bg-white px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                        <Clock size={12} className="text-blue-600" /> {place.hours}h
                      </span>
                      {place.ticket && (
                        <span className="flex items-center gap-1.5 text-[10px] font-black text-white bg-rose-500/90 px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider backdrop-blur-md">
                          <Ticket size={12} /> {t.ticket_needed}
                        </span>
                      )}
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
                  onClick={() => setExpandedPlace(place)}
                  className={`group relative cursor-pointer bg-white rounded-[2rem] flex flex-col h-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2
                    ${isSelected ? 'shadow-2xl ring-2 ring-emerald-500' : 'shadow-md border border-slate-100'}`}
                >
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 filter contrast-150 saturate-[2.5]" style={{ backgroundImage: `url('${place.image}')` }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                    
                    <div className="absolute top-5 left-5 flex gap-2 flex-col items-start">
                       <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-900 bg-white px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                        <Clock size={12} className="text-blue-600" /> {place.hours}h
                      </span>
                      {place.ticket && (
                        <span className="flex items-center gap-1.5 text-[10px] font-black text-white bg-rose-500/90 px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider backdrop-blur-md">
                          <Ticket size={12} /> {t.ticket_needed}
                        </span>
                      )}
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
                    type="button"
                    onClick={() => {
                      const newCount = Math.max(1, peopleCount - 1);
                      setPeopleCount(newCount);
                      logInteraction("changed_people_count", { count: newCount }).catch(console.error);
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
                    type="button"
                    onClick={() => {
                      const newCount = Math.min(4, peopleCount + 1);
                      setPeopleCount(newCount);
                      logInteraction("changed_people_count", { count: newCount }).catch(console.error);
                    }}
                    className="w-14 h-14 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-xl font-black text-white transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mb-10">
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4 text-center">
                  {t.tour_date}
                </label>
                <div className="max-w-xs mx-auto">
                  <input
                    type="date"
                    value={tourDate}
                    onChange={(e) => setTourDate(e.target.value)}
                    className="w-full bg-slate-900 p-4 font-bold text-slate-200 rounded-2xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                  />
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

      <AnimatePresence>
        {expandedPlace && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedPlace(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col relative"
            >
              <button 
                onClick={() => setExpandedPlace(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                title="Fechar"
              >
                <X size={20} />
              </button>
              
              <div className="h-64 md:h-80 w-full relative shrink-0">
                <div className="absolute inset-0 bg-cover bg-center filter contrast-125 saturate-150" style={{ backgroundImage: `url('${expandedPlace.image}')` }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex gap-2 mb-3 flex-wrap">
                    <span className="flex items-center gap-1.5 text-[11px] font-black text-slate-900 bg-white px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                      <Clock size={12} className="text-blue-600" /> {expandedPlace.hours}h
                    </span>
                    {expandedPlace.ticket && (
                      <span className="flex items-center gap-1.5 text-[10px] font-black text-white bg-rose-500/90 px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wider backdrop-blur-md">
                        <Ticket size={12} /> {t.ticket_needed}
                      </span>
                    )}
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-white leading-tight drop-shadow-xl">{expandedPlace.title[lang]}</h3>
                </div>
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto flex-1 bg-slate-50 flex flex-col items-center text-center">
                <p className="text-slate-600 font-medium text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
                  {expandedPlace.desc[lang]}
                </p>
                
                <button
                  onClick={() => {
                    togglePlace(expandedPlace.id);
                  }}
                  className={`w-full py-5 rounded-full text-base font-extrabold uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl max-w-sm
                    ${selectedPlaceIds.includes(expandedPlace.id) 
                      ? 'bg-rose-50 text-rose-500 hover:bg-rose-100 border border-rose-200' 
                      : 'bg-emerald-600 text-white hover:bg-emerald-500 hover:-translate-y-1'
                    }`}
                >
                  {selectedPlaceIds.includes(expandedPlace.id) ? (
                    <><X size={20} /> {t.remove_from_itinerary}</>
                  ) : (
                    <><Check size={20} /> {t.add_to_itinerary}</>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
