/* =====================================================================
   v24 · MODO PERRO («Camino con perro») y vídeo de cada modo
   - Cabecera: tres botones a pie · con perro · en bici (el activo en verde)
   - Al abrir la sección Camino: vídeo del modo (andar, con perro, en bici)
   - Guía del Camino con perro: tu perro, documentación, normas PPP,
     credencial canina, dormir, etapas, salud, veterinario, transporte, mochila
   - Compañeros con perro: insignia 🐾 y primero en el modo perro
   ===================================================================== */

/* ---------- textos ---------- */
(function(){
 var es={
  dg_walk:"A pie",dg_dog:"Con perro",dg_bike:"En bici",dg_on:"Modo con perro activado 🐾",dg_off:"Modo con perro desactivado",
  dg_t:"Camino con perro",dg_s:"Todo lo que necesitas para peregrinar con tu perro",dg_open:"Guía del Camino con perro",dg_open_s:"Tu perro, normas, dónde dormir, salud y veterinario",
  dg_back:"Volver",dg_badge:"Con perro",dg_vid_dog:"Camino con perro",dg_vid_walk:"Camino a pie",dg_vid_bike:"Camino en bici",dg_sound:"Activar sonido",
  dg_my:"Mi perro",dg_name:"Nombre",dg_breed:"Raza",dg_other:"Otra / mestizo",dg_kg:"Peso (kg)",dg_age:"Edad (años)",dg_save:"Guardar",dg_saved:"Datos de tu perro guardados",
  dg_ppp_t:"Raza considerada potencialmente peligrosa (PPP)",
  dg_ppp:"En España esta raza está en la lista de perros potencialmente peligrosos (Ley 50/1999 y Real Decreto 287/2002, que siguen en vigor). Para pasear con él por el Camino necesitas:",
  dg_ppp_l:["Licencia administrativa de tenencia de PPP a tu nombre","Inscripción en el registro municipal de PPP","Seguro de responsabilidad civil (mínimo 120.000 €)","Bozal y correa no extensible de menos de 2 m en todo espacio público","Llevar contigo la licencia y la certificación del registro","Solo un perro PPP por persona a la vez"],
  dg_docs:"Documentación",dg_docs_l:["Microchip con tus datos actualizados","Cartilla o pasaporte con la vacuna de la rabia al día","Desparasitación interna y externa reciente","Seguro de responsabilidad civil (muy recomendable para cualquier perro; la Ley 7/2023 lo exigirá a todos cuando se apruebe su reglamento)","Credencial canina para ir sellándola"],
  dg_cred:"Credencial canina y «Perregrina»",
  dg_cred_p:"Desde 2018 la Asociación Protectora de Animais do Camiño (APACA) expide la credencial canina. Se sella en el Camino como la tuya y, al llegar a Santiago, tu perro recibe la «Perregrina» o Compostela canina. Es un documento solidario, no oficial de la Catedral. Precio orientativo: unos 3 € cada una o un pack. La recogida en Santiago se coordina con APACA.",
  dg_sleep:"Dónde dormir",
  dg_sleep_p:"Los albergues públicos no admiten perros (solo perros de asistencia). Muchos albergues privados, pensiones, hoteles y casas rurales sí los aceptan, a veces con límite de tamaño o un suplemento. Confirma siempre antes y reserva con antelación, sobre todo en verano.",
  dg_sleep_b:"Ver alojamientos",
  dg_stage:"Etapas y ritmo",
  dg_stage_l:["Lo más llevadero: los últimos 100 km (por ejemplo, Sarria–Santiago), por caminos rurales","Etapas algo más cortas que las tuyas de siempre: unos 15–20 km, con descansos","Mejor primavera u otoño; en verano camina temprano y evita las horas de calor","Entrénalo antes con caminatas largas progresivas"],
  dg_health:"Salud en ruta",
  dg_health_l:["Revisa las almohadillas cada noche; crema protectora y botines si hay asfalto o piedra","Agua frecuente y poco a poco; si llega muy agitado, deja que se calme antes de beber mucho","Calor: sombra, mójale el cuerpo y nunca lo dejes en un coche al sol","Garrapatas y espigas: revisa orejas, patas y entre los dedos al final del día; collar o pipeta antiparasitaria","Átalo cerca de ganado, carreteras, pueblos y otros perros"],
  dg_vet:"Veterinario",dg_vet_near:"Veterinario cerca",dg_vet_24:"Urgencias 24 h",dg_vet_p:"Abre el mapa con los veterinarios más cercanos a donde estás.",
  dg_move:"Transporte",
  dg_move_p:"Renfe admite desde el 21 de julio de 2026 perros de hasta 40 kg en AVE, Avlo, Alvia, Euromed, Intercity, Avant y Media Distancia, con un suplemento de unos 40 €, plazas limitadas (2 perros grandes por tren), correa y bozal. En autobuses y taxis depende de cada empresa: pregunta antes. Si contratas transporte de mochila, confirma que no hay problema con tus cosas del perro.",
  dg_bag:"Mochila del perro",dg_bag_l:["Arnés y correa","Bozal (obligatorio si es PPP)","Cuenco plegable y agua extra","Su comida de siempre, en raciones","Bolsas para recoger","Toalla de secado rápido","Botiquín: vendas, suero, pinzas para garrapatas","Crema y botines para las almohadillas","Chubasquero o manta","Luz o reflectante para el collar"],
  dg_mates:"Compañeros con perro",dg_mates_b:"Ver compañeros con perro",dg_mates_p:"En el modo con perro verás primero a los peregrinos que también van con perro (🐾).",
  dg_foot:"Información orientativa revisada en diciembre de 2026. Normas: Ley 50/1999 y Real Decreto 287/2002 (PPP), Ley 7/2023 de bienestar animal y Ley 4/2017 de Galicia. Confirma los detalles con tu veterinario, tu ayuntamiento y cada alojamiento.",
  dg_card_s:"Normas, dónde dormir, salud y veterinario"
 };
 var en={
  dg_walk:"On foot",dg_dog:"With dog",dg_bike:"By bike",dg_on:"Dog mode on 🐾",dg_off:"Dog mode off",
  dg_t:"Camino with your dog",dg_s:"Everything you need to walk the Camino with your dog",dg_open:"Camino with your dog guide",dg_open_s:"Your dog, rules, where to sleep, health and vets",
  dg_back:"Back",dg_badge:"With dog",dg_vid_dog:"Camino with dog",dg_vid_walk:"Camino on foot",dg_vid_bike:"Camino by bike",dg_sound:"Turn sound on",
  dg_my:"My dog",dg_name:"Name",dg_breed:"Breed",dg_other:"Other / mixed",dg_kg:"Weight (kg)",dg_age:"Age (years)",dg_save:"Save",dg_saved:"Your dog's details are saved",
  dg_ppp_t:"Breed classed as potentially dangerous (PPP)",
  dg_ppp:"In Spain this breed is on the list of potentially dangerous dogs (Law 50/1999 and Royal Decree 287/2002, still in force). To walk it on the Camino you need:",
  dg_ppp_l:["A PPP ownership licence in your name","Registration in the municipal PPP register","Third-party liability insurance (at least €120,000)","Muzzle and a non-extendable lead under 2 m in all public places","Carry the licence and the registration certificate","Only one PPP dog per person at a time"],
  dg_docs:"Documents",dg_docs_l:["Microchip with up-to-date owner details","Health card or pet passport with rabies vaccination up to date","Recent internal and external deworming","Third-party liability insurance (highly recommended for any dog; Law 7/2023 will require it for all dogs once its regulation is approved)","Canine credential to collect stamps"],
  dg_cred:"Canine credential and «Perregrina»",
  dg_cred_p:"Since 2018 the animal protection association APACA issues the canine credential. It is stamped along the Camino like yours and, in Santiago, your dog receives the «Perregrina» or canine Compostela. It is a charity document, not an official Cathedral one. Guide price: around €3 each or a pack. Collection in Santiago is arranged with APACA.",
  dg_sleep:"Where to sleep",
  dg_sleep_p:"Public albergues do not accept dogs (assistance dogs only). Many private albergues, guesthouses, hotels and rural houses do, sometimes with size limits or a surcharge. Always confirm first and book ahead, especially in summer.",
  dg_sleep_b:"See accommodation",
  dg_stage:"Stages and pace",
  dg_stage_l:["Easiest: the last 100 km (e.g. Sarria–Santiago), on rural paths","Somewhat shorter stages than usual: about 15–20 km, with breaks","Best in spring or autumn; in summer start early and avoid the hottest hours","Train beforehand with gradually longer walks"],
  dg_health:"Health on the way",
  dg_health_l:["Check the paw pads every night; protective balm and booties on asphalt or stone","Water often and little by little; if very excited, let it calm down before drinking a lot","Heat: shade, wet its body and never leave it in a car in the sun","Ticks and grass seeds: check ears, paws and between toes at the end of the day; anti-parasite collar or pipette","Keep it on the lead near livestock, roads, villages and other dogs"],
  dg_vet:"Vet",dg_vet_near:"Vet nearby",dg_vet_24:"24 h emergency",dg_vet_p:"Opens the map with the vets closest to where you are.",
  dg_move:"Transport",
  dg_move_p:"Since 21 July 2026 Renfe accepts dogs up to 40 kg on AVE, Avlo, Alvia, Euromed, Intercity, Avant and Media Distancia trains, with a supplement of about €40, limited places (2 large dogs per train), lead and muzzle. Buses and taxis depend on each company: ask first. If you use a bag transfer service, check your dog's things are fine too.",
  dg_bag:"Dog's backpack",dg_bag_l:["Harness and lead","Muzzle (compulsory if PPP)","Folding bowl and extra water","Its usual food, in portions","Poop bags","Quick-dry towel","First aid: bandages, saline, tick tweezers","Paw balm and booties","Raincoat or blanket","Collar light or reflector"],
  dg_mates:"Pilgrims with dogs",dg_mates_b:"See pilgrims with dogs",dg_mates_p:"In dog mode you will see first the pilgrims who also walk with a dog (🐾).",
  dg_foot:"Guidance reviewed in December 2026. Rules: Law 50/1999 and Royal Decree 287/2002 (PPP), Animal Welfare Law 7/2023 and Galician Law 4/2017. Check details with your vet, the town hall and each accommodation.",
  dg_card_s:"Rules, where to sleep, health and vets"
 };
 var gl={dg_walk:"A pé",dg_dog:"Con can",dg_bike:"En bici",dg_on:"Modo con can activado 🐾",dg_off:"Modo con can desactivado",
  dg_t:"Camiño con can",dg_s:"Todo o que precisas para peregrinar co teu can",dg_open:"Guía do Camiño con can",dg_open_s:"O teu can, normas, onde durmir, saúde e veterinario",
  dg_back:"Volver",dg_badge:"Con can",dg_vid_dog:"Camiño con can",dg_vid_walk:"Camiño a pé",dg_vid_bike:"Camiño en bici",dg_sound:"Activar o son",
  dg_my:"O meu can",dg_name:"Nome",dg_breed:"Raza",dg_other:"Outra / mestizo",dg_kg:"Peso (kg)",dg_age:"Idade (anos)",dg_save:"Gardar",dg_saved:"Gardáronse os datos do teu can",
  dg_ppp_t:"Raza considerada potencialmente perigosa (PPP)",
  dg_ppp:"En España esta raza está na lista de cans potencialmente perigosos (Lei 50/1999 e Real decreto 287/2002, que seguen en vigor). Para pasear con el polo Camiño precisas:",
  dg_ppp_l:["Licenza administrativa de tenza de PPP ao teu nome","Inscrición no rexistro municipal de PPP","Seguro de responsabilidade civil (mínimo 120.000 €)","Bozo e correa non extensible de menos de 2 m en todo espazo público","Levar contigo a licenza e a certificación do rexistro","Só un can PPP por persoa á vez"],
  dg_docs:"Documentación",dg_docs_l:["Microchip cos teus datos actualizados","Cartilla ou pasaporte coa vacina da rabia ao día","Desparasitación interna e externa recente","Seguro de responsabilidade civil (moi recomendable para calquera can; a Lei 7/2023 esixirallo a todos cando se aprobe o seu regulamento)","Credencial canina para ir selándoa"],
  dg_cred:"Credencial canina e «Perregrina»",
  dg_cred_p:"Dende 2018 a Asociación Protectora de Animais do Camiño (APACA) expide a credencial canina. Sélase no Camiño coma a túa e, ao chegar a Santiago, o teu can recibe a «Perregrina» ou Compostela canina. É un documento solidario, non oficial da Catedral. Prezo orientativo: uns 3 € cada unha ou un paquete. A recollida en Santiago coordínase coa APACA.",
  dg_sleep:"Onde durmir",
  dg_sleep_p:"Os albergues públicos non admiten cans (só cans de asistencia). Moitos albergues privados, pensións, hoteis e casas rurais si os aceptan, ás veces con límite de tamaño ou cun suplemento. Confirma sempre antes e reserva con antelación, sobre todo no verán.",
  dg_sleep_b:"Ver aloxamentos",
  dg_stage:"Etapas e ritmo",
  dg_stage_l:["O máis levadeiro: os últimos 100 km (por exemplo, Sarria–Santiago), por camiños rurais","Etapas algo máis curtas cás túas de sempre: uns 15–20 km, con descansos","Mellor primavera ou outono; no verán camiña cedo e evita as horas de calor","Adéstrao antes con camiñadas longas progresivas"],
  dg_health:"Saúde no camiño",
  dg_health_l:["Revisa as almofadas das patas cada noite; crema protectora e botíns se hai asfalto ou pedra","Auga a miúdo e pouco a pouco; se chega moi axitado, deixa que se calme antes de beber moito","Calor: sombra, móllalle o corpo e nunca o deixes nun coche ao sol","Carrachas e espigas: revisa orellas, patas e entre os dedos ao final do día; colar ou pipeta antiparasitaria","Átao preto do gando, das estradas, das vilas e doutros cans"],
  dg_vet:"Veterinario",dg_vet_near:"Veterinario preto",dg_vet_24:"Urxencias 24 h",dg_vet_p:"Abre o mapa cos veterinarios máis próximos a onde estás.",
  dg_move:"Transporte",
  dg_move_p:"Renfe admite dende o 21 de xullo de 2026 cans de ata 40 kg en AVE, Avlo, Alvia, Euromed, Intercity, Avant e Media Distancia, cun suplemento duns 40 €, prazas limitadas (2 cans grandes por tren), correa e bozo. En autobuses e taxis depende de cada empresa: pregunta antes. Se contratas transporte de mochila, confirma que non hai problema coas cousas do can.",
  dg_bag:"Mochila do can",dg_bag_l:["Arnés e correa","Bozo (obrigatorio se é PPP)","Cunca pregable e auga extra","A súa comida de sempre, en racións","Bolsas para recoller","Toalla de secado rápido","Caixa de primeiros auxilios: vendas, soro, pinzas para carrachas","Crema e botíns para as almofadas","Chuvasqueiro ou manta","Luz ou reflector para o colar"],
  dg_mates:"Compañeiros con can",dg_mates_b:"Ver compañeiros con can",dg_mates_p:"No modo con can verás primeiro os peregrinos que tamén van con can (🐾).",
  dg_foot:"Información orientativa revisada en decembro de 2026. Normas: Lei 50/1999 e Real decreto 287/2002 (PPP), Lei 7/2023 de benestar animal e Lei 4/2017 de Galicia. Confirma os detalles co teu veterinario, o teu concello e cada aloxamento.",
  dg_card_s:"Normas, onde durmir, saúde e veterinario"};
 var OT={
 pt:{dg_dog:"Com cão",dg_on:"Modo com cão ativado 🐾",dg_off:"Modo com cão desativado",
  dg_t:"Caminho com cão",dg_s:"Tudo o que precisas para peregrinar com o teu cão",dg_open:"Guia do Caminho com cão",dg_open_s:"O teu cão, regras, onde dormir, saúde e veterinário",
  dg_back:"Voltar",dg_badge:"Com cão",dg_vid_dog:"Caminho com cão",dg_vid_walk:"Caminho a pé",dg_vid_bike:"Caminho de bicicleta",dg_sound:"Ativar som",
  dg_my:"O meu cão",dg_name:"Nome",dg_breed:"Raça",dg_other:"Outra / rafeiro",dg_kg:"Peso (kg)",dg_age:"Idade (anos)",dg_save:"Guardar",dg_saved:"Dados do teu cão guardados",
  dg_ppp_t:"Raça considerada potencialmente perigosa (PPP)",
  dg_ppp:"Em Espanha, esta raça está na lista de cães potencialmente perigosos (Lei 50/1999 e Real Decreto 287/2002, que continuam em vigor). Para passeares com ele no Caminho precisas de:",
  dg_ppp_l:["Licença administrativa de detenção de PPP em teu nome","Inscrição no registo municipal de PPP","Seguro de responsabilidade civil (mínimo 120 000 €)","Açaime e trela não extensível com menos de 2 m em todo o espaço público","Levar contigo a licença e a certidão do registo","Só um cão PPP por pessoa de cada vez"],
  dg_docs:"Documentação",dg_docs_l:["Microchip com os teus dados atualizados","Boletim sanitário ou passaporte com a vacina da raiva em dia","Desparasitação interna e externa recente","Seguro de responsabilidade civil (muito recomendável para qualquer cão; a Lei 7/2023 vai exigi-lo a todos quando o seu regulamento for aprovado)","Credencial canina para ir carimbando"],
  dg_cred:"Credencial canina e «Perregrina»",
  dg_cred_p:"Desde 2018, a Asociación Protectora de Animais do Camiño (APACA) emite a credencial canina. É carimbada no Caminho como a tua e, ao chegar a Santiago, o teu cão recebe a «Perregrina», a Compostela canina. É um documento solidário, não oficial da Catedral. Preço indicativo: cerca de 3 € cada uma ou um pack. A recolha em Santiago é combinada com a APACA.",
  dg_sleep:"Onde dormir",
  dg_sleep_p:"Os albergues públicos não aceitam cães (só cães de assistência). Muitos albergues privados, pensões, hotéis e casas rurais aceitam-nos, por vezes com limite de tamanho ou um suplemento. Confirma sempre antes e reserva com antecedência, sobretudo no verão.",
  dg_sleep_b:"Ver alojamentos",
  dg_stage:"Etapas e ritmo",
  dg_stage_l:["O mais fácil: os últimos 100 km (por exemplo, Sarria–Santiago), por caminhos rurais","Etapas um pouco mais curtas do que as tuas habituais: cerca de 15–20 km, com pausas","Melhor na primavera ou no outono; no verão caminha cedo e evita as horas de calor","Treina-o antes com caminhadas cada vez mais longas"],
  dg_health:"Saúde pelo caminho",
  dg_health_l:["Verifica as almofadas das patas todas as noites; creme protetor e botas se houver asfalto ou pedra","Água com frequência e aos poucos; se chegar muito agitado, deixa-o acalmar antes de beber muito","Calor: sombra, molha-lhe o corpo e nunca o deixes num carro ao sol","Carraças e espigas: verifica orelhas, patas e entre os dedos ao fim do dia; coleira ou pipeta antiparasitária","Leva-o pela trela perto de gado, estradas, povoações e outros cães"],
  dg_vet:"Veterinário",dg_vet_near:"Veterinário perto",dg_vet_24:"Urgências 24 h",dg_vet_p:"Abre o mapa com os veterinários mais próximos de onde estás.",
  dg_move:"Transporte",
  dg_move_p:"Desde 21 de julho de 2026, a Renfe aceita cães até 40 kg nos comboios AVE, Avlo, Alvia, Euromed, Intercity, Avant e Media Distancia, com um suplemento de cerca de 40 €, lugares limitados (2 cães grandes por comboio), trela e açaime. Em autocarros e táxis depende de cada empresa: pergunta antes. Se contratares transporte de mochila, confirma que não há problema com as coisas do cão.",
  dg_bag:"Mochila do cão",dg_bag_l:["Peitoral e trela","Açaime (obrigatório se for PPP)","Taça dobrável e água extra","A comida habitual, em doses","Sacos para apanhar os dejetos","Toalha de secagem rápida","Kit de primeiros socorros: ligaduras, soro, pinça para carraças","Creme e botas para as almofadas das patas","Impermeável ou manta","Luz ou refletor para a coleira"],
  dg_mates:"Companheiros com cão",dg_mates_b:"Ver companheiros com cão",dg_mates_p:"No modo com cão vais ver primeiro os peregrinos que também levam cão (🐾).",
  dg_foot:"Informação indicativa revista em dezembro de 2026. Normas: Lei 50/1999 e Real Decreto 287/2002 (PPP), Lei 7/2023 de bem-estar animal e Lei 4/2017 da Galiza. Confirma os pormenores com o teu veterinário, a câmara municipal e cada alojamento.",
  dg_card_s:"Regras, onde dormir, saúde e veterinário"},
 fr:{dg_dog:"Avec chien",dg_on:"Mode avec chien activé 🐾",dg_off:"Mode avec chien désactivé",
  dg_t:"Le Chemin avec votre chien",dg_s:"Tout ce qu’il vous faut pour faire le pèlerinage avec votre chien",dg_open:"Guide du Chemin avec chien",dg_open_s:"Votre chien, règles, hébergement, santé et vétérinaire",
  dg_back:"Retour",dg_badge:"Avec chien",dg_vid_dog:"Le Chemin avec chien",dg_vid_walk:"Le Chemin à pied",dg_vid_bike:"Le Chemin à vélo",dg_sound:"Activer le son",
  dg_my:"Mon chien",dg_name:"Nom",dg_breed:"Race",dg_other:"Autre / croisé",dg_kg:"Poids (kg)",dg_age:"Âge (ans)",dg_save:"Enregistrer",dg_saved:"Infos de votre chien enregistrées",
  dg_ppp_t:"Race considérée comme potentiellement dangereuse (PPP)",
  dg_ppp:"En Espagne, cette race figure sur la liste des chiens potentiellement dangereux (loi 50/1999 et décret royal 287/2002, toujours en vigueur). Pour le promener sur le Chemin, il vous faut :",
  dg_ppp_l:["Une licence administrative de détention de PPP à votre nom","L’inscription au registre municipal des PPP","Une assurance responsabilité civile (120 000 € minimum)","Muselière et laisse non extensible de moins de 2 m dans tout espace public","Avoir sur vous la licence et le certificat d’inscription","Un seul chien PPP par personne à la fois"],
  dg_docs:"Documents",dg_docs_l:["Puce électronique avec vos coordonnées à jour","Carnet de santé ou passeport avec le vaccin antirabique à jour","Vermifuge et traitement antiparasitaire externe récents","Assurance responsabilité civile (vivement conseillée pour tout chien ; la loi 7/2023 l’imposera à tous dès l’adoption de son règlement)","Crédenciale canine à faire tamponner"],
  dg_cred:"Crédenciale canine et « Perregrina »",
  dg_cred_p:"Depuis 2018, l’association de protection animale APACA (Asociación Protectora de Animais do Camiño) délivre la crédenciale canine. Elle se tamponne sur le Chemin comme la vôtre et, à Santiago, votre chien reçoit la « Perregrina », la Compostela canine. C’est un document solidaire, non officiel de la cathédrale. Prix indicatif : environ 3 € l’unité, ou en lot. Le retrait à Santiago s’organise avec l’APACA.",
  dg_sleep:"Où dormir",
  dg_sleep_p:"Les albergues publics n’acceptent pas les chiens (seulement les chiens d’assistance). Beaucoup d’albergues privés, pensions, hôtels et gîtes ruraux les acceptent, parfois avec une limite de taille ou un supplément. Confirmez toujours avant et réservez à l’avance, surtout en été.",
  dg_sleep_b:"Voir les hébergements",
  dg_stage:"Étapes et rythme",
  dg_stage_l:["Le plus facile : les 100 derniers km (par exemple Sarria–Santiago), sur des chemins ruraux","Des étapes un peu plus courtes que d’habitude : environ 15–20 km, avec des pauses","Plutôt au printemps ou en automne ; en été, partez tôt et évitez les heures chaudes","Entraînez-le avant avec des randonnées de plus en plus longues"],
  dg_health:"Santé en route",
  dg_health_l:["Vérifiez ses coussinets chaque soir ; baume protecteur et bottines sur l’asphalte ou les pierres","De l’eau souvent et par petites quantités ; s’il arrive très agité, laissez-le se calmer avant de boire beaucoup","Chaleur : de l’ombre, mouillez-lui le corps et ne le laissez jamais dans une voiture au soleil","Tiques et épillets : vérifiez oreilles, pattes et entre les doigts en fin de journée ; collier ou pipette antiparasitaire","Tenez-le en laisse près du bétail, des routes, des villages et des autres chiens"],
  dg_vet:"Vétérinaire",dg_vet_near:"Vétérinaire proche",dg_vet_24:"Urgences 24 h/24",dg_vet_p:"Ouvre la carte avec les vétérinaires les plus proches de vous.",
  dg_move:"Transport",
  dg_move_p:"Depuis le 21 juillet 2026, la Renfe accepte les chiens jusqu’à 40 kg dans les trains AVE, Avlo, Alvia, Euromed, Intercity, Avant et Media Distancia, avec un supplément d’environ 40 €, des places limitées (2 grands chiens par train), laisse et muselière. Pour les bus et les taxis, cela dépend de chaque compagnie : renseignez-vous avant. Si vous utilisez un service de transport de sacs, vérifiez que les affaires du chien ne posent pas de problème.",
  dg_bag:"Sac du chien",dg_bag_l:["Harnais et laisse","Muselière (obligatoire si PPP)","Gamelle pliable et eau en plus","Sa nourriture habituelle, en portions","Sacs à déjections","Serviette à séchage rapide","Trousse de secours : bandes, sérum physiologique, tire-tiques","Baume et bottines pour les coussinets","Imperméable ou couverture","Lumière ou réflecteur pour le collier"],
  dg_mates:"Pèlerins avec chien",dg_mates_b:"Voir les pèlerins avec chien",dg_mates_p:"En mode avec chien, vous verrez d’abord les pèlerins qui marchent aussi avec un chien (🐾).",
  dg_foot:"Informations indicatives vérifiées en décembre 2026. Textes : loi 50/1999 et décret royal 287/2002 (PPP), loi 7/2023 sur le bien-être animal et loi 4/2017 de Galice. Vérifiez les détails auprès de votre vétérinaire, de la mairie et de chaque hébergement.",
  dg_card_s:"Règles, hébergement, santé et vétérinaire"},
 de:{dg_dog:"Mit Hund",dg_on:"Hundemodus an 🐾",dg_off:"Hundemodus aus",
  dg_t:"Camino mit Hund",dg_s:"Alles, was du für die Pilgerreise mit deinem Hund brauchst",dg_open:"Ratgeber: Camino mit Hund",dg_open_s:"Dein Hund, Regeln, Unterkunft, Gesundheit und Tierarzt",
  dg_back:"Zurück",dg_badge:"Mit Hund",dg_vid_dog:"Camino mit Hund",dg_vid_walk:"Camino zu Fuß",dg_vid_bike:"Camino mit dem Rad",dg_sound:"Ton einschalten",
  dg_my:"Mein Hund",dg_name:"Name",dg_breed:"Rasse",dg_other:"Andere / Mischling",dg_kg:"Gewicht (kg)",dg_age:"Alter (Jahre)",dg_save:"Speichern",dg_saved:"Daten deines Hundes gespeichert",
  dg_ppp_t:"Als potenziell gefährlich eingestufte Rasse (PPP)",
  dg_ppp:"In Spanien steht diese Rasse auf der Liste der potenziell gefährlichen Hunde (Gesetz 50/1999 und Königliches Dekret 287/2002, weiterhin gültig). Um mit ihm auf dem Camino unterwegs zu sein, brauchst du:",
  dg_ppp_l:["Eine behördliche PPP-Haltungserlaubnis auf deinen Namen","Eintrag im kommunalen PPP-Register","Haftpflichtversicherung (mindestens 120.000 €)","Maulkorb und nicht ausziehbare Leine unter 2 m an allen öffentlichen Orten","Erlaubnis und Registerbescheinigung immer dabeihaben","Nur ein PPP-Hund pro Person gleichzeitig"],
  dg_docs:"Dokumente",dg_docs_l:["Mikrochip mit aktuellen Halterdaten","Impfpass oder EU-Heimtierausweis mit gültiger Tollwutimpfung","Aktuelle Entwurmung und aktueller Zecken- und Flohschutz","Haftpflichtversicherung (für jeden Hund dringend empfohlen; das Gesetz 7/2023 schreibt sie für alle vor, sobald die Durchführungsverordnung verabschiedet ist)","Hunde-Pilgerpass zum Stempeln"],
  dg_cred:"Hunde-Pilgerpass und „Perregrina“",
  dg_cred_p:"Seit 2018 stellt der Tierschutzverein APACA (Asociación Protectora de Animais do Camiño) den Hunde-Pilgerpass aus. Er wird unterwegs gestempelt wie deiner, und in Santiago bekommt dein Hund die „Perregrina“, die Compostela für Hunde. Es ist eine Spendenurkunde, keine offizielle Urkunde der Kathedrale. Richtpreis: etwa 3 € pro Stück oder im Paket. Die Abholung in Santiago wird mit APACA abgesprochen.",
  dg_sleep:"Übernachten",
  dg_sleep_p:"Öffentliche Herbergen nehmen keine Hunde auf (nur Assistenzhunde). Viele private Herbergen, Pensionen, Hotels und Landhäuser schon, manchmal mit Größenbeschränkung oder Aufpreis. Frag immer vorher nach und buche rechtzeitig, vor allem im Sommer.",
  dg_sleep_b:"Unterkünfte ansehen",
  dg_stage:"Etappen und Tempo",
  dg_stage_l:["Am leichtesten: die letzten 100 km (z. B. Sarria–Santiago), auf Feldwegen","Etwas kürzere Etappen als sonst: etwa 15–20 km, mit Pausen","Am besten Frühling oder Herbst; im Sommer früh losgehen und die heißen Stunden meiden","Vorher mit immer längeren Wanderungen trainieren"],
  dg_health:"Gesundheit unterwegs",
  dg_health_l:["Jeden Abend die Pfotenballen prüfen; Pfotenbalsam und Hundeschuhe auf Asphalt oder Stein","Oft und in kleinen Mengen Wasser geben; kommt er sehr aufgeregt an, lass ihn erst zur Ruhe kommen, bevor er viel trinkt","Hitze: Schatten suchen, das Fell nass machen und ihn nie im Auto in der Sonne lassen","Zecken und Grannen: abends Ohren, Pfoten und Zehenzwischenräume kontrollieren; Parasitenhalsband oder Spot-on","An der Leine führen bei Weidevieh, Straßen, Dörfern und anderen Hunden"],
  dg_vet:"Tierarzt",dg_vet_near:"Tierarzt in der Nähe",dg_vet_24:"24-h-Notdienst",dg_vet_p:"Öffnet die Karte mit den Tierärzten in deiner Nähe.",
  dg_move:"Transport",
  dg_move_p:"Seit dem 21. Juli 2026 nimmt Renfe Hunde bis 40 kg in AVE, Avlo, Alvia, Euromed, Intercity, Avant und Media Distancia mit, gegen einen Aufpreis von etwa 40 €, bei begrenzten Plätzen (2 große Hunde pro Zug), mit Leine und Maulkorb. Bei Bussen und Taxis hängt es vom Unternehmen ab: frag vorher. Wenn du einen Gepäcktransport buchst, kläre, ob die Sachen deines Hundes mitkönnen.",
  dg_bag:"Hunderucksack",dg_bag_l:["Geschirr und Leine","Maulkorb (Pflicht bei PPP)","Faltnapf und extra Wasser","Sein gewohntes Futter, portioniert","Kotbeutel","Schnelltrocknendes Handtuch","Erste Hilfe: Verbände, Kochsalzlösung, Zeckenzange","Pfotenbalsam und Hundeschuhe","Regenmantel oder Decke","Licht oder Reflektor fürs Halsband"],
  dg_mates:"Pilger mit Hund",dg_mates_b:"Pilger mit Hund ansehen",dg_mates_p:"Im Hundemodus siehst du zuerst die Pilger, die auch mit Hund unterwegs sind (🐾).",
  dg_foot:"Orientierungshilfe, Stand Dezember 2026. Rechtsgrundlagen: Gesetz 50/1999 und Königliches Dekret 287/2002 (PPP), Tierschutzgesetz 7/2023 und galicisches Gesetz 4/2017. Kläre die Details mit deinem Tierarzt, der Gemeinde und jeder Unterkunft.",
  dg_card_s:"Regeln, Unterkunft, Gesundheit und Tierarzt"},
 it:{dg_dog:"Con cane",dg_on:"Modalità con cane attivata 🐾",dg_off:"Modalità con cane disattivata",
  dg_t:"Cammino con il cane",dg_s:"Tutto ciò che ti serve per il pellegrinaggio con il tuo cane",dg_open:"Guida al Cammino con il cane",dg_open_s:"Il tuo cane, regole, dove dormire, salute e veterinario",
  dg_back:"Indietro",dg_badge:"Con cane",dg_vid_dog:"Cammino con il cane",dg_vid_walk:"Cammino a piedi",dg_vid_bike:"Cammino in bici",dg_sound:"Attiva l’audio",
  dg_my:"Il mio cane",dg_name:"Nome",dg_breed:"Razza",dg_other:"Altra / meticcio",dg_kg:"Peso (kg)",dg_age:"Età (anni)",dg_save:"Salva",dg_saved:"Dati del tuo cane salvati",
  dg_ppp_t:"Razza considerata potenzialmente pericolosa (PPP)",
  dg_ppp:"In Spagna questa razza è nell’elenco dei cani potenzialmente pericolosi (Legge 50/1999 e Regio Decreto 287/2002, tuttora in vigore). Per portarlo sul Cammino ti servono:",
  dg_ppp_l:["Licenza amministrativa per la detenzione di PPP a tuo nome","Iscrizione al registro comunale dei PPP","Assicurazione di responsabilità civile (minimo 120.000 €)","Museruola e guinzaglio non estensibile di meno di 2 m in ogni spazio pubblico","Avere con te la licenza e il certificato di iscrizione","Un solo cane PPP per persona alla volta"],
  dg_docs:"Documenti",dg_docs_l:["Microchip con i tuoi dati aggiornati","Libretto sanitario o passaporto con la vaccinazione antirabbica valida","Sverminazione e trattamento antiparassitario esterno recenti","Assicurazione di responsabilità civile (molto consigliata per qualsiasi cane; la Legge 7/2023 la renderà obbligatoria per tutti quando verrà approvato il regolamento)","Credenziale canina da far timbrare"],
  dg_cred:"Credenziale canina e «Perregrina»",
  dg_cred_p:"Dal 2018 l’associazione animalista APACA (Asociación Protectora de Animais do Camiño) rilascia la credenziale canina. Si timbra lungo il Cammino come la tua e, all’arrivo a Santiago, il tuo cane riceve la «Perregrina», la Compostela canina. È un documento solidale, non ufficiale della Cattedrale. Prezzo indicativo: circa 3 € l’una o in pacchetto. Il ritiro a Santiago si concorda con APACA.",
  dg_sleep:"Dove dormire",
  dg_sleep_p:"Gli albergue pubblici non accettano cani (solo cani d’assistenza). Molti albergue privati, pensioni, hotel e case rurali invece sì, a volte con limiti di taglia o un supplemento. Conferma sempre prima e prenota in anticipo, soprattutto d’estate.",
  dg_sleep_b:"Vedi alloggi",
  dg_stage:"Tappe e ritmo",
  dg_stage_l:["La parte più facile: gli ultimi 100 km (per esempio Sarria–Santiago), su strade di campagna","Tappe un po’ più corte del solito: circa 15–20 km, con pause","Meglio primavera o autunno; d’estate cammina presto ed evita le ore calde","Allenalo prima con camminate via via più lunghe"],
  dg_health:"Salute in cammino",
  dg_health_l:["Controlla i cuscinetti ogni sera; crema protettiva e scarpette su asfalto o pietra","Acqua spesso e poca per volta; se arriva molto agitato, lascialo calmare prima di bere tanto","Caldo: ombra, bagnagli il corpo e non lasciarlo mai in auto al sole","Zecche e forasacchi: controlla orecchie, zampe e tra le dita a fine giornata; collare o pipetta antiparassitaria","Tienilo al guinzaglio vicino a bestiame, strade, paesi e altri cani"],
  dg_vet:"Veterinario",dg_vet_near:"Veterinario vicino",dg_vet_24:"Urgenze 24 h",dg_vet_p:"Apre la mappa con i veterinari più vicini a dove ti trovi.",
  dg_move:"Trasporti",
  dg_move_p:"Dal 21 luglio 2026 Renfe accetta cani fino a 40 kg su AVE, Avlo, Alvia, Euromed, Intercity, Avant e Media Distancia, con un supplemento di circa 40 €, posti limitati (2 cani grandi per treno), guinzaglio e museruola. Su autobus e taxi dipende da ogni compagnia: chiedi prima. Se prenoti il trasporto zaino, verifica che non ci siano problemi con le cose del cane.",
  dg_bag:"Zaino del cane",dg_bag_l:["Pettorina e guinzaglio","Museruola (obbligatoria se PPP)","Ciotola pieghevole e acqua in più","Il suo cibo abituale, in porzioni","Sacchetti per raccogliere","Asciugamano ad asciugatura rapida","Kit di pronto soccorso: bende, soluzione fisiologica, pinzetta per zecche","Crema e scarpette per i cuscinetti","Impermeabile o coperta","Luce o catarifrangente per il collare"],
  dg_mates:"Pellegrini con cane",dg_mates_b:"Vedi pellegrini con cane",dg_mates_p:"In modalità con cane vedrai prima i pellegrini che camminano anche loro con un cane (🐾).",
  dg_foot:"Informazioni indicative aggiornate a dicembre 2026. Norme: Legge 50/1999 e Regio Decreto 287/2002 (PPP), Legge 7/2023 sul benessere animale e Legge 4/2017 della Galizia. Verifica i dettagli con il tuo veterinario, il comune e ogni alloggio.",
  dg_card_s:"Regole, dove dormire, salute e veterinario"},
 ja:{dg_dog:"犬連れ",dg_on:"犬連れモード オン 🐾",dg_off:"犬連れモード オフ",
  dg_t:"犬と歩く巡礼路",dg_s:"愛犬と巡礼するために必要なことのすべて",dg_open:"犬連れ巡礼ガイド",dg_open_s:"愛犬・ルール・宿泊・健康・動物病院",
  dg_back:"戻る",dg_badge:"犬連れ",dg_vid_dog:"犬と歩く巡礼路",dg_vid_walk:"歩いて巡礼",dg_vid_bike:"自転車で巡礼",dg_sound:"音声をオン",
  dg_my:"わたしの犬",dg_name:"名前",dg_breed:"犬種",dg_other:"その他 / ミックス",dg_kg:"体重（kg）",dg_age:"年齢（歳）",dg_save:"保存",dg_saved:"愛犬の情報を保存しました",
  dg_ppp_t:"特定危険犬種（PPP）に指定された犬種",
  dg_ppp:"スペインでは、この犬種は特定危険犬種（PPP）のリストに載っています（現在も有効な法律50/1999および王令287/2002）。巡礼路を一緒に歩くには、次のものが必要です：",
  dg_ppp_l:["本人名義のPPP飼育許可証（行政発行）","市町村のPPP登録","損害賠償責任保険（最低12万ユーロ）","公共の場では口輪と、長さ2m未満の伸縮しないリード","許可証と登録証明書を携帯すること","PPPは1人につき同時に1頭まで"],
  dg_docs:"必要書類",dg_docs_l:["飼い主情報を最新にしたマイクロチップ","狂犬病の予防接種が有効な健康手帳またはペットパスポート","最近の内部・外部寄生虫の駆除","損害賠償責任保険（どの犬にも強く推奨。法律7/2023の施行規則が承認されると、すべての犬に義務化）","スタンプを集める犬用クレデンシャル"],
  dg_cred:"犬用クレデンシャルと「ペレグリーナ」",
  dg_cred_p:"2018年から、動物保護団体APACA（Asociación Protectora de Animais do Camiño）が犬用クレデンシャルを発行しています。あなたのクレデンシャルと同じように巡礼路でスタンプを押してもらい、サンティアゴに着くと、愛犬は「ペレグリーナ」（犬のコンポステーラ）を受け取れます。チャリティーの証書で、大聖堂の公式なものではありません。料金の目安：1枚約3ユーロ、またはセット。サンティアゴでの受け取りはAPACAと調整してください。",
  dg_sleep:"宿泊",
  dg_sleep_p:"公営のアルベルゲは犬を受け入れていません（補助犬のみ）。私営のアルベルゲ、ペンション、ホテル、カサ・ルラル（田舎宿）の多くは受け入れていますが、大きさの制限や追加料金がある場合もあります。必ず事前に確認し、特に夏は早めに予約してください。",
  dg_sleep_b:"宿を見る",
  dg_stage:"ステージとペース",
  dg_stage_l:["歩きやすいのは最後の100km（例：サリア〜サンティアゴ）、田舎道が中心","いつもより少し短いステージに：休憩しながら1日15〜20km程度","春か秋がおすすめ。夏は早朝に歩き、暑い時間帯は避けましょう","出発前に、少しずつ距離を伸ばして歩く練習を"],
  dg_health:"道中の健康管理",
  dg_health_l:["毎晩肉球をチェック。アスファルトや石の道では保護クリームと犬用ブーツを","水はこまめに少しずつ。とても興奮して着いたら、落ち着かせてからたくさん飲ませましょう","暑さ対策：日陰で休ませ、体を濡らし、日なたの車内には絶対に残さないこと","マダニや草の穂：1日の終わりに耳・足・指の間を確認。防虫首輪やスポットオン薬を","家畜、道路、村、ほかの犬の近くではリードにつなぎましょう"],
  dg_vet:"動物病院",dg_vet_near:"近くの動物病院",dg_vet_24:"24時間救急",dg_vet_p:"現在地から近い動物病院を地図で表示します。",
  dg_move:"交通機関",
  dg_move_p:"2026年7月21日から、Renfe（スペイン国鉄）はAVE、Avlo、Alvia、Euromed、Intercity、Avant、Media Distanciaで40kgまでの犬の乗車を認めています。追加料金は約40ユーロ、席数に限りがあり（大型犬は1列車2頭まで）、リードと口輪が必要です。バスやタクシーは会社によって異なるので、事前に確認してください。荷物搬送サービスを使う場合は、犬の荷物も問題ないか確認しましょう。",
  dg_bag:"犬の持ち物",dg_bag_l:["ハーネスとリード","口輪（PPPの場合は必須）","折りたたみ式の器と予備の水","いつものフード（小分けに）","うんち袋","速乾タオル","救急セット：包帯、生理食塩水、ダニ取りピンセット","肉球クリームと犬用ブーツ","レインコートまたはブランケット","首輪用ライトまたは反射材"],
  dg_mates:"犬連れの巡礼者",dg_mates_b:"犬連れの巡礼者を見る",dg_mates_p:"犬連れモードでは、同じく犬と歩いている巡礼者（🐾）が先に表示されます。",
  dg_foot:"2026年12月時点の参考情報です。根拠法令：法律50/1999および王令287/2002（PPP）、動物福祉法7/2023、ガリシア州法4/2017。詳細はかかりつけの獣医、自治体、各宿泊施設に確認してください。",
  dg_card_s:"ルール・宿泊・健康・動物病院"},
 ko:{dg_dog:"반려견 동반",dg_on:"반려견 모드 켜짐 🐾",dg_off:"반려견 모드 꺼짐",
  dg_t:"반려견과 함께하는 순례길",dg_s:"반려견과 순례하는 데 필요한 모든 것",dg_open:"반려견 동반 순례길 가이드",dg_open_s:"내 반려견, 규정, 숙소, 건강, 동물병원",
  dg_back:"뒤로",dg_badge:"반려견 동반",dg_vid_dog:"반려견과 함께하는 순례길",dg_vid_walk:"걸어서 가는 순례길",dg_vid_bike:"자전거로 가는 순례길",dg_sound:"소리 켜기",
  dg_my:"내 반려견",dg_name:"이름",dg_breed:"견종",dg_other:"기타 / 믹스견",dg_kg:"체중(kg)",dg_age:"나이(살)",dg_save:"저장",dg_saved:"반려견 정보를 저장했어요",
  dg_ppp_t:"맹견(PPP)으로 분류된 견종",
  dg_ppp:"스페인에서 이 견종은 맹견(PPP) 목록에 올라 있어요(현재도 유효한 법률 50/1999 및 왕령 287/2002). 순례길을 함께 걸으려면 다음이 필요해요:",
  dg_ppp_l:["본인 명의의 PPP 사육 허가증(행정 발급)","시·군 PPP 등록부 등록","배상책임보험(최소 12만 유로)","모든 공공장소에서 입마개와 2m 미만의 비신축형 목줄","허가증과 등록 증명서 지참","1인당 동시에 PPP 1마리만"],
  dg_docs:"서류",dg_docs_l:["보호자 정보가 최신인 마이크로칩","광견병 예방접종이 유효한 건강수첩 또는 반려동물 여권","최근의 내부·외부 기생충 구제","배상책임보험(모든 반려견에 강력 권장, 법률 7/2023의 시행령이 승인되면 모든 반려견에 의무화)","도장을 받을 반려견 순례자 여권"],
  dg_cred:"반려견 순례자 여권과 ‘페레그리나’",
  dg_cred_p:"2018년부터 동물보호단체 APACA(Asociación Protectora de Animais do Camiño)가 반려견 순례자 여권을 발급하고 있어요. 순례길에서 여러분의 여권처럼 도장을 받고, 산티아고에 도착하면 반려견은 ‘페레그리나’(반려견 콤포스텔라)를 받아요. 대성당의 공식 증서가 아닌 기부용 증서예요. 참고 가격: 장당 약 3유로 또는 묶음. 산티아고에서의 수령은 APACA와 조율하세요.",
  dg_sleep:"숙소",
  dg_sleep_p:"공립 알베르게는 반려견을 받지 않아요(보조견만 가능). 많은 사설 알베르게, 펜션, 호텔, 시골 민박은 받아 주지만 크기 제한이나 추가 요금이 있을 수 있어요. 항상 미리 확인하고, 특히 여름에는 일찍 예약하세요.",
  dg_sleep_b:"숙소 보기",
  dg_stage:"구간과 속도",
  dg_stage_l:["가장 수월한 구간: 마지막 100km(예: 사리아–산티아고), 시골길 위주","평소보다 조금 짧은 구간: 쉬어 가며 하루 15–20km 정도","봄이나 가을이 좋아요. 여름에는 이른 아침에 걷고 더운 시간은 피하세요","출발 전에 점점 더 긴 산책으로 훈련시키세요"],
  dg_health:"길 위의 건강",
  dg_health_l:["매일 밤 발바닥 패드를 확인하세요. 아스팔트나 돌길에서는 보호 크림과 신발을","물은 자주, 조금씩 주세요. 많이 흥분한 채 도착하면 진정시킨 뒤 충분히 마시게 하세요","더위: 그늘에서 쉬게 하고 몸을 적셔 주며, 햇볕 아래 차 안에 절대 두지 마세요","진드기와 풀씨: 하루를 마칠 때 귀, 발, 발가락 사이를 확인하세요. 구충 목걸이나 스팟온 제품도 도움이 돼요","가축, 도로, 마을, 다른 개 근처에서는 목줄을 채우세요"],
  dg_vet:"동물병원",dg_vet_near:"가까운 동물병원",dg_vet_24:"24시간 응급",dg_vet_p:"현재 위치에서 가장 가까운 동물병원을 지도로 열어요.",
  dg_move:"교통",
  dg_move_p:"2026년 7월 21일부터 Renfe(스페인 철도)는 AVE, Avlo, Alvia, Euromed, Intercity, Avant, Media Distancia에 40kg 이하 반려견의 탑승을 허용해요. 추가 요금은 약 40유로이고 자리가 한정되어 있으며(열차당 대형견 2마리), 목줄과 입마개가 필요해요. 버스와 택시는 회사마다 달라요. 미리 물어보세요. 배낭 운송 서비스를 이용한다면 반려견 짐도 괜찮은지 확인하세요.",
  dg_bag:"반려견 배낭",dg_bag_l:["하네스와 목줄","입마개(PPP이면 필수)","접이식 그릇과 여분의 물","평소 먹던 사료(소분)","배변 봉투","속건 수건","구급상자: 붕대, 식염수, 진드기 핀셋","발바닥 크림과 신발","우비 또는 담요","목걸이용 라이트나 반사판"],
  dg_mates:"반려견과 걷는 순례자",dg_mates_b:"반려견과 걷는 순례자 보기",dg_mates_p:"반려견 모드에서는 반려견과 함께 걷는 순례자(🐾)가 먼저 보여요.",
  dg_foot:"2026년 12월 기준 참고 정보예요. 관련 법령: 법률 50/1999 및 왕령 287/2002(PPP), 동물복지법 7/2023, 갈리시아 법 4/2017. 자세한 내용은 담당 수의사, 지자체, 각 숙소에 확인하세요.",
  dg_card_s:"규정, 숙소, 건강, 동물병원"},
 zh:{dg_dog:"带狗",dg_on:"带狗模式已开启 🐾",dg_off:"带狗模式已关闭",
  dg_t:"带狗走朝圣路",dg_s:"带狗朝圣所需的一切",dg_open:"带狗朝圣指南",dg_open_s:"你的狗、规定、住宿、健康和兽医",
  dg_back:"返回",dg_badge:"带狗",dg_vid_dog:"带狗走朝圣路",dg_vid_walk:"徒步走朝圣路",dg_vid_bike:"骑行走朝圣路",dg_sound:"开启声音",
  dg_my:"我的狗",dg_name:"名字",dg_breed:"品种",dg_other:"其他 / 混种",dg_kg:"体重（kg）",dg_age:"年龄（岁）",dg_save:"保存",dg_saved:"已保存你的狗的信息",
  dg_ppp_t:"被列为潜在危险犬（PPP）的品种",
  dg_ppp:"在西班牙，该品种被列入潜在危险犬名单（第50/1999号法律和第287/2002号王室法令，现仍有效）。带它走朝圣路，你需要：",
  dg_ppp_l:["以你本人名义办理的PPP饲养行政许可证","在市政PPP登记册登记","民事责任保险（最低12万欧元）","在所有公共场所佩戴嘴套，并使用短于2米的非伸缩牵引绳","随身携带许可证和登记证明","每人同时只能带一只PPP犬"],
  dg_docs:"证件",dg_docs_l:["登记了最新主人信息的芯片","狂犬病疫苗在有效期内的免疫本或宠物护照","近期做过体内外驱虫","民事责任保险（强烈建议所有狗都购买；第7/2023号法律的实施细则通过后将对所有狗强制要求）","用来盖章的狗狗朝圣者护照"],
  dg_cred:"狗狗朝圣者护照与“Perregrina”",
  dg_cred_p:"自2018年起，动物保护协会APACA（Asociación Protectora de Animais do Camiño）签发狗狗朝圣者护照。它和你的护照一样沿途盖章，抵达圣地亚哥后，你的狗会获得“Perregrina”，即狗狗版朝圣证书。这是公益证书，并非大教堂官方证书。参考价格：每份约3欧元，或购买套装。在圣地亚哥的领取需与APACA协调。",
  dg_sleep:"住宿",
  dg_sleep_p:"公立庇护所不接收狗（仅限辅助犬）。很多私营庇护所、家庭旅馆、酒店和乡村民宿可以接收，有时有体型限制或需加收费用。请务必提前确认，并尽早预订，尤其是夏季。",
  dg_sleep_b:"查看住宿",
  dg_stage:"阶段与节奏",
  dg_stage_l:["最轻松的是最后100公里（例如萨里亚–圣地亚哥），以乡间小路为主","每段比平时稍短：约15–20公里，中途多休息","春秋两季最佳；夏天要早出发，避开最热的时段","出发前循序渐进地带它进行长距离步行训练"],
  dg_health:"途中健康",
  dg_health_l:["每晚检查脚垫；走柏油路或石子路时涂护爪霜、穿狗鞋","勤喂水、少量多次；如果到达时非常兴奋，先让它平静下来再大量喝水","防暑：找阴凉处，打湿它的身体，绝不要把它留在阳光下的车里","蜱虫和草籽：每天结束时检查耳朵、爪子和趾间；使用驱虫项圈或滴剂","在牲畜、公路、村庄和其他狗附近要拴好牵引绳"],
  dg_vet:"兽医",dg_vet_near:"附近的兽医",dg_vet_24:"24小时急诊",dg_vet_p:"在地图上打开离你最近的兽医。",
  dg_move:"交通",
  dg_move_p:"自2026年7月21日起，西班牙国家铁路Renfe允许40公斤以下的狗乘坐AVE、Avlo、Alvia、Euromed、Intercity、Avant和Media Distancia列车，需支付约40欧元附加费，名额有限（每列车2只大型犬），须系牵引绳并戴嘴套。巴士和出租车视各公司而定：请提前询问。如果你使用背包托运服务，请确认狗的物品也可以托运。",
  dg_bag:"狗狗背包",dg_bag_l:["胸背带和牵引绳","嘴套（PPP犬必备）","折叠碗和备用水","平时吃的狗粮，分好份","拾便袋","速干毛巾","急救包：绷带、生理盐水、除蜱镊子","护爪霜和狗鞋","雨衣或毯子","项圈灯或反光条"],
  dg_mates:"带狗的朝圣者",dg_mates_b:"查看带狗的朝圣者",dg_mates_p:"在带狗模式下，你会先看到同样带狗的朝圣者（🐾）。",
  dg_foot:"参考信息，更新于2026年12月。法规：第50/1999号法律和第287/2002号王室法令（PPP）、第7/2023号动物福利法以及加利西亚第4/2017号法律。具体细节请向你的兽医、当地市政府和各住宿处确认。",
  dg_card_s:"规定、住宿、健康和兽医"}};
 try{for(var k in es){if(L.es)L.es[k]=es[k];if(L.en)L.en[k]=en[k]}
  if(L.gl)for(var g in gl)L.gl[g]=gl[g];
  if(typeof OT==="object")for(var ol in OT)if(L[ol])for(var ok in OT[ol])L[ol][ok]=OT[ol][ok];
  ["pt","fr","de","it","ja","ko","zh"].forEach(function(l){if(L[l]){L[l].dg_walk=L[l].dg_walk||(L[l].bk_walk||en.dg_walk);L[l].dg_bike=L[l].dg_bike||(L[l].bk_bike||en.dg_bike)}})}catch(e){}
})();
function tl(k){var v=t(k);return v}
function tlist(k){var o=(L[S.lang]&&L[S.lang][k])||(S.lang==="gl"&&L.es[k])||L.en[k]||[];return Array.isArray(o)?o:[]}

/* ---------- estado del modo ---------- */
var PAW_SVG='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><ellipse cx="6.2" cy="10.2" rx="2" ry="2.5"/><ellipse cx="10" cy="6.4" rx="2" ry="2.6"/><ellipse cx="14.4" cy="6.4" rx="2" ry="2.6"/><ellipse cx="18.1" cy="10.4" rx="2" ry="2.5"/><path d="M12.2 11.4c-2.6 0-5.4 3.4-5.4 5.7 0 1.6 1.2 2.5 2.7 2.5 1.1 0 1.8-.6 2.7-.6s1.6.6 2.7.6c1.5 0 2.7-.9 2.7-2.5 0-2.3-2.8-5.7-5.4-5.7z"/></svg>';
function isDog(){return!!(window.S&&S.me&&S.me.dog&&!(typeof isBike==="function"&&isBike()))}
function curMode(){return (typeof isBike==="function"&&isBike())?"bike":isDog()?"dog":"walk"}
function setDog(on,quiet){if(!S.me)return;on=!!on;if(!!S.me.dog===on)return;S.me.dog=on;S.me.dogAt=Date.now();save();
 if(cloud())try{sb.from("profiles").update({dog:on}).eq("id",ME_ID).then(function(){},function(){})}catch(e){}
 if(!quiet){try{buzz(12)}catch(e){}toast(t(on?"dg_on":"dg_off"))}}
