export const SCENE_UNITS_PER_KM: number = 0.00097847;

export const LANDING_SITES = [
  { "id": "apollo11",   "name": "Apollo 11",        "color": 0xFF00FF,     "year": 1969, "lat": 0.67,   "lon": 23.47,"flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_11" },
  { "id": "apollo12",   "name": "Apollo 12",        "color": 0xFF00FF,     "year": 1969, "lat": -3.01,  "lon": -23.42,"flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_12" },
  { "id": "apollo14",   "name": "Apollo 14",        "color": 0xFF00FF,     "year": 1971, "lat": -3.65,  "lon": -17.48,"flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_14" },
  { "id": "apollo15",   "name": "Apollo 15",        "color": 0xFF00FF,     "year": 1971, "lat": 26.13,  "lon": 3.63, "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_15" },
  { "id": "apollo16",   "name": "Apollo 16",        "color": 0xFF00FF,     "year": 1972, "lat": -8.97,  "lon": 15.50, "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_16" },
  { "id": "apollo17",   "name": "Apollo 17",        "color": 0xFF00FF,     "year": 1972, "lat": 20.19,  "lon": 30.77, "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Apollo_17" },

  { "id": "luna9",      "name": "Luna 9",           "color": 0xFF0000, "year": 1966, "lat": 7.07,   "lon": -64.37, "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_9" },
  { "id": "luna13",     "name": "Luna 13",          "color": 0xFF0000, "year": 1966, "lat": 18.87,  "lon": -62.05,  "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_13" },
  { "id": "luna16",     "name": "Luna 16",          "color": 0xFF0000, "year": 1970, "lat": -0.51,  "lon": 56.36,   "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_16" },
  { "id": "luna17",     "name": "Luna 17",          "color": 0xFF0000, "year": 1970, "lat": 38.24,  "lon": -35.00,  "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_17" },
  { "id": "luna20",     "name": "Luna 20",          "color": 0xFF0000, "year": 1972, "lat": 3.79,   "lon": 56.62,   "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_20" },
  { "id": "luna21",     "name": "Luna 21",          "color": 0xFF0000, "year": 1973, "lat": 26.00,  "lon": 30.41,   "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_21" },
  { "id": "luna24",     "name": "Luna 24",          "color": 0xFF0000, "year": 1976, "lat": 12.71,  "lon": 62.21,   "flag": "ussr", "wikipedia": "https://fr.wikipedia.org/wiki/Luna_24" },

  { "id": "surveyor1",  "name": "Surveyor 1",       "color": 0x01FFFF, "year": 1966, "lat": -2.47,  "lon": -43.34,  "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_1" },
  { "id": "surveyor3",  "name": "Surveyor 3",       "color": 0x01FFFF, "year": 1967, "lat": -3.02,  "lon": -23.42,  "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_3" },
  { "id": "surveyor5",  "name": "Surveyor 5",       "color": 0x01FFFF, "year": 1967, "lat": 1.46,   "lon": 23.19,   "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_5" },
  { "id": "surveyor6",  "name": "Surveyor 6",       "color": 0x01FFFF, "year": 1967, "lat": 0.47,   "lon": -1.43,   "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_6" },
  { "id": "surveyor7",  "name": "Surveyor 7",       "color": 0x01FFFF, "year": 1968, "lat": -40.98, "lon": -11.51,  "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Surveyor_7" },

  { "id": "change3",    "name": "Chang'e 3", "color": 0xFFFF04,     "year": 2013, "lat": 44.12,  "lon": -19.51,  "flag": "china", "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_3" },
  { "id": "change4",    "name": "Chang'e 4","color": 0xFFFF04,    "year": 2019, "lat": -45.44, "lon": 177.60,  "flag": "china", "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_4" },
  { "id": "change5",    "name": "Chang'e 5",        "color": 0xFFFF04,     "year": 2020, "lat": 43.06,  "lon": -51.92,  "flag": "china", "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_5" },
  { "id": "change6",    "name": "Chang'e 6",        "color": 0xFFFF04,     "year": 2024, "lat": -41.63, "lon": -153.98, "flag": "china", "wikipedia": "https://fr.wikipedia.org/wiki/Chang'e_6" },

  { "id": "chandrayaan3","name": "Chandrayaan-3", "color": 0x3A3AFF, "year": 2023, "lat": -69.37, "lon": 32.32,"flag": "india", "wikipedia": "https://fr.wikipedia.org/wiki/Chandrayaan-3" },

  { "id": "slim",       "name": "SLIM",             "color": 0xD45500, "year": 2024, "lat": -13.32, "lon": 25.25,   "flag": "japan", "wikipedia": "https://fr.wikipedia.org/wiki/SLIM" },

  { "id": "im1",        "name": "IM-1",  "color": 0x01FF00, "year": 2024, "lat": -80.13, "lon": 1.44,   "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Intuitive_Machines_One" },
  { "id": "im2",        "name": "IM-2",    "color": 0x01FF00, "year": 2025, "lat": -84.79, "lon": 29.20,   "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Intuitive_Machines_2" },
  { "id": "blueghost1", "name": "Blue Ghost 1",     "color": 0x01FF00, "year": 2025, "lat": 18.56,  "lon": 61.81,   "flag": "united-states", "wikipedia": "https://fr.wikipedia.org/wiki/Blue_Ghost_Mission_1" }
];