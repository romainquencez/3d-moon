export const MOON_RADIUS: number = 1.7;

// export const LANDING_SITES = [
//   { "id": "apollo11",   "name": "Apollo 11",        "group": "apollo",     "year": 1969, "lat": 0.67,   "lon": 23.47,   "notes": "Mare Tranquillitatis — premiers pas sur la Lune" },
//   { "id": "apollo12",   "name": "Apollo 12",        "group": "apollo",     "year": 1969, "lat": -3.01,  "lon": -23.42,  "notes": "Océan des Tempêtes, à 200 m de Surveyor 3" },
//   { "id": "apollo14",   "name": "Apollo 14",        "group": "apollo",     "year": 1971, "lat": -3.65,  "lon": -17.48,  "notes": "Fra Mauro" },
//   { "id": "apollo15",   "name": "Apollo 15",        "group": "apollo",     "year": 1971, "lat": 26.13,  "lon": 3.63,    "notes": "Hadley-Apennins" },
//   { "id": "apollo16",   "name": "Apollo 16",        "group": "apollo",     "year": 1972, "lat": -8.97,  "lon": 15.50,   "notes": "Descartes" },
//   { "id": "apollo17",   "name": "Apollo 17",        "group": "apollo",     "year": 1972, "lat": 20.19,  "lon": 30.77,   "notes": "Taurus-Littrow — dernière mission habitée" },
//
//   { "id": "luna9",      "name": "Luna 9",           "group": "precurseur", "year": 1966, "lat": 7.07,   "lon": -64.37,  "notes": "1er alunissage en douceur de l'histoire" },
//   { "id": "surveyor1",  "name": "Surveyor 1",       "group": "precurseur", "year": 1966, "lat": -2.47,  "lon": -43.34,  "notes": "1er alunissage américain" },
//   { "id": "luna13",     "name": "Luna 13",          "group": "precurseur", "year": 1966, "lat": 18.87,  "lon": -62.05,  "notes": "" },
//   { "id": "surveyor3",  "name": "Surveyor 3",       "group": "precurseur", "year": 1967, "lat": -3.02,  "lon": -23.42,  "notes": "Visité par les astronautes d'Apollo 12" },
//   { "id": "surveyor5",  "name": "Surveyor 5",       "group": "precurseur", "year": 1967, "lat": 1.46,   "lon": 23.19,   "notes": "" },
//   { "id": "surveyor6",  "name": "Surveyor 6",       "group": "precurseur", "year": 1967, "lat": 0.47,   "lon": -1.43,   "notes": "Sinus Medii — 1er « saut » d'un engin sur la Lune" },
//   { "id": "surveyor7",  "name": "Surveyor 7",       "group": "precurseur", "year": 1968, "lat": -40.98, "lon": -11.51,  "notes": "Près du cratère Tycho" },
//   { "id": "luna16",     "name": "Luna 16",          "group": "precurseur", "year": 1970, "lat": -0.51,  "lon": 56.36,   "notes": "1er retour d'échantillon robotique" },
//   { "id": "luna17",     "name": "Luna 17",          "group": "precurseur", "year": 1970, "lat": 38.24,  "lon": -35.00,  "notes": "Dépose le rover Lunokhod 1" },
//   { "id": "luna20",     "name": "Luna 20",          "group": "precurseur", "year": 1972, "lat": 3.79,   "lon": 56.62,   "notes": "" },
//   { "id": "luna21",     "name": "Luna 21",          "group": "precurseur", "year": 1973, "lat": 26.00,  "lon": 30.41,   "notes": "Dépose le rover Lunokhod 2" },
//   { "id": "luna24",     "name": "Luna 24",          "group": "precurseur", "year": 1976, "lat": 12.71,  "lon": 62.21,   "notes": "Dernière mission soviétique sur la Lune" },
//
//   { "id": "change3",    "name": "Chang'e 3 / Yutu", "group": "change",     "year": 2013, "lat": 44.12,  "lon": -19.51,  "notes": "Dépose le rover Yutu", "far_side": false },
//   { "id": "change4",    "name": "Chang'e 4 / Yutu-2","group": "change",    "year": 2019, "lat": -45.44, "lon": 177.60,  "notes": "1er alunissage sur la face cachée — cratère Von Kármán", "far_side": true },
//   { "id": "change5",    "name": "Chang'e 5",        "group": "change",     "year": 2020, "lat": 43.06,  "lon": -51.92,  "notes": "Retour d'échantillon, près de Mons Rümker", "far_side": false },
//   { "id": "change6",    "name": "Chang'e 6",        "group": "change",     "year": 2024, "lat": -41.63, "lon": -153.98, "notes": "1er retour d'échantillon depuis la face cachée", "far_side": true },
//
//   { "id": "chandrayaan3","name": "Chandrayaan-3 / Vikram", "group": "inde_japon", "year": 2023, "lat": -69.37, "lon": 32.32, "notes": "Le plus proche du pôle Sud jamais atteint" },
//   { "id": "slim",       "name": "SLIM",             "group": "inde_japon", "year": 2024, "lat": -13.32, "lon": 25.25,   "notes": "Atterrissage de précision — posé sur le flanc" },
//
//   { "id": "im1",        "name": "IM-1 / Odysseus",  "group": "commercial", "year": 2024, "lat": -80.13, "lon": 1.44,    "notes": "1er alunissage privé réussi — posé en biais" },
//   { "id": "im2",        "name": "IM-2 / Athena",    "group": "commercial", "year": 2025, "lat": -84.79, "lon": 29.20,   "notes": "Couché sur le flanc dans un cratère, Mons Mouton" },
//   { "id": "blueghost1", "name": "Blue Ghost 1",     "group": "commercial", "year": 2025, "lat": 18.56,  "lon": 61.81,   "notes": "Mare Crisium — alunissage nominal" }
// ];

