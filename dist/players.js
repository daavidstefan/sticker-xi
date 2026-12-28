"use strict";

// Panini SuperLiga 2026/27. Keys are sticker IDs, not squad numbers.
// Sources and exceptions are documented in docs/players.md.
globalThis.stickerPlayers = (() => {
  const players = new Map();

  function add(id, name, shirt, birth, country, height, position, foot, variant) {
    players.set(String(id), { name, shirt, birth, country, height, position, foot, variant });
  }

  function star(id, baseId) {
    players.set(String(id), { ...players.get(String(baseId)), variant: "Vedeta echipei" });
  }

  // Universitatea Craiova
  add(22, "Laurențiu Popescu", 21, "1997-01-18", "RO", 186, "Portar", "Drept");
  add(23, "Oleksandr Romanchuk", 3, "1999-12-16", "UA", 193, "Fundaș central", "Drept");
  add(24, "Nikola Stevanović", 24, "1998-09-13", "RS", 190, "Fundaș central", "Drept");
  add(25, "Adrian Rus", 28, "1996-03-18", "RO", 188, "Fundaș central", "Drept");
  add(26, "Nicușor Bancu", 11, "1992-09-18", "RO", 178, "Fundaș stânga", "Stâng");
  add(27, "Alexandru Crețu", 4, "1992-04-24", "RO", 190, "Mijlocaș defensiv", "Drept");
  add(28, "Samuel Teles", 23, "1997-02-28", "PT", 180, "Mijlocaș central", "Drept");
  add(29, "Vladimir Screciu", 6, "2000-01-13", "RO", 184, "Fundaș central", "Drept");
  add(30, "Tudor Băluță", 8, "1999-03-27", "RO", 192, "Mijlocaș defensiv", "Drept");
  add(31, "João Lameira", 16, "1999-04-19", "PT", 175, "Mijlocaș defensiv", "Drept");
  add(32, "Alexandru Cicâldău", 20, "1997-07-08", "RO", 178, "Mijlocaș central", "Drept");
  add(33, "David Matei", 30, "2006-07-19", "RO", 172, "Extremă dreapta", "Stâng");
  add(34, "Ștefan Baiaram", 10, "2002-12-31", "RO", 185, "Extremă stânga", "Drept");
  add(35, "Carlos Mora", 17, "2001-03-18", "CR", 178, "Mijlocaș dreapta", "Drept");
  add(36, "Monday Etim", 12, "1998-12-04", "NG", 176, "Extremă dreapta", "Drept");
  add(37, "Steven Nsimba", 7, "1996-05-31", "FR", 183, "Atacant central", "Drept");
  add(38, "Assad Al-Hamlawi", 9, "2000-10-27", "PS", 188, "Atacant central", "Drept");
  add(42, "Luca Băsceanu", 29, "2006-05-17", "RO", 175, "Extremă stânga", "Drept", "Stea în devenire");
  star(41, 34);

  // Universitatea Cluj
  add(46, "Alin Chinteș", 2, "2006-02-07", "RO", 175, "Fundaș dreapta", "Stâng", "Stea în devenire");
  add(47, "Ștefan Lefter", 1, "2004-11-18", "RO", 190, "Portar", "Drept");
  add(48, "Iulian Cristea", 6, "1994-07-17", "RO", 184, "Fundaș central", "Drept");
  add(49, "Dino Mikanović", 24, "1994-05-07", "HR", 174, "Fundaș dreapta", "Drept");
  add(50, "Florent Poulolo", 22, "1997-01-02", "MQ", 189, "Fundaș central", "Drept");
  add(51, "Alexandru Chipciu", 27, "1989-05-18", "RO", 176, "Fundaș stânga", "Drept");
  add(52, "Friday Adams", 12, "2002-11-23", "NG", 172, "Fundaș dreapta", "Drept");
  add(53, "Mouhamadou Drammeh", 7, "1999-05-15", "GM", 188, "Mijlocaș defensiv", "Stâng");
  add(54, "Dorin Codrea", 8, "1997-06-13", "RO", 185, "Mijlocaș defensiv", "Drept");
  add(55, "Pedro Pinho", 18, "2000-04-06", "PT", 189, "Mijlocaș defensiv", "Drept");
  add(56, "Ovidiu Bic", 94, "1994-02-23", "RO", 177, "Mijlocaș central", "Stâng");
  add(57, "Dan Nistor", 10, "1988-05-06", "RO", 180, "Mijlocaș ofensiv", "Drept");
  add(58, "Jug Stanojev", 33, "1999-07-29", "RS", 175, "Extremă dreapta", "Drept");
  add(59, "Marius Ștefănescu", 11, "1998-08-14", "RO", 168, "Extremă dreapta", "Stâng");
  add(60, "Oucasse Mendy", 29, "2001-06-01", "FR", 182, "Extremă stânga", "Stâng");
  add(61, "Alibek Aliev", 25, "1996-08-16", "SE", 190, "Atacant central", "Drept");
  add(62, "Jovo Lukić", 17, "1998-11-28", "BA", 190, "Atacant central", "Stâng");
  add(63, "Issouf Macalou", 19, "1998-12-27", "CI", 187, "Extremă dreapta", "Stâng");
  star(45, 63);

  // CFR Cluj
  add(64, "Octavian Vâlceanu", 31, "1996-10-13", "RO", 188, "Portar", "Drept");
  add(65, "Mário Camora", 45, "1986-11-10", "RO", 179, "Fundaș stânga", "Stâng");
  add(66, "Renato Pantalon", 42, "1997-10-27", "HR", 194, "Fundaș central", "Drept");
  add(67, "Christopher Braun", 47, "1991-07-15", "DE", 181, "Fundaș dreapta", "Ambele");
  add(68, "Viktor Kun", 86, "2004-07-18", "RO", 181, "Fundaș dreapta", "Drept");
  add(69, "Simão Rocha", 14, "2000-12-13", "PT", 186, "Fundaș stânga", "Stâng");
  add(70, "Iva Gelashvili", 3, "2001-04-08", "GE", 192, "Fundaș central", "Ambele");
  add(71, "Francisco Barrios", 5, "2002-02-19", "UY", 181, "Mijlocaș central", "Drept");
  add(72, "Ovidiu Perianu", 6, "2002-04-16", "RO", 180, "Mijlocaș defensiv", "Drept");
  add(73, "Alin Fică", 8, "2001-06-14", "RO", 180, "Mijlocaș central", "Drept");
  add(74, "Ervin Omić", 18, "2003-01-20", "AT", 185, "Mijlocaș defensiv", "Drept");
  add(75, "Andres Sfait", 77, "2004-12-09", "RO", 182, "Extremă stânga", "Drept");
  add(76, "Adrian Păun", 10, "1995-04-01", "RO", 177, "Mijlocaș central", "Drept");
  add(77, "Adi Nalić", 7, "1997-12-01", "BA", 190, "Mijlocaș ofensiv", "Drept");
  add(78, "Andrei Cordea", 11, "1999-06-24", "RO", 180, "Extremă dreapta", "Stâng");
  add(79, "Sergiu Buș", 19, "1992-11-02", "RO", 185, "Atacant central", "Drept");
  add(80, "Stefan Dražić", 9, "1992-08-14", "RS", 187, "Atacant central", "Drept");
  add(84, "Lorenzo Biliboc", 17, "2006-10-22", "RO", 178, "Extremă dreapta", "Drept", "Stea în devenire");
  star(83, 78);

  // Dinamo București
  add(88, "Ianis Tarbă", 23, "2006-07-04", "RO", 177, "Extremă dreapta", "Ambele", "Stea în devenire");
  add(89, "Alaa Bellaarouch", 36, "2002-02-01", "MA", 189, "Portar", "Drept");
  add(90, "Darío Benavides", 22, "2003-01-12", "ES", 178, "Fundaș dreapta", "Drept");
  add(91, "Martín Pascual", 44, "1999-08-04", "ES", 190, "Fundaș central", "Drept");
  add(92, "David Irimia", 20, "2006-05-12", "RO", 174, "Fundaș dreapta", "Drept");
  add(93, "Nikita Stoinov", 15, "2005-08-24", "IL", 192, "Fundaș central", "Stâng");
  add(94, "Raul Opruț", 31, "1998-01-04", "RO", 184, "Fundaș stânga", "Stâng");
  add(95, "Imran Fetai", 5, "2002-08-02", "MK", 188, "Fundaș central", "Drept");
  add(96, "Andrei Mărginean", 90, "2001-07-03", "RO", 193, "Mijlocaș defensiv", "Drept");
  add(97, "Alberto Soro", 29, "1999-03-09", "ES", 173, "Mijlocaș central", "Stâng");
  add(98, "Matthias Verreth", 6, "1998-02-20", "BE", 181, "Mijlocaș defensiv", "Drept");
  add(99, "Cătălin Cîrjan", 10, "2002-12-01", "RO", 174, "Mijlocaș ofensiv", "Drept");
  add(100, "Danny Armstrong", 77, "1997-10-11", "GB-SCT", 175, "Extremă dreapta", "Stâng");
  add(101, "Alexandru Musi", 7, "2004-07-17", "RO", 180, "Extremă stânga", "Drept");
  add(102, "Adrian Mazilu", 26, "2005-09-13", "RO", 186, "Extremă dreapta", "Stâng");
  add(103, "Oliver Hintsa", 18, "2001-01-01", "ER", 183, "Atacant central", "Drept");
  add(104, "Mamoudou Karamoko", 9, "1999-06-08", "FR", 188, "Atacant central", "Drept");
  add(105, "George Pușcaș", 47, "1996-04-08", "RO", 188, "Atacant central", "Drept");
  star(87, 99);

  // Rapid București
  add(106, "Marian Aioani", 16, "1999-11-07", "RO", 187, "Portar", "Drept");
  add(107, "Alexandru Pașcanu", 5, "1998-09-28", "RO", 187, "Fundaș central", "Drept");
  add(108, "Denis Ciobotariu", 13, "1998-06-10", "RO", 187, "Fundaș central", "Drept");
  add(109, "Lars Kramer", 6, "1999-07-11", "NL", 192, "Fundaș central", "Drept");
  add(110, "Cristian Manea", 23, "1997-08-09", "RO", 183, "Fundaș dreapta", "Drept");
  add(111, "Răzvan Onea", 19, "1998-05-19", "RO", 171, "Fundaș dreapta", "Drept");
  add(112, "Robert Sălceanu", 21, "2004-01-13", "RO", 180, "Fundaș stânga", "Stâng");
  add(113, "Cătălin Vulturar", 15, "2004-03-09", "RO", 181, "Mijlocaș defensiv", "Drept");
  add(114, "Vladan Bubanja", 22, "1999-02-21", "ME", 193, "Mijlocaș defensiv", "Drept");
  add(115, "Constantin Grameni", 8, "2002-10-23", "RO", 179, "Mijlocaș central", "Stâng");
  add(116, "Rareș Pop", 55, "2005-06-14", "RO", 178, "Extremă dreapta", "Stâng");
  add(117, "Claudiu Petrila", 10, "2000-11-07", "RO", 176, "Extremă stânga", "Drept");
  add(118, "Alexandru Dobre", 29, "1998-08-30", "RO", 185, "Extremă dreapta", "Ambele");
  add(119, "Olimpiu Moruțan", 80, "1999-04-25", "RO", 173, "Extremă dreapta", "Stâng");
  add(120, "Mohammed Kamara", 7, "1997-10-31", "LR", 183, "Extremă stânga", "Drept");
  add(121, "Filip Stojilković", 9, "2000-01-04", "CH", 186, "Atacant central", "Drept");
  add(122, "Timotej Jambor", 90, "2003-04-04", "SK", 183, "Atacant central", "Drept");
  add(126, "Jason Kodor", 77, "2006-01-09", "RO", 195, "Atacant central", "Drept", "Stea în devenire");
  star(125, 118);

  // FC Argeș
  add(130, "Michael Idowu", 7, "2006-08-23", "NG", 171, "Extremă dreapta", "Stâng", "Stea în devenire");
  add(131, "Cătălin Căbuz", 34, "1996-06-18", "RO", 187, "Portar", "Drept");
  add(132, "Costinel Tofan", 2, "1996-08-02", "RO", 172, "Fundaș dreapta", "Drept");
  add(133, "Leard Sadriu", 3, "2001-04-22", "XK", 188, "Fundaș central", "Stâng");
  add(134, "Mario Tudose", 6, "2005-01-21", "RO", 188, "Fundaș central", "Drept");
  add(135, "Florin Borța", 23, "1999-06-21", "RO", 175, "Fundaș stânga", "Drept");
  add(136, "Guilherme Garutti", 15, "1994-03-08", "BR", 194, "Fundaș central", "Drept");
  add(137, "Dorinel Oancea", 26, "1997-04-02", "RO", 176, "Fundaș dreapta", "Drept");
  add(138, "Oluwatobiloba Alagbe", 69, "2000-04-24", "NG", 187, "Mijlocaș defensiv", "Drept");
  add(139, "Taylor Luvambo", 92, "1999-07-05", "FR", 180, "Extremă stânga", "Drept");
  add(140, "Silviu Balaure", 96, "1996-02-06", "RO", 180, "Mijlocaș dreapta", "Drept");
  add(141, "Vadim Rață", 22, "1993-05-05", "MD", 173, "Mijlocaș central", "Drept");
  add(142, "Rober Sierra", 27, "1996-05-21", "ES", 181, "Mijlocaș defensiv", "Drept");
  add(143, "Ionuț Rădescu", 16, "1995-03-20", "RO", 173, "Mijlocaș central", "Drept");
  add(144, "Claudiu Micovschi", 19, "1999-05-19", "RO", 180, "Extremă dreapta", "Stâng");
  add(145, "Yanis Pîrvu", 11, "2007-04-02", "RO", 173, "Extremă stânga", "Drept");
  add(146, "Robert Moldoveanu", 99, "1999-03-08", "RO", 179, "Extremă stânga", "Drept");
  add(147, "Ricardo Matos", 17, "2000-03-25", "PT", 183, "Atacant central", "Drept");
  star(129, 142);

  // UTA Arad
  add(148, "Márcio Rosa", 1, "1997-02-23", "CV", 187, "Portar", "Drept");
  add(149, "Peter Ouaneh", 15, "1998-04-04", "FR", 184, "Fundaș central", "Drept");
  add(150, "Dmytro Pospelov", 60, "1991-10-19", "UA", 185, "Fundaș central", "Drept");
  add(151, "Alexandru Benga", 4, "1989-06-15", "RO", 188, "Fundaș central", "Drept");
  add(152, "Din Alomerovic", 3, "1997-06-29", "MK", 174, "Fundaș stânga", "Stâng");
  add(153, "Andrea Padula", 72, "1996-04-04", "RO", 183, "Fundaș stânga", "Drept");
  add(154, "Andrei Dorobanțu", 2, "2004-08-29", "RO", 179, "Fundaș dreapta", "Drept");
  add(155, "Samuel Gueulette", 14, "2000-05-19", "RW", 182, "Mijlocaș central", "Drept");
  add(156, "Richard Odada", 16, "2000-11-25", "KE", 190, "Mijlocaș central", "Drept");
  add(157, "Sota Mino", 5, "1994-10-20", "JP", 181, "Mijlocaș central", "Drept");
  add(158, "Alin Roman", 8, "1994-01-27", "RO", 173, "Mijlocaș ofensiv", "Stâng");
  add(159, "Jayson Papeau", 77, "1996-06-30", "FR", 179, "Extremă stânga", "Drept");
  add(160, "Marinos Tzionis", 10, "2001-07-16", "CY", 169, "Extremă stânga", "Drept");
  add(161, "Alexi Pitu", 80, "2002-06-05", "DE", 180, "Mijlocaș ofensiv", "Drept");
  add(162, "Hakim Abdallah", 11, "1998-01-09", "MG", 175, "Atacant central", "Drept");
  add(163, "Marius Coman", 9, "1996-07-31", "RO", 185, "Atacant central", "Drept");
  add(164, "Ismet Sinani", 7, "1999-05-31", "XK", 185, "Atacant central", "Drept");
  add(168, "Denis Țăroi", 20, "2008-04-06", "RO", 170, "Mijlocaș ofensiv", "Drept", "Stea în devenire");
  star(167, 158);

  // FCSB
  add(172, "Ricardo Pădurariu", 4, "2007-05-23", "RO", 175, "Fundaș stânga", "Stâng", "Stea în devenire");
  add(173, "Ștefan Târnovanu", 32, "2000-05-09", "RO", 197, "Portar", "Drept");
  add(174, "Ronny Labonne", 97, "1997-09-14", "MQ", 180, "Fundaș dreapta", "Drept");
  add(175, "Dylan Batubinsika", 21, "1996-02-15", "CD", 185, "Fundaș central", "Drept");
  add(176, "Joyskim Dawa", 5, "1996-04-09", "CM", 194, "Fundaș central", "Drept");
  add(177, "André Duarte", 3, "1997-09-12", "PT", 195, "Fundaș central", "Drept");
  add(178, "Ofri Arad", 15, "1998-09-11", "IL", 181, "Mijlocaș defensiv", "Drept");
  add(179, "Karlo Muhar", 73, "1996-01-17", "HR", 190, "Mijlocaș defensiv", "Ambele");
  add(180, "João Paulo", 18, "1998-05-26", "CV", 180, "Mijlocaș defensiv", "Stâng");
  add(181, "Eddy Gnahoré", 8, "1993-11-14", "FR", 188, "Mijlocaș defensiv", "Drept");
  add(182, "Juri Cisotti", 31, "1993-05-05", "IT", 175, "Mijlocaș central", "Drept");
  add(183, "Mihai Toma", 22, "2007-02-17", "RO", 172, "Mijlocaș stânga", "Drept");
  add(184, "Meriton Korenica", 7, "1996-12-15", "XK", 175, "Extremă stânga", "Drept");
  add(185, "Aymen Boutoutaou", 28, "2001-02-18", "DZ", 174, "Extremă dreapta", "Drept");
  add(186, "Alexandru Stoian", 90, "2007-12-15", "RO", 183, "Atacant central", "Drept");
  add(187, "David Miculescu", 11, "2001-05-02", "RO", 190, "Extremă dreapta", "Stâng");
  add(188, "Denis Drăguș", 10, "1999-07-06", "RO", 185, "Atacant central", "Drept");
  add(189, "Arnold Garita", 14, "1995-06-18", "CM", 186, "Atacant central", "Drept");
  star(171, 188);

  // Oțelul Galați
  add(190, "Cosmin Dur-Bozoancă", 1, "1998-02-15", "RO", 186, "Portar", "Stâng");
  add(191, "Dominick Zator", 44, "1994-09-18", "CA", 188, "Fundaș central", "Drept");
  add(192, "Habib Sylla", 5, "1999-02-12", "CI", 178, "Fundaș dreapta", "Drept");
  add(193, "Paul Iacob", 6, "1996-06-21", "RO", 185, "Fundaș central", "Stâng");
  add(194, "Milen Zhelev", 2, "1993-07-15", "BG", 180, "Fundaș dreapta", "Drept");
  add(195, "Kazu", 88, "2000-03-18", "BR", 183, "Fundaș stânga", "Stâng");
  add(196, "Giannis Christopoulos", 3, "2000-06-22", "GR", 191, "Fundaș central", "Drept");
  add(197, "Miguel Silva", 28, "1995-12-20", "PT", 191, "Fundaș stânga", "Stâng");
  add(198, "Teodor Lungu", 39, "1995-06-12", "MD", 180, "Mijlocaș defensiv", "Drept");
  add(199, "Denis Bordun", 24, "2005-09-24", "RO", 175, "Extremă dreapta", "Drept");
  add(200, "Pedro Nuno", 27, "1995-01-13", "PT", 174, "Mijlocaș ofensiv", "Drept");
  add(201, "Andrei Ciobanu", 17, "1998-01-18", "RO", 176, "Mijlocaș ofensiv", "Drept");
  add(202, "Matei Frunză", 30, "2006-03-12", "RO", 185, "Extremă dreapta", "Drept");
  add(203, "João Paulino", 7, "1998-05-26", "CV", 181, "Extremă stânga", "Drept");
  add(204, "Andrézinho", 10, "1996-12-01", "PT", 174, "Extremă stânga", "Drept");
  add(205, "Patrick Fernandes", 9, "1993-12-13", "CV", 190, "Atacant central", "Drept");
  add(206, "Zé Turbo", 11, "1996-10-22", "GW", 188, "Atacant central", "Stâng");
  add(210, "Viorel Bălănică", 77, "2007-06-21", "RO", 176, "Extremă dreapta", "Drept", "Stea în devenire");
  star(209, 200);

  // FC Botoșani
  add(214, "Răzvan Creț", 5, "2006-05-29", "RO", 176, "Fundaș stânga", "Stâng", "Stea în devenire");
  add(215, "Giannis Anestis", 99, "1991-03-09", "GR", 198, "Portar", "Drept");
  add(216, "Andrei Miron", 4, "1994-05-28", "RO", 185, "Fundaș central", "Drept");
  add(217, "Alexandru Țigănașu", 30, "1990-06-12", "RO", 179, "Fundaș stânga", "Stâng");
  add(218, "Rijad Sadiku", 44, "2000-01-18", "BA", 187, "Fundaș central", "Drept");
  add(219, "Narcis Ilaș", 73, "2007-03-27", "RO", 175, "Fundaș dreapta", "Drept");
  add(220, "Mamadou Diarra", 94, "1998-08-25", "FR", 192, "Fundaș central", "Stâng");
  add(221, "Brian Bayeye", 2, "2000-06-30", "CD", 181, "Fundaș dreapta", "Drept");
  add(222, "Lucas de Vega", 21, "2000-01-16", "BR", 180, "Mijlocaș central", "Drept");
  add(223, "Charles Petro", 3, "2001-02-08", "MW", 176, "Mijlocaș defensiv", "Drept");
  add(224, "Mihai Bordeianu", 37, "1991-11-18", "RO", 175, "Mijlocaș central", "Drept");
  add(225, "Enriko Papa", 67, "1993-03-12", "AL", 178, "Mijlocaș central", "Drept");
  add(226, "Zoran Mitrov", 11, "2002-01-29", "RO", 180, "Extremă dreapta", "Drept");
  add(227, "Ștefan Bodișteanu", 10, "2003-02-01", "MD", 180, "Extremă stânga", "Drept");
  add(228, "Hervin Ongenda", 26, "1995-06-24", "FR", 171, "Mijlocaș ofensiv", "Drept");
  add(229, "Sebastian Mailat", 7, "1997-12-12", "RO", 173, "Extremă stânga", "Drept");
  add(230, "Andrei Dumiter", 41, "1999-04-10", "RO", 184, "Atacant central", "Drept");
  add(231, "Jovan Marković", 9, "2001-03-23", "RO", 186, "Atacant central", "Drept");
  star(213, 229);

  // Csíkszereda
  add(232, "Eduard Pap", 94, "1994-07-01", "RO", 186, "Portar", "Drept");
  add(233, "Alex Szabó", 4, "1998-08-26", "HU", 192, "Fundaș central", "Drept");
  add(234, "János Hegedűs", 24, "1996-10-04", "HU", 189, "Fundaș central", "Drept");
  add(235, "Raul Palmeș", 3, "1996-08-16", "RO", 182, "Fundaș central", "Drept");
  add(236, "Lóránd Pászka", 6, "1996-03-22", "RO", 176, "Fundaș stânga", "Stâng");
  add(237, "Răzvan Trif", 29, "1997-10-09", "RO", 180, "Fundaș stânga", "Stâng");
  add(238, "Máté Ódor", 22, "2001-04-29", "HU", 189, "Fundaș dreapta", "Drept");
  add(239, "Attila Csürös", 13, "1995-02-15", "RO", 187, "Fundaș central", "Drept");
  add(240, "Szilard Veres", 8, "1996-01-27", "RO", 182, "Mijlocaș central", "Drept");
  add(241, "Mátyás Tajti", 18, "1998-06-02", "HU", 183, "Mijlocaș central", "Drept");
  add(242, "Zsolt Magyar", 30, "2001-07-11", "HU", 169, "Mijlocaș ofensiv", "Drept");
  add(243, "Artúr Horváth", 11, "2003-10-02", "HU", 188, "Mijlocaș defensiv", "Drept");
  add(244, "Albert Stahl", 77, "1999-01-11", "RO", 180, "Extremă dreapta", "Drept");
  add(245, "Előd Tóth-Pál", 16, "2007-04-12", "RO", 178, "Atacant central", "Stâng");
  add(246, "Ádám Czékus", 17, "2003-02-01", "HU", 178, "Atacant central", "Drept");
  add(247, "Szabolcs Szalay", 79, "2002-02-17", "HU", 181, "Atacant central", "Drept");
  add(248, "Márton Eppel", 27, "1991-11-20", "HU", 190, "Atacant central", "Drept");
  add(252, "Darius Bota", 55, "2009-06-17", "RO", 183, "Mijlocaș ofensiv", "Drept", "Stea în devenire");
  star(251, 248);

  // Petrolul Ploiești
  add(256, "Liviu Argeșanu", 26, "2010-01-26", "RO", 174, "Mijlocaș defensiv", "Stâng", "Stea în devenire");
  add(257, "Lukáš Zima", 38, "1994-01-09", "CZ", 196, "Portar", "Drept");
  add(258, "Tiberiu Căpușă", 66, "1998-04-06", "RO", 183, "Fundaș dreapta", "Drept");
  add(259, "Adam Zaian", 24, "2004-06-14", "NL", 189, "Fundaș central", "Drept");
  add(260, "Paul Papp", 4, "1989-11-11", "RO", 188, "Fundaș central", "Drept");
  add(261, "Breston Malula", 71, "2000-10-31", "CD", 194, "Fundaș central", "Drept");
  add(262, "Andres Dumitrescu", 2, "2001-03-11", "RO", 181, "Fundaș stânga", "Stâng");
  add(263, "Mark Țuțu", 22, "2004-01-02", "RO", 172, "Fundaș dreapta", "Drept");
  add(264, "Sergiu Hanca", 20, "1992-04-04", "RO", 182, "Mijlocaș defensiv", "Drept");
  add(265, "Kilian Ludewig", 29, "2000-03-05", "DE", 175, "Fundaș dreapta", "Drept");
  add(266, "Calal Hüseynov", 18, "2003-01-02", "AZ", 185, "Mijlocaș defensiv", "Drept");
  add(267, "Alejandro Bran", 10, "2001-03-05", "CR", 175, "Mijlocaș central", "Drept");
  add(268, "Mario Ioniță", 80, "2007-03-17", "RO", 170, "Mijlocaș central", "Drept");
  add(269, "Lucho Vega", 8, "1999-04-09", "AR", 187, "Mijlocaș central", "Drept");
  add(270, "Léo Teixeira", 19, "1999-07-18", "PT", 177, "Extremă stânga", "Drept");
  add(271, "Rodrigo Martins", 7, "1998-09-15", "PT", 177, "Extremă stânga", "Drept");
  add(272, "Robert Jerdea", 98, "2003-09-28", "RO", 172, "Atacant central", "Ambele");
  add(273, "Dan Nlundulu", 9, "1999-02-05", "FR", 191, "Atacant central", "Drept");
  star(255, 270);

  // Farul Constanța
  add(274, "Rafael Munteanu", 12, "2006-03-01", "RO", 190, "Portar", "Drept");
  add(275, "Ionuț Larie", 17, "1987-01-16", "RO", 191, "Fundaș central", "Drept");
  add(276, "Gustavo Marins", 4, "2002-02-11", "BR", 184, "Fundaș central", "Drept");
  add(277, "Dan Sîrbu", 22, "2003-04-22", "RO", 186, "Fundaș dreapta", "Drept");
  add(278, "Valentin Țicu", 3, "2000-09-19", "RO", 181, "Fundaș stânga", "Stâng");
  add(279, "Sofyane Bouzamoucha", 24, "2000-05-10", "FR", 186, "Fundaș central", "Drept");
  add(280, "Cristian Ganea", 11, "1992-05-24", "RO", 175, "Fundaș stânga", "Stâng");
  add(281, "Nabil Aberdin", 5, "2002-08-23", "MA", 192, "Fundaș central", "Drept");
  add(282, "Victor Dican", 6, "2000-10-11", "RO", 191, "Fundaș central", "Drept");
  add(283, "Tony Njiké", 23, "1998-01-29", "FR", 178, "Mijlocaș defensiv", "Drept");
  add(284, "Eduard Radaslavescu", 20, "2004-07-30", "RO", 180, "Mijlocaș ofensiv", "Drept");
  add(285, "Mattéo Ahlinvi", 70, "1999-07-02", "BJ", 183, "Mijlocaș central", "Stâng");
  add(286, "Eddy Sylvestre", 10, "1999-08-29", "FR", 173, "Mijlocaș ofensiv", "Stâng");
  add(287, "Răzvan Tănasă", 71, "2003-04-28", "RO", 173, "Extremă stânga", "Drept");
  add(288, "Cristian Sima", 28, "2007-01-06", "RO", 183, "Extremă stânga", "Drept");
  add(289, "Muhamet Hyseni", 9, "2001-02-06", "XK", 180, "Atacant central", "Ambele");
  add(290, "Denis Alibec", 7, "1991-01-05", "RO", 187, "Atacant central", "Stâng");
  add(294, "Alexandru Goncear", 29, "2009-07-07", "RO", 175, "Mijlocaș ofensiv", "Stâng", "Stea în devenire");
  star(293, 290);

  // Corvinul Hunedoara
  add(298, "Muhammed Hayatu", 14, "2006-11-04", "NG", 172, "Extremă stânga", "Drept", "Stea în devenire");
  add(299, "Codruț Sandu", 21, "2006-04-17", "RO", 191, "Portar", "Drept");
  add(300, "Antoniu Manolache", 30, "2000-01-30", "RO", 180, "Fundaș central", "Stâng");
  add(301, "Florin Ilie", 18, "1992-06-18", "RO", 188, "Fundaș central", "Drept");
  add(302, "Flavius Iacob", 13, "2000-10-30", "RO", 180, "Fundaș dreapta", "Drept");
  add(303, "Mohammad Abualnadi", 5, "2001-02-08", "JO", 185, "Fundaș central", "Stâng");
  add(304, "Mihajlo Ivančević", 15, "1999-04-07", "RS", 186, "Fundaș central", "Drept");
  add(305, "Ion Cărăruș", 23, "1996-06-25", "MD", 182, "Mijlocaș defensiv", "Drept");
  add(306, "Denis Hrezdac", 97, "2001-11-03", "RO", 182, "Mijlocaș defensiv", "Drept");
  add(307, "Andrej Fábry", 22, "1997-03-01", "SK", 177, "Mijlocaș ofensiv", "Stâng");
  add(308, "Alexandru Neacșa", 10, "1991-09-03", "RO", 171, "Fundaș stânga", "Stâng");
  add(309, "Mario Bratu", 41, "2002-06-07", "RO", 175, "Extremă dreapta", "Stâng");
  add(310, "Gideon Goodlad", 47, "2005-01-16", "NG", 183, "Mijlocaș ofensiv", "Stâng");
  add(311, "Nicolae Pîrvulescu", 19, "1996-11-28", "RO", 180, "Extremă stânga", "Drept");
  add(312, "Sérgio Ribeiro", 20, "1996-01-18", "PT", 178, "Mijlocaș central", "Drept");
  add(313, "Ángel Gillard", 32, "2002-01-21", "AR", 181, "Extremă stânga", "Drept");
  add(314, "Renato Espinosa", 9, "1998-07-06", "PE", 185, "Atacant central", "Drept");
  add(315, "Emmanuel Yeboah", 99, "2003-02-25", "GH", 188, "Atacant central", "Drept");
  star(297, 312);

  // Sepsi OSK
  add(316, "David Lazar", 91, "1991-08-08", "RO", 185, "Portar", "Drept");
  add(317, "Setigui Karamoko", 4, "1999-10-10", "FR", 196, "Fundaș central", "Stâng");
  add(318, "Daniel Vîrtej", 82, "1997-10-28", "RO", 191, "Fundaș central", "Drept");
  add(319, "Bogdan Oteliță", 25, "2002-08-12", "RO", 180, "Fundaș dreapta", "Drept");
  add(320, "Lindsay Rose", 31, "1992-02-08", "MU", 184, "Fundaș central", "Drept");
  add(321, "Gustavo Cascardo", 2, "1997-03-24", "BR", 174, "Fundaș dreapta", "Drept");
  add(322, "Fábio Vianna", 3, "1998-10-08", "PT", 181, "Fundaș stânga", "Stâng");
  add(323, "Victor Daguin", 28, "2000-03-08", "FR", 185, "Mijlocaș defensiv", "Drept");
  add(324, "Doru Andrei", 17, "2003-02-03", "RO", 176, "Mijlocaș ofensiv", "Drept");
  add(325, "Nicolae Păun", 6, "1999-01-19", "RO", 181, "Mijlocaș defensiv", "Drept");
  add(326, "Robert Silaghi", 7, "2002-04-02", "RO", 176, "Mijlocaș ofensiv", "Drept");
  add(327, "Raul Cîmpean", 27, "2005-10-09", "RO", 175, "Mijlocaș central", "Drept");
  add(328, "Funsho Bamgboye", 70, "1999-01-09", "NG", 173, "Extremă dreapta", "Ambele");
  add(329, "Nacho Heras", 20, "1997-03-23", "ES", 177, "Atacant central", "Drept");
  add(330, "Dimitri Oberlin", 11, "1997-09-27", "CH", 182, "Atacant central", "Drept");
  add(331, "Moses Mawa", 14, "1996-08-04", "NO", 185, "Atacant central", "Drept");
  add(332, "Carl Davordzie", 88, "2000-05-27", "GH", 184, "Atacant central", "Drept");
  add(336, "Hunor Batzula", 23, "2008-01-22", "RO", 178, "Mijlocaș ofensiv", "Drept", "Stea în devenire");
  star(335, 329);

  // FC Voluntari
  add(340, "Robert Petculescu", 21, "2007-02-12", "RO", 174, "Extremă stânga", "Drept", "Stea în devenire");
  add(341, "Metod Jurhar", 31, "1997-12-07", "SI", 189, "Portar", "Drept");
  add(342, "Radu Crișan", 27, "1996-04-27", "RO", 197, "Fundaș central", "Drept");
  add(343, "Daniel Dumbravanu", 4, "2001-07-22", "MD", 192, "Fundaș central", "Stâng");
  add(344, "Denis Haruț", 5, "1999-02-25", "RO", 181, "Fundaș central", "Drept");
  add(345, "Matej Mamić", 23, "2002-01-09", "HR", 176, "Fundaș dreapta", "Drept");
  add(346, "Alexandru Șuteu", 30, "2004-03-03", "RO", 180, "Fundaș stânga", "Stâng");
  add(347, "Andrei Pițian", 17, "1995-11-16", "RO", 193, "Fundaș central", "Drept");
  add(348, "David Kiki", 25, "1993-11-25", "BJ", 180, "Fundaș stânga", "Stâng");
  add(349, "Lovro Cvek", 40, "1995-07-06", "HR", 183, "Mijlocaș defensiv", "Drept");
  add(350, "Mihael Onișa", 44, "2000-03-15", "RO", 181, "Fundaș stânga", "Stâng");
  add(351, "Ion Gheorghe", 8, "1999-10-08", "RO", 174, "Mijlocaș central", "Drept");
  add(352, "Remus Guțea", 11, "2006-11-02", "RO", 181, "Extremă stânga", "Ambele");
  add(353, "George Merloi", 10, "1999-10-15", "RO", 170, "Extremă dreapta", "Stâng");
  add(354, "Mihai Roman", 90, "1992-05-31", "RO", 190, "Atacant central", "Stâng");
  add(355, "Marvin Schieb", 19, "1996-07-27", "RO", 175, "Extremă dreapta", "Drept");
  add(356, "Matko Babić", 9, "1998-07-28", "HR", 184, "Atacant central", "Drept");
  add(357, "Adi Chică-Roșă", 29, "1998-09-08", "RO", 185, "Atacant central", "Drept");
  star(339, 352);

  return players;
})();