function setMode(m){if(!S.me)return;var was=curMode();if(m===was)return;
 /* desde la página «Camino con perro», cambiar a pie o en bici lleva al Camino de ese modo */
 var leaveDog=S.tab==="dog"&&m!=="dog";if(leaveDog){S.tab="comp";save()}
 if(m==="bike"){setDog(false,true);if(typeof setBike==="function")setBike(true);}
 else{setDog(m==="dog",true);if(typeof isBike==="function"&&isBike()){window._xlNoWalkSplash=(m==="dog");dogBody();try{setBike(false)}finally{window._xlNoWalkSplash=false}}else{dogBody();modeSw();go(S.tab==="conv"?"chat":S.tab)}
  if(m==="dog"){try{buzz(12)}catch(e){}document.querySelectorAll(".toast").forEach(function(x){x.remove()});toast(t("dg_on"))}
  else if(m==="walk"&&was==="dog"){document.querySelectorAll(".toast").forEach(function(x){x.remove()});try{buzz(12);if(typeof walkSplash==="function")walkSplash()}catch(e){}}}
 if(leaveDog&&$("view")&&$("view").querySelector("#dgMode"))go("comp");
 dogBody();modeSw();try{var gb=$("gameBtn");if(gb&&typeof gameTitle==="function"){gb.title=gameTitle();gb.setAttribute("aria-label",gb.title)}}catch(e){}}
function dogBody(){document.body.classList.toggle("dog",isDog())}

/* ---------- cabecera: tres botones ---------- */
modeSw=function(){var b=document.getElementById("bikeT");if(!b||typeof isBike!=="function")return;b.style.display="none";
 var w=document.getElementById("modeSw");if(w&&w.children.length!==3){w.remove();w=null}
 if(!w){b.insertAdjacentHTML("beforebegin",'<div id="modeSw" class="m3" role="group"><button type="button" data-m="walk"></button><button type="button" data-m="dog"></button><button type="button" data-m="bike"></button></div>');w=document.getElementById("modeSw");
  [].forEach.call(w.querySelectorAll("button"),function(x){x.onclick=function(){setMode(x.dataset.m)}})}
 var cm=curMode(),ic={walk:typeof WK_SVG!=="undefined"?WK_SVG:"🚶",dog:PAW_SVG,bike:typeof BK_SVG!=="undefined"?BK_SVG:"🚲"},lb={walk:t("dg_walk"),dog:t("dg_dog"),bike:t("dg_bike")};
 [].forEach.call(w.querySelectorAll("button"),function(x){var m=x.dataset.m;if(!x.dataset.i){x.innerHTML=ic[m];x.dataset.i=1}x.classList.toggle("on",m===cm);x.setAttribute("aria-pressed",String(m===cm));x.setAttribute("aria-label",lb[m]);x.title=lb[m]});
 dogBody()};