export const LANDING_SITES = [
  { "id": "apollo11",   "name": "Apollo 11",        "group": "apollo",     "year": 1969, "lat": 0.67,   "lon": 23.47,   "notes": "Mare Tranquillitatis — premiers pas sur la Lune", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_11" },
  { "id": "apollo12",   "name": "Apollo 12",        "group": "apollo",     "year": 1969, "lat": -3.01,  "lon": -23.42,  "notes": "Océan des Tempêtes, à 200 m de Surveyor 3", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_12" },
  { "id": "apollo14",   "name": "Apollo 14",        "group": "apollo",     "year": 1971, "lat": -3.65,  "lon": -17.48,  "notes": "Fra Mauro", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_14" },
  { "id": "apollo15",   "name": "Apollo 15",        "group": "apollo",     "year": 1971, "lat": 26.13,  "lon": 3.63,    "notes": "Hadley-Apennins", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_15" },
  { "id": "apollo16",   "name": "Apollo 16",        "group": "apollo",     "year": 1972, "lat": -8.97,  "lon": 15.50,   "notes": "Descartes", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_16" },
  { "id": "apollo17",   "name": "Apollo 17",        "group": "apollo",     "year": 1972, "lat": 20.19,  "lon": 30.77,   "notes": "Taurus-Littrow — dernière mission habitée", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_17" },

  { "id": "luna9",      "name": "Luna 9",           "group": "precurseur", "year": 1966, "lat": 7.07,   "lon": -64.37,  "notes": "1er alunissage en douceur de l'histoire", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_9" },
  { "id": "surveyor1",  "name": "Surveyor 1",       "group": "precurseur", "year": 1966, "lat": -2.47,  "lon": -43.34,  "notes": "1er alunissage américain", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_1" },
  { "id": "luna13",     "name": "Luna 13",          "group": "precurseur", "year": 1966, "lat": 18.87,  "lon": -62.05,  "notes": "", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_13" },
  { "id": "surveyor3",  "name": "Surveyor 3",       "group": "precurseur", "year": 1967, "lat": -3.02,  "lon": -23.42,  "notes": "Visité par les astronautes d'Apollo 12", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_3" },
  { "id": "surveyor5",  "name": "Surveyor 5",       "group": "precurseur", "year": 1967, "lat": 1.46,   "lon": 23.19,   "notes": "", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_5" },
  { "id": "surveyor6",  "name": "Surveyor 6",       "group": "precurseur", "year": 1967, "lat": 0.47,   "lon": -1.43,   "notes": "Sinus Medii — 1er « saut » d'un engin sur la Lune", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_6" },
  { "id": "surveyor7",  "name": "Surveyor 7",       "group": "precurseur", "year": 1968, "lat": -40.98, "lon": -11.51,  "notes": "Près du cratère Tycho", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_7" },
  { "id": "luna16",     "name": "Luna 16",          "group": "precurseur", "year": 1970, "lat": -0.51,  "lon": 56.36,   "notes": "1er retour d'échantillon robotique", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_16" },
  { "id": "luna17",     "name": "Luna 17",          "group": "precurseur", "year": 1970, "lat": 38.24,  "lon": -35.00,  "notes": "Dépose le rover Lunokhod 1", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_17" },
  { "id": "luna20",     "name": "Luna 20",          "group": "precurseur", "year": 1972, "lat": 3.79,   "lon": 56.62,   "notes": "", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_20" },
  { "id": "luna21",     "name": "Luna 21",          "group": "precurseur", "year": 1973, "lat": 26.00,  "lon": 30.41,   "notes": "Dépose le rover Lunokhod 2", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_21" },
  { "id": "luna24",     "name": "Luna 24",          "group": "precurseur", "year": 1976, "lat": 12.71,  "lon": 62.21,   "notes": "Dernière mission soviétique sur la Lune", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_24" },

  { "id": "change3",    "name": "Chang'e 3 / Yutu", "group": "change",     "year": 2013, "lat": 44.12,  "lon": -19.51,  "notes": "Dépose le rover Yutu", "far_side": false, "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_3" },
  { "id": "change4",    "name": "Chang'e 4 / Yutu-2","group": "change",    "year": 2019, "lat": -45.44, "lon": 177.60,  "notes": "1er alunissage sur la face cachée — cratère Von Kármán", "far_side": true, "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_4" },
  { "id": "change5",    "name": "Chang'e 5",        "group": "change",     "year": 2020, "lat": 43.06,  "lon": -51.92,  "notes": "Retour d'échantillon, près de Mons Rümker", "far_side": false, "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_5" },
  { "id": "change6",    "name": "Chang'e 6",        "group": "change",     "year": 2024, "lat": -41.63, "lon": -153.98, "notes": "1er retour d'échantillon depuis la face cachée", "far_side": true, "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_6" },

  { "id": "chandrayaan3","name": "Chandrayaan-3 / Vikram", "group": "inde_japon", "year": 2023, "lat": -69.37, "lon": 32.32, "notes": "Le plus proche du pôle Sud jamais atteint", "wikipedia": "https://fr.wikipedia.org/wiki/Chandrayaan-3" },
  { "id": "slim",       "name": "SLIM",             "group": "inde_japon", "year": 2024, "lat": -13.32, "lon": 25.25,   "notes": "Atterrissage de précision — posé sur le flanc", "wikipedia": "https://fr.wikipedia.org/wiki/SLIM" },

  { "id": "im1",        "name": "IM-1 / Odysseus",  "group": "commercial", "year": 2024, "lat": -80.13, "lon": 1.44,    "notes": "1er alunissage privé réussi — posé en biais", "wikipedia": "https://fr.wikipedia.org/wiki/Intuitive_Machines_One" },
  { "id": "im2",        "name": "IM-2 / Athena",    "group": "commercial", "year": 2025, "lat": -84.79, "lon": 29.20,   "notes": "Couché sur le flanc dans un cratère, Mons Mouton", "wikipedia": "https://fr.wikipedia.org/wiki/Intuitive_Machines_2" },
  { "id": "blueghost1", "name": "Blue Ghost 1",     "group": "commercial", "year": 2025, "lat": 18.56,  "lon": 61.81,   "notes": "Mare Crisium — alunissage nominal", "wikipedia": "https://fr.wikipedia.org/wiki/Blue_Ghost_Mission_1" }
];