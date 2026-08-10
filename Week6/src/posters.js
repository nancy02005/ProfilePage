const posterData = [
  {
    name: '3 Idiots',
    file: '3idiots.jpg',
    description:
      'Three engineering students navigate college life, friendship, pressure, and the expectations placed on them while learning to follow their passions.',
  },
  {
    name: 'Ajab Prem Ki Ghazab Kahani',
    file: 'Ajab Prem Ki Ghazab Kahani.jpg',
    description:
      'A carefree young man falls in love with a woman who is dealing with a complicated relationship, leading to a series of funny and unexpected situations.',
  },
  {
    name: 'Aladdin',
    file: 'Aladdin (2019) ★★★★.jpg',
    description:
      'A street-smart young man discovers a magical lamp containing a powerful Genie and uses its magic to pursue love while facing a dangerous sorcerer.',
  },
  {
    name: 'Anyone But You',
    file: 'AnyoneButYou.jpg',
    description:
      'After an awkward first date, two people pretend to be a couple at a destination wedding, only to discover that their fake romance may become something real.',
  },
  {
    name: 'Avatar',
    file: 'Avatar.jpg',
    description:
      'A former Marine becomes part of the Na\'vi world on the alien planet Pandora and finds himself caught between his mission and his growing connection to its people.',
  },
  {
    name: 'Barfi!',
    file: 'Barfi.jpg',
    description:
      'A charming and mischievous young man forms deep relationships with two women while navigating love, friendship, and life\'s unexpected challenges.',
  },
  {
    name: 'Beauty and the Beast',
    file: 'BeautyandtheBeast.jpg',
    description:
      'A young woman is imprisoned in an enchanted castle by a cursed prince and gradually discovers the kindness and humanity hidden behind his monstrous appearance.',
  },
  {
    name: 'Bhool Bhulaiyaa',
    file: 'Bhool Bhulaiyaa (2007).jpg',
    description:
      'A man returns to his ancestral palace and becomes involved in a mysterious case surrounding strange supernatural occurrences and a possible haunting.',
  },
  {
    name: 'Black Widow',
    file: 'BlackWidow.jpg',
    description:
      'Natasha Romanoff confronts her dangerous past and reunites with her former family while uncovering the truth behind the Red Room.',
  },
  {
    name: 'Chennai Express',
    file: 'Chennai Express Poster 2 - Yo meets Aiiyo!.jpg',
    description:
      'A man traveling to immerse his grandfather\'s ashes meets a woman fleeing her family and gets pulled into an entertaining journey filled with romance and chaos.',
  },
  {
    name: 'Dangal',
    file: 'Dangal (2016) Poster.jpg',
    description:
      'A former wrestler trains his daughters to become world-class wrestlers, challenging social expectations while pushing them toward sporting excellence.',
  },
  {
    name: 'Dear Zindagi',
    file: 'Dear Zindagi (2016).jpg',
    description:
      'A young cinematographer struggling with relationships and emotional baggage begins therapy and learns to understand herself and approach life differently.',
  },
  {
    name: 'Dil Bechara',
    file: 'Dil Bechara.jpg',
    description:
      'Two young people living with serious illness develop a deep friendship and fall in love while learning to embrace every moment of life.',
  },
  {
    name: 'Dilwale Dulhania Le Jayenge',
    file: 'Dilwale Dulhania Le Jayenge (1995) Romance_Musical.jpg',
    description:
      'Two young Indians meet during a European trip and fall in love, but must overcome family expectations and traditions before they can be together.',
  },
  {
    name: 'Dilwale',
    file: 'Dilwale.jpg',
    description:
      'Two brothers become entangled in a complicated love story involving their family\'s troubled past, rivalries, and the possibility of forgiveness.',
  },
  {
    name: 'Extraction',
    file: 'Extraction.jpg',
    description:
      'A hardened black-market mercenary is hired to rescue a kidnapped crime lord\'s son from a dangerous city, leading to a brutal fight for survival.',
  },
  {
    name: 'Jumanji: The Next Level',
    file: 'Jumanji Next Level.jpg',
    description:
      'The friends return to the magical Jumanji game to rescue one of their own, but the game has changed and introduces unexpected characters and challenges.',
  },
  {
    name: 'Kal Ho Naa Ho',
    file: 'Kal Ho Na Ho - Directed by Nikhil Advani.jpg',
    description:
      'A cheerful man enters the life of a lonely woman and her family, transforming their lives while secretly carrying an emotional burden of his own.',
  },
  {
    name: 'Kalank',
    file: 'Kalank.jpg',
    description:
      'Set in pre-independence India, intertwined relationships and forbidden love unfold against the backdrop of social divisions and family conflicts.',
  },
  {
    name: 'La La Land',
    file: 'LaLaLand.jpg',
    description:
      'A jazz musician and an aspiring actress fall in love while pursuing their dreams in Los Angeles, forcing them to balance romance with ambition.',
  },
  {
    name: 'Maine Pyar Kiya',
    file: 'Maine Pyar Kiya_….jpg',
    description:
      'Two childhood friends fall deeply in love, but their relationship is tested when family expectations and misunderstandings come between them.',
  },
  {
    name: 'Oppenheimer',
    file: 'Oppenheimer.jpg',
    description:
      'The story follows physicist J. Robert Oppenheimer and his role in developing the atomic bomb during World War II, along with the consequences that followed.',
  },
  {
    name: 'Piku',
    file: 'Piku.jpg',
    description:
      'An independent architect and her eccentric, demanding father embark on a road trip that brings their complicated but loving relationship into focus.',
  },
  {
    name: 'PK',
    file: 'PK.jpg',
    description:
      'An innocent alien stranded on Earth questions human customs and religious beliefs while searching for a way to return home.',
  },
  {
    name: 'Rampage',
    file: 'Rampage.jpg',
    description:
      'A primatologist\'s beloved gorilla is transformed into a gigantic creature after a genetic experiment goes wrong, forcing him to fight alongside other mutated animals.',
  },
  {
    name: 'Rocky Aur Rani Kii Prem Kahaani',
    file: 'Rocky Aur Rani Ki Prem Kahani.jpg',
    description:
      'A couple from very different families decides to live with each other\'s families before marriage, discovering love, tradition, and long-hidden family issues along the way.',
  },
  {
    name: 'Kabir Singh',
    file: 'KabirSingh.jpg',
    description:
      'A brilliant but self-destructive surgeon spirals into anger and addiction after losing the woman he loves, struggling to deal with his obsession and emotional turmoil.',
  },
  {
    name: 'Spider-Man: Far From Home',
    file: 'Spiderman_FarFromHome.jpg',
    description:
      'Peter Parker travels to Europe hoping for a break from superhero responsibilities but is recruited to face new threats alongside the mysterious Mysterio.',
  },
  {
    name: 'Student of the Year',
    file: 'Student Of The Year (2012).jpg',
    description:
      'Three ambitious students compete for their college\'s prestigious Student of the Year title while navigating friendship, rivalry, romance, and personal ambition.',
  },
  {
    name: 'Tamasha',
    file: 'Tamasha.jpg',
    description:
      'A man trapped in a predictable life begins questioning who he really is after meeting a woman who encourages him to rediscover his creativity and individuality.',
  },
  {
    name: 'The Avengers',
    file: 'TheAvengers.jpg',
    description:
      'Earth\'s greatest superheroes are brought together to stop Loki and his alien army from conquering Earth.',
  },
  {
    name: 'The Fast and the Furious',
    file: 'TheFastandFurious.jpg',
    description:
      'An undercover police officer infiltrates a street-racing crew while investigating a series of truck robberies, but develops a strong bond with the team\'s leader.',
  },
  {
    name: 'Thor',
    file: 'Thor movie.jpg',
    description:
      'A powerful but arrogant god is banished from Asgard and must learn humility on Earth before he can reclaim his powers and protect both worlds.',
  },
  {
    name: 'Titanic',
    file: 'Titantic.jpg',
    description:
      'A young aristocratic woman and a poor artist fall in love aboard the ill-fated RMS Titanic, whose tragic voyage changes their lives forever.',
  },
  {
    name: 'Top Gun: Maverick',
    file: 'TOP GUN_ Maverick — Movie Poster - Osama Graphics.jpg',
    description:
      'After decades as one of the Navy\'s finest aviators, Maverick returns to train a new generation of elite pilots for an extremely dangerous mission.',
  },
  {
    name: 'Uncharted',
    file: 'UNCHARTED.jpg',
    description:
      'A clever treasure hunter teams up with an experienced adventurer to search for a legendary lost fortune while competing against dangerous rivals.',
  },
  {
    name: 'Welcome',
    file: 'Welcome.jpg',
    description:
      'A man hoping for a peaceful marriage gets caught up with two eccentric gangsters whose chaotic schemes turn his romantic plans upside down.',
  },
];

function normalizeTitle(title) {
  return String(title)
    .trim()
    .toLowerCase()
    .replace(/[:’'“”"\-–—]/g, ' ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function compactTitle(normalized) {
  return normalized.replace(/\s+/g, '');
}

function normalizeForSearch(text) {
  const normalized = normalizeTitle(text);
  return {
    normalized,
    compact: compactTitle(normalized),
  };
}

function matchesFuzzy(entry, query) {
  const entrySearch = normalizeForSearch(entry.name);
  const querySearch = normalizeForSearch(query);

  return (
    entrySearch.normalized.includes(querySearch.normalized) ||
    entrySearch.compact.includes(querySearch.compact)
  );
}

function mapMovie(entry) {
  return {
    title: entry.name,
    poster_path: entry.file,
    release_date: 'N/A',
    description: entry.description || 'No description available.',
  };
}

export function getPosterFilename(title) {
  const normalizedTitle = normalizeTitle(title);
  const match = posterData.find((entry) => normalizeTitle(entry.name) === normalizedTitle);
  return match ? match.file : null;
}

export function findMovies(query) {
  const normalizedQuery = normalizeTitle(query);
  if (!normalizedQuery) {
    return posterData.map(mapMovie);
  }

  return posterData.filter((entry) => matchesFuzzy(entry, query)).map(mapMovie);
}