setTimeout(function(){try{modeSw()}catch(e){}},0);setTimeout(function(){try{modeSw()}catch(e){}},1600);

/* ---------- vídeo de cada modo al abrir la sección Camino ---------- */
var MODE_VID={walk:{v:"media/pie.mp4?v=5",p:"media/camino1.jpg"},dog:{v:"media/perro.mp4?v=6",p:"media/perro.jpg"},bike:{v:"media/bici.mp4?v=6",p:"media/bici_video.jpg"}};
var MVHIDE={};
/* textos del reproductor (play y errores visibles) */
var MVT={es:{play:"Reproducir",err:"No se pudo cargar el vídeo",errp:"No se pudo reproducir el vídeo",retry:"Reintentar"},gl:{play:"Reproducir",err:"Non se puido cargar o vídeo",errp:"Non se puido reproducir o vídeo",retry:"Tentar de novo"},en:{play:"Play",err:"The video could not be loaded",errp:"The video could not be played",retry:"Try again"},pt:{play:"Reproduzir",err:"Não foi possível carregar o vídeo",errp:"Não foi possível reproduzir o vídeo",retry:"Tentar de novo"},fr:{play:"Lire",err:"Impossible de charger la vidéo",errp:"Impossible de lire la vidéo",retry:"Réessayer"},de:{play:"Abspielen",err:"Das Video konnte nicht geladen werden",errp:"Das Video konnte nicht abgespielt werden",retry:"Erneut versuchen"},it:{play:"Riproduci",err:"Impossibile caricare il video",errp:"Impossibile riprodurre il video",retry:"Riprova"},ja:{play:"再生",err:"動画を読み込めませんでした",errp:"動画を再生できませんでした",retry:"再試行"},ko:{play:"재생",err:"동영상을 불러올 수 없어요",errp:"동영상을 재생할 수 없어요",retry:"다시 시도"},zh:{play:"播放",err:"视频无法加载",errp:"视频无法播放",retry:"重试"}};
function mvt(k){var l=(window.S&&S.lang)||"es";return((MVT[l]||MVT.en)[k])||MVT.en[k]}
/* controles comunes: botón PLAY visible, controles nativos y errores visibles */
function mvWire(vid,box,save){if(!vid||!box||vid._mvw)return;vid._mvw=1;vid.controls=false;vid.removeAttribute("controls");vid.setAttribute("controlslist","nofullscreen noremoteplayback nodownload");vid.addEventListener("click",function(e){e.stopPropagation();if(vid.paused)go();else vid.pause()});vid.disablePictureInPicture=true;vid.setAttribute("playsinline","");vid.setAttribute("webkit-playsinline","");
 box.insertAdjacentHTML("beforeend",'<button type="button" class="mv-play" aria-label="'+esc(mvt("play"))+'"><span>▶</span><b>'+esc(mvt("play"))+'</b></button><div class="mv-err" role="alert" hidden><span class="mv-et"></span><button type="button" class="mv-rt">'+esc(mvt("retry"))+'</button></div>');
 var pb=box.querySelector(".mv-play"),eb=box.querySelector(".mv-err"),et=box.querySelector(".mv-et");
 var showPlay=function(){pb.hidden=!vid.paused||!eb.hidden};
 var showErr=function(msg,det){eb.hidden=false;pb.hidden=true;et.textContent=msg+(det?" ("+det+")":"");try{console.error("[XACOBEUSLOVE vídeo]",vid.currentSrc||vid.src,msg,det||"")}catch(e){}};
 var codes={1:"abortado",2:"red",3:"decodificación",4:"formato o ruta no válidos"};
 var go=function(){eb.hidden=true;var p;try{p=vid.play()}catch(e){showErr(mvt("errp"),e&&e.name);return}if(p&&p.then)p.then(showPlay,function(e){/* NotAllowedError = el navegador bloquea la reproducción automática: se muestra el botón PLAY */ if(e&&e.name==="NotAllowedError"){if(!vid.muted){vid.muted=true;var q=vid.play();if(q&&q.then)q.then(showPlay,showPlay);return}showPlay();return}if(e&&e.name==="AbortError"){showPlay();return}showErr(mvt("errp"),e&&(e.name||e.message))});else showPlay()};
 vid._mvGo=go;
 vid.addEventListener("play",showPlay);vid.addEventListener("playing",function(){eb.hidden=true;showPlay()});vid.addEventListener("pause",showPlay);vid.addEventListener("ended",showPlay);
 vid.addEventListener("error",function(){var c=vid.error&&vid.error.code;showErr(mvt("err"),codes[c]||("código "+c))});
 var srcs=vid.querySelectorAll("source");if(srcs.length)srcs[srcs.length-1].addEventListener("error",function(){showErr(mvt("err"),"404")});
 pb.onclick=function(e){e.stopPropagation();go()};
 box.querySelector(".mv-rt").onclick=function(e){e.stopPropagation();eb.hidden=true;try{vid.load()}catch(x){}go()};
 if(!save)go();else showPlay()}
function modeVideo(){if(S.tab!=="comp"||$("modeVid"))return;var m=curMode();if(MVHIDE[m])return;var v=$("view"),h=v&&v.querySelector("h2");if(!h)return;var c=MODE_VID[m],lab=t("dg_vid_"+m);
 var save=false;try{save=!!(navigator.connection&&navigator.connection.saveData)}catch(e){}
 var media=c.v?'<video id="mvV" src="'+c.v+'" poster="'+c.p+'" playsinline webkit-playsinline muted loop preload="'+(save?"none":"metadata")+'"'+(save?"":" autoplay")+'></video>':'<img src="'+c.p+'" alt="">';
 var fresh=!(typeof QUIET!=="undefined"&&QUIET);h.insertAdjacentHTML("afterend",'<div id="modeVid" class="mvid m-'+m+'" data-mode="'+m+'">'+media+'<div class="mv-lab">'+(m==="dog"?PAW_SVG:m==="bike"?(typeof BK_SVG!=="undefined"?BK_SVG:""):(typeof WK_SVG!=="undefined"?WK_SVG:""))+'<span>'+esc(lab)+'</span></div>'+(c.v?'<button class="mv-snd" aria-label="'+esc(t("dg_sound"))+'">🔇</button>':'')+'<button class="mv-x" aria-label="✕">✕</button></div>');
 var box=$("modeVid"),vid=$("mvV");if(fresh&&S.tab==="comp")window.scrollTo(0,0);
 box.querySelector(".mv-x").onclick=function(e){e.stopPropagation();MVHIDE[m]=1;if(vid)vid.pause();box.remove()};
 if(vid){var snd=box.querySelector(".mv-snd");
  mvWire(vid,box,save);
  var tog=function(e){if(e)e.stopPropagation();vid.muted=!vid.muted;snd.textContent=vid.muted?"🔇":"🔊";if(!vid.muted&&vid._mvGo)vid._mvGo()};
  snd.onclick=tog;snd.textContent=vid.muted?"🔇":"🔊";vid.addEventListener("volumechange",function(){snd.textContent=vid.muted?"🔇":"🔊"});
  /* pausar cuando no se ve, para ahorrar batería */
  try{if("IntersectionObserver"in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(!document.body.contains(vid)){io.disconnect();return}if(x.isIntersecting){if(!save&&vid.paused&&!vid._mvUser&&vid._mvGo)vid._mvGo()}else if(!vid.paused)vid.pause()})},{threshold:.2});io.observe(vid)}}catch(e){}
  /* si el usuario pausa a mano, no reanudar solo */
  vid.addEventListener("pause",function(){if(document.body.contains(vid)&&!document.hidden){var r=vid.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)vid._mvUser=1}});vid.addEventListener("play",function(){vid._mvUser=0})}
}
document.addEventListener("visibilitychange",function(){var v=$("mvV");if(v&&document.hidden)v.pause()});

/* ---------- tarjeta de la guía en el Camino (modo perro) y en Servicios ---------- */
function dogCard(where){var v=$("view");if(!v||$("dogCard"))return;var anchor=$("modeVid")||v.querySelector(".sub")||v.querySelector("h2");if(!anchor)return;
 anchor.insertAdjacentHTML("afterend",'<button id="dogCard" class="card dgc" type="button"><span class="dgi">'+PAW_SVG+'</span><span class="grow"><b>'+esc(t("dg_open"))+'</b><small>'+esc(t("dg_card_s"))+'</small></span><span class="dga">›</span></button>');
 $("dogCard").onclick=function(){go("dog")}}
var _vComp24=vComp;vComp=function(){_vComp24.apply(this,arguments);try{modeVideo();if(isDog()&&S.tab==="comp")dogCard("comp")}catch(e){}};
var _vAlb24=vAlb;vAlb=function(){_vAlb24.apply(this,arguments);try{dogCard("alb")}catch(e){}};
var _vMe24=vMe;vMe=function(){_vMe24.apply(this,arguments);try{var v=$("view"),h=v&&v.querySelector("h2");if(!h||$("meDog"))return;var d=S.me.dogInfo||{};
 h.insertAdjacentHTML("afterend",'<button id="meDog" class="card dgc" type="button"><span class="dgi">'+PAW_SVG+'</span><span class="grow"><b>'+esc(t("dg_my"))+(d.name?': '+esc(d.name):'')+'</b><small>'+esc(isDog()?t("dg_on").replace(" 🐾",""):t("dg_open_s"))+'</small></span><span class="dga">›</span></button>');$("meDog").onclick=function(){go("dog","my")}}catch(e){}};

/* ---------- la guía ---------- */
var PPP_BREEDS=["Staffordshire Bull Terrier","American Staffordshire Terrier","Pit Bull Terrier","Rottweiler","Dogo Argentino","Fila Brasileiro","Tosa Inu","Akita Inu"];
var DOG_BREEDS=PPP_BREEDS.concat(["Labrador Retriever","Golden Retriever","Pastor Alemán","Border Collie","Beagle","Bulldog Francés","Galgo","Podenco","Pastor Belga","Bodeguero Andaluz","Yorkshire Terrier","Chihuahua","Caniche","Husky Siberiano","Mastín","Can de Palleiro"]);
function isPPP(b){return PPP_BREEDS.indexOf(b)>-1}
function dogChecks(){try{return JSON.parse(localStorage.getItem("xl_dog_chk")||"{}")}catch(e){return{}}}
function setCheck(k,on){var c=dogChecks();c[k]=on?1:0;try{localStorage.setItem("xl_dog_chk",JSON.stringify(c))}catch(e){}}
function checkList(id,items){var c=dogChecks();return'<ul class="dgl">'+items.map(function(x,i){var k=id+i;return'<li><label><input type="checkbox" data-ck="'+k+'"'+(c[k]?" checked":"")+'><span>'+esc(x)+'</span></label></li>'}).join("")+'</ul>'}
function sec(id,icon,title,body,open){return'<details class="card dgs" id="'+id+'"'+(open?" open":"")+'><summary><span class="dge">'+icon+'</span>'+esc(title)+'</summary><div class="dgb">'+body+'</div></details>'}
function vDog(arg){var d=S.me.dogInfo||{},ppp=isPPP(d.breed),v=$("view");
 var opts='<option value="">—</option>'+DOG_BREEDS.map(function(b){return'<option'+(d.breed===b?" selected":"")+'>'+esc(b)+'</option>'}).join("")+'<option value="otra"'+(d.breed==="otra"?" selected":"")+'>'+esc(t("dg_other"))+'</option>';
 var my='<label>'+esc(t("dg_name"))+'</label><input id="dgN" maxlength="30" value="'+esc(d.name||"")+'" placeholder="Whitey">'+
  '<label>'+esc(t("dg_breed"))+'</label><select id="dgB">'+opts+'</select>'+
  '<div class="row" style="gap:10px"><div class="grow"><label>'+esc(t("dg_kg"))+'</label><input id="dgK" type="number" min="1" max="100" inputmode="decimal" value="'+esc(d.kg||"")+'"></div><div class="grow"><label>'+esc(t("dg_age"))+'</label><input id="dgA" type="number" min="0" max="25" inputmode="decimal" value="'+esc(d.age||"")+'"></div></div>'+
  '<button class="btn g full" id="dgSave" style="margin-top:12px">'+esc(t("dg_save"))+'</button>';
 var pppBox='<div class="dgppp"><b>⚠️ '+esc(t("dg_ppp_t"))+'</b><p>'+esc(t("dg_ppp"))+'</p>'+checkList("ppp",tlist("dg_ppp_l"))+'</div>';
 var h='<button class="back dgback" id="dgBack">‹ '+esc(t("dg_back"))+'</button>'+
  '<div class="dghero"><video id="dgV" src="media/perro.mp4?v=6" poster="media/perro.jpg" playsinline webkit-playsinline loop autoplay preload="metadata"></video><div class="dght"><span class="dgi">'+PAW_SVG+'</span><div><h2>'+esc(t("dg_t"))+'</h2><p>'+esc(t("dg_s"))+'</p></div></div></div>'+
  '<div class="dgmode"><button class="btn '+(isDog()?"g":"o")+' full" id="dgMode">'+PAW_SVG+' '+esc(isDog()?t("dg_on").replace(" 🐾",""):t("dg_dog"))+'</button></div>'+
  sec("dgMy","🐕",t("dg_my")+(d.name?" · "+d.name:""),my+(ppp?pppBox:""),arg==="my"||!d.name)+
  (ppp?"":"")+
  sec("dgDocs","📋",t("dg_docs"),checkList("doc",tlist("dg_docs_l")),false)+
  sec("dgCred","🐾",t("dg_cred"),'<p>'+esc(t("dg_cred_p"))+'</p>',false)+
  sec("dgSleep","🛏️",t("dg_sleep"),'<p>'+esc(t("dg_sleep_p"))+'</p><button class="btn o full" id="dgAlb">'+esc(t("dg_sleep_b"))+'</button>',false)+
  sec("dgStage","🥾",t("dg_stage"),'<ul class="dgu">'+tlist("dg_stage_l").map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul>',false)+
  sec("dgHealth","❤️",t("dg_health"),'<ul class="dgu">'+tlist("dg_health_l").map(function(x){return'<li>'+esc(x)+'</li>'}).join("")+'</ul>',false)+
  sec("dgVet","🏥",t("dg_vet"),'<p>'+esc(t("dg_vet_p"))+'</p><div class="row" style="gap:8px"><button class="btn g grow" id="dgVetN">📍 '+esc(t("dg_vet_near"))+'</button><button class="btn r grow" id="dgVet24">🚨 '+esc(t("dg_vet_24"))+'</button></div>',false)+
  sec("dgMove","🚆",t("dg_move"),'<p>'+esc(t("dg_move_p"))+'</p>',false)+
  sec("dgBag","🎒",t("dg_bag"),checkList("bag",tlist("dg_bag_l")),false)+
  sec("dgMates","🧭",t("dg_mates"),'<p>'+esc(t("dg_mates_p"))+'</p><button class="btn o full" id="dgMatesB">'+esc(t("dg_mates_b"))+'</button>',false)+
  '<p class="dgfoot">'+esc(t("dg_foot"))+'</p>';
 v.innerHTML=h;
 $("dgBack").onclick=function(){go("comp")};
 $("dgMode").onclick=function(){setMode(isDog()?"walk":"dog")};
 $("dgSave").onclick=function(){var nd={name:($("dgN").value||"").trim().slice(0,30),breed:$("dgB").value,kg:$("dgK").value,age:$("dgA").value};S.me.dogInfo=nd;save();toast(t("dg_saved"));go("dog")};
 $("dgB").onchange=function(){var nd=S.me.dogInfo||{};nd.breed=this.value;nd.name=($("dgN").value||"").trim().slice(0,30);nd.kg=$("dgK").value;nd.age=$("dgA").value;S.me.dogInfo=nd;save();go("dog","my")};
 $("dgAlb").onclick=function(){go("alb")};
 $("dgMatesB").onclick=function(){if(!isDog())setMode("dog");S.cSub="people";go("comp")};
 var maps=function(q){var u="https://www.google.com/maps/search/"+encodeURIComponent(q);var open=function(url){window.open(url,"_blank","noopener")};
  if(navigator.geolocation){var done=false;var tm=setTimeout(function(){if(!done){done=true;open(u)}},4000);
   navigator.geolocation.getCurrentPosition(function(p){if(done)return;done=true;clearTimeout(tm);open(u+"/@"+p.coords.latitude.toFixed(5)+","+p.coords.longitude.toFixed(5)+",14z")},function(){if(done)return;done=true;clearTimeout(tm);open(u)},{timeout:3500,maximumAge:600000})}else open(u)};
 $("dgVetN").onclick=function(){maps("veterinario")};$("dgVet24").onclick=function(){maps("veterinario urgencias 24 horas")};
 [].forEach.call(v.querySelectorAll("[data-ck]"),function(c){c.onchange=function(){setCheck(c.dataset.ck,c.checked)}});
 var dv=$("dgV");if(dv){var hb=dv.parentNode;hb.classList.add("mvid-h");mvWire(dv,hb,false)}
}
var _go24=go;go=function(tab,arg){
 if(tab==="dog"){var vw=$("view");if(!vw||!S.me)return;if(!isDog()){setMode("dog");vw=$("view")}vw.classList.remove("anim");void vw.offsetWidth;vw.classList.add("anim");S.tab="dog";save();var sb2=$("sendbar");if(sb2)sb2.classList.add("hide");window.scrollTo(0,0);document.body.classList.remove("adult");
  vDog(arg);try{drawNav()}catch(e){}return}
 return _go24.apply(this,arguments)};

/* ---------- compañeros con perro ---------- */
var _mapProfile24=mapProfile;mapProfile=function(r){var p=_mapProfile24(r);if(r&&r.dog)p.dog=true;return p};
var _rowToMe24=rowToMe;rowToMe=function(r,o){var m=_rowToMe24(r,o);m.dog=r.dog!=null?!!r.dog:!!(o&&o.dog);if(o&&o.dogInfo)m.dogInfo=o.dogInfo;return m};
var _loadPeople24=loadPeople;loadPeople=async function(){var r=await _loadPeople24.apply(this,arguments);
 try{var ids=R.people.filter(function(p){return p.remote&&/^[0-9a-f-]{36}$/.test(p.id)}).map(function(p){return p.id}).slice(0,150);
  if(ids.length){var q=await sb.from("profiles").select("id,dog").in("id",ids).eq("dog",true);if(!q.error)(q.data||[]).forEach(function(x){var p=person(x.id);if(p)p.dog=true})}}catch(e){}return r};
var _deck24=deck;deck=function(){var a=_deck24.apply(this,arguments);if(isDog())a=a.map(function(p,i){return[p,i]}).sort(function(x,y){return((y[0].dog?1:0)-(x[0].dog?1:0))||(x[1]-y[1])}).map(function(x){return x[0]});return a};
var _vComp24b=vComp;vComp=function(){_vComp24b.apply(this,arguments);try{document.querySelectorAll("#stack .pc").forEach(function(c){var p=person(c.dataset.id),ph=c.querySelector(".ph");if(!p||!p.dog||!ph)return;var f=ph.querySelector(".fitb");
 if(!f){ph.insertAdjacentHTML("beforeend",'<div class="fitb"></div>');f=ph.querySelector(".fitb")}if(!f.querySelector(".dgb2"))f.insertAdjacentHTML("afterbegin",'<span class="bkb dgb2">🐾 '+esc(t("dg_badge"))+'</span>')})}catch(e){}};
/* peregrina de ejemplo con perro (solo sin base de datos) */
try{if(typeof PEOPLE!=="undefined"&&!PEOPLE.some(function(p){return p.id==="dog1"})){var b0=PEOPLE[0]||{};PEOPLE.push(Object.assign({},b0,{id:"dog1",n:"Lucía",age:31,c:"🇪🇸",country:"ES",langs:"ES · EN",bio:{"es": "Camino con Nala, mi galga 🐾", "gl": "Camiño con Nala, a miña galga 🐾", "en": "Walking the Camino with Nala, my greyhound 🐾", "pt": "Faço o Caminho com a Nala, a minha galga 🐾", "fr": "Je fais le Chemin avec Nala, ma lévrière 🐾", "de": "Auf dem Jakobsweg mit Nala, meiner Windhündin 🐾", "it": "Faccio il Cammino con Nala, la mia levriera 🐾", "ja": "愛犬のグレーハウンド、ナラと巡礼中 🐾", "ko": "내 그레이하운드 날라와 함께 순례길을 걸어요 🐾", "zh": "和我的灵缇犬娜拉一起走朝圣之路 🐾"},dog:true,ph:[]}))}}catch(e){}
/* el modo con perro se recuerda en la nube igual que la bici */
(function ownDog(n){if(!(window.S&&S.me&&cloud())){if(n<30)setTimeout(function(){ownDog(n+1)},1000);return}
 sb.from("profiles").select("dog").eq("id",ME_ID).maybeSingle().then(function(q){if(!(q&&!q.error&&q.data)||!!q.data.dog===!!S.me.dog)return;
  if(S.me.dogAt&&Date.now()-S.me.dogAt<7*864e5){sb.from("profiles").update({dog:!!S.me.dog}).eq("id",ME_ID).then(function(){},function(){});return}
  S.me.dog=!!q.data.dog;save();modeSw();if(S.tab==="comp")go("comp")},function(){})})(0);

/* ---------- estilos ---------- */
(function(){var s=document.createElement("style");s.textContent=
 "#modeSw.m3 button{width:32px;height:32px}#modeSw.m3 button svg{width:19px;height:19px}"+
 "@media (max-width:400px){#modeSw.m3{gap:1px;padding:1px}#modeSw.m3 button{width:28px;height:28px}#modeSw.m3 button svg{width:17px;height:17px}}"+
 "@media (min-width:371px) and (max-width:460px){.top .brand b{font-size:min(13.4px,3.45vw)!important;letter-spacing:.02em!important}}"+
 "@media (max-width:370px){#modeSw.m3 button{width:26px;height:26px}#modeSw.m3 button svg{width:15px;height:15px}.top .brand b{font-size:10px!important;letter-spacing:0!important}}"+
 ".mvid{position:relative;border-radius:16px;overflow:hidden;margin:4px 0 12px;background:#0b1626;aspect-ratio:16/9;box-shadow:0 4px 14px rgba(0,0,0,.18)}"+
 "body.mvLand #modeVid.mvid,body.mvLand .dghero{position:fixed!important;inset:0!important;z-index:2147480000!important;margin:0!important;border-radius:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;aspect-ratio:auto!important;background:#000!important}body.mvLand #modeVid video,body.mvLand .dghero video{object-fit:contain!important;width:100%!important;height:100%!important}body.mvLand .dghero .dght{display:none}body.mvLand #rdFab,body.mvLand #rdBar{display:none!important}"+ ".mvid video,.mvid img{width:100%;height:100%;object-fit:cover;display:block}"+
 ".mv-lab{position:absolute;left:10px;bottom:10px;display:flex;align-items:center;gap:6px;background:rgba(11,22,38,.72);color:#fff;font-weight:700;font-size:13px;padding:5px 10px;border-radius:999px}.mv-lab svg{width:16px;height:16px}"+
 ".mvid.m-dog .mv-lab{background:rgba(30,126,88,.88)}"+
 ".mv-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:12px 20px;background:rgba(11,22,38,.82);color:#fff;font:700 16px/1 inherit;cursor:pointer;z-index:3;box-shadow:0 4px 14px rgba(0,0,0,.3)}.mv-play span{font-size:20px}.mv-play[hidden]{display:none}"+ ".mv-err{position:absolute;left:8px;right:8px;top:50%;transform:translateY(-50%);background:rgba(160,20,20,.92);color:#fff;border-radius:12px;padding:10px 12px;font-size:13.5px;display:flex;align-items:center;gap:10px;z-index:4}.mv-err[hidden]{display:none}.mv-err .mv-et{flex:1}.mv-rt{border:0;border-radius:999px;background:#fff;color:#a01414;font:700 13px/1 inherit;padding:8px 12px;cursor:pointer}"+ ".mvid .mv-lab{bottom:46px}.dghero .dght{pointer-events:none;padding-bottom:44px}"+ ".mv-snd,.mv-x{position:absolute;top:8px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(11,22,38,.6);color:#fff;font-size:15px;display:flex;align-items:center;justify-content:center}.mv-snd{right:48px}.mv-x{right:8px}"+
 ".dgc{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;color:inherit;cursor:pointer;border:1.5px solid #2FBF71!important}"+
 ".dgc b{display:block}.dgc small{display:block;color:var(--mut);font-size:12.5px;margin-top:2px}.dga{font-size:26px;color:#1E7E58}"+
 ".dgi{width:40px;height:40px;flex:none;border-radius:12px;background:#1E7E58;color:#fff;display:flex;align-items:center;justify-content:center}.dgi svg{width:24px;height:24px}"+
 ".dgback{background:none;border:0;color:var(--blue,#1F74B8);font:600 15px/1 inherit;padding:6px 0 10px;cursor:pointer}"+
 ".dghero{position:relative;border-radius:18px;overflow:hidden;margin-bottom:12px;aspect-ratio:16/9;background:#0b1626}.dghero video{width:100%;height:100%;object-fit:cover;display:block}"+
 ".dght{position:absolute;left:0;right:0;bottom:0;display:flex;gap:10px;align-items:center;padding:30px 12px 10px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff}.dght h2{margin:0;color:#fff;font-size:20px}.dght p{margin:2px 0 0;font-size:12.5px;opacity:.9}"+
 ".dgmode{margin-bottom:10px}.dgmode .btn svg{width:18px;height:18px;vertical-align:-3px}"+
 ".dgs summary{list-style:none;cursor:pointer;font-weight:700;display:flex;align-items:center;gap:10px;font-size:15.5px}.dgs summary::-webkit-details-marker{display:none}"+
 ".dgs summary:after{content:'›';margin-left:auto;font-size:22px;color:var(--mut);transition:transform .2s}.dgs[open] summary:after{transform:rotate(90deg)}"+
 ".dge{font-size:20px;width:28px;text-align:center}.dgb{padding-top:8px;font-size:14.5px;line-height:1.5}.dgb label{display:block}"+
 ".dgl,.dgu{margin:4px 0;padding:0;list-style:none}.dgu li{padding:5px 0 5px 18px;position:relative}.dgu li:before{content:'•';position:absolute;left:4px;color:#1E7E58;font-weight:700}"+
 ".dgl li label{display:flex;gap:10px;align-items:flex-start;padding:6px 0;margin:0;font-weight:400}.dgl input{width:20px;height:20px;flex:none;margin-top:1px;accent-color:#1E7E58}"+
 ".dgppp{margin-top:12px;background:#FFF4D6;border-left:4px solid #E0A526;border-radius:10px;padding:10px 12px;color:#3a2b00}.dgppp p{margin:6px 0}"+
 ".dgfoot{font-size:11.5px;color:var(--mut);margin:6px 2px 18px;line-height:1.45}"+
 "body.dog .dgb2{background:#1E7E58;color:#fff}";
 document.head.appendChild(s)})();

/* al pasar de bici a perro no debe salir la presentación «a pie» */
if(typeof walkSplash==="function"){var _walkSplash24=walkSplash;walkSplash=function(){if(window._xlNoWalkSplash)return;return _walkSplash24.apply(this,arguments)}}

/* ---------- presentación con vídeo al cambiar de modo (igual que la bici): a pie y con perro ---------- */
function modeSplashV(src,poster,label,sub){var old=$("bkSplash");if(old)old.remove();var d=document.createElement("div");d.id="bkSplash";d.className="mvfull";d.setAttribute("role","dialog");d.setAttribute("aria-label",label);
 d.innerHTML='<video src="'+src+'" poster="'+poster+'" playsinline webkit-playsinline disableremoteplayback controlslist="nofullscreen noremoteplayback nodownload" disablepictureinpicture preload="auto"></video><button type="button" class="mvf-s" aria-label="sonido">🔊</button><div><b>'+esc(label)+'</b><span>'+esc(sub)+'</span></div><button type="button" class="mvf-x">'+esc(({es:"Saltar",gl:"Saltar",en:"Skip",pt:"Saltar",fr:"Passer",de:"Überspringen",it:"Salta",ja:"スキップ",ko:"건너뛰기",zh:"跳过"})[S.lang]||"Skip")+' ›</button>';
 document.body.appendChild(d);var v=d.querySelector("video");v.muted=false;v.volume=1;
 var close=function(){try{v.pause()}catch(e){}d.classList.remove("in");setTimeout(function(){d.remove()},350)};
 d.querySelector(".mvf-x").onclick=function(e){e.stopPropagation();close()};var sb=d.querySelector(".mvf-s");var upd=function(){sb.textContent=v.muted?"🔇":"🔊"};sb.onclick=function(e){e.stopPropagation();v.muted=!v.muted;if(v.paused){var q=v.play();if(q&&q.catch)q.catch(function(){})}upd()};v.addEventListener("volumechange",upd);v.onclick=function(e){e.stopPropagation();if(v.paused){var q=v.play();if(q&&q.catch)q.catch(function(){})}else v.pause()};
 v.addEventListener("ended",close);
 v.addEventListener("error",function(){try{console.error("[XACOBEUSLOVE vídeo] no carga",src)}catch(x){}});
 /* con sonido; si el navegador no deja, empieza en silencio y se activa con los controles */
 try{var p=v.play();if(p&&p.catch)p.catch(function(){v.muted=true;var q=v.play();if(q&&q.catch)q.catch(function(){})})}catch(e){}
 requestAnimationFrame(function(){d.classList.add("in")})}
(function(){var st=document.createElement("style");st.textContent="#bkSplash.mvfull video{width:min(96vw,720px);height:auto;max-height:70vh;aspect-ratio:auto;object-fit:contain}#bkSplash.mvfull video{max-height:calc(100dvh - 190px)}@media (orientation:landscape){#bkSplash.mvfull{padding:6px;gap:0}#bkSplash.mvfull video{width:auto;max-width:96vw;height:calc(100vh - 12px);height:calc(100dvh - 12px);max-height:calc(100dvh - 12px)}#bkSplash.mvfull>div{display:none}#bkSplash.mvfull .mvf-x{bottom:12px;right:12px;padding:10px 18px;font-size:15px;opacity:.9}}#bkSplash .mvf-s{position:absolute;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));width:48px;height:48px;border:0;border-radius:50%;background:rgba(11,22,38,.75);color:#fff;font-size:22px;cursor:pointer;z-index:2}#bkSplash .mvf-x{position:absolute;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));border:0;border-radius:999px;padding:12px 22px;background:linear-gradient(#E3C27E,#C9A45C);color:#111;font:700 17px/1 inherit;cursor:pointer}";document.head.appendChild(st)})();
if(typeof bikeSplash==="function"){bikeSplash=function(){modeSplashV("media/bici.mp4?v=6","media/bici_video.jpg","🚲 "+t("bk_bike"),(t("bk_on")||"").replace(/^\S+\s/,""))}}
walkSplash=function(){if(window._xlNoWalkSplash)return;modeSplashV("media/pie.mp4?v=5","media/camino1.jpg","🥾 "+t("dg_vid_walk"),(t("bk_off")||"").replace(/^\S+\s/,""))};
function dogSplash(){var n=(S.me&&S.me.dogInfo&&S.me.dogInfo.name)||"";modeSplashV("media/perro.mp4?v=6","media/perro.jpg","🐾 "+t("dg_vid_dog"),n?n+" 🐾":t("dg_on").replace(" 🐾",""))}
var _setMode24s=setMode;setMode=function(m){var was=curMode();_setMode24s.apply(this,arguments);if(m==="dog"&&was!=="dog"&&curMode()==="dog"){document.querySelectorAll(".toast").forEach(function(x){x.remove()});try{dogSplash()}catch(e){}}};
/* ---------- quitar el botón de «enviar a TV» (Cast) que Chrome pone encima de los vídeos ---------- */
(function(){var s=document.createElement("style");s.textContent="video::-internal-media-controls-overlay-cast-button{display:none!important}";document.head.appendChild(s);
 var nc=function(v){try{v.disableRemotePlayback=true;v.setAttribute("disableremoteplayback","")}catch(e){}};
 [].forEach.call(document.querySelectorAll("video"),nc);
 try{new MutationObserver(function(ms){ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.tagName==="VIDEO")nc(n);else if(n.querySelectorAll)[].forEach.call(n.querySelectorAll("video"),nc)})})}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}})();

/* ---------- al girar el móvil: el vídeo del modo ocupa toda la pantalla (sin la pantalla completa del navegador) ---------- */
(function(){var mq=window.matchMedia?matchMedia("(orientation: landscape) and (max-height: 600px)"):null;
 function upd(){var on=!!(mq&&mq.matches&&(document.getElementById("modeVid")||document.querySelector(".dghero"))&&!document.getElementById("xlGame")&&!document.getElementById("bkSplash"));document.body.classList.toggle("mvLand",on)}
 if(mq){if(mq.addEventListener)mq.addEventListener("change",upd);else if(mq.addListener)mq.addListener(upd)}
 addEventListener("resize",upd);setInterval(upd,1000);upd()})();
