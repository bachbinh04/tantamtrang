(() => {
  'use strict';
  const page = document.querySelector('.work-index');
  if (!page) return;

  // The filter, the gallery and the index all follow this same catalogue.
  const sections = [
    {
      id: 'experience', label: 'Experience Design', prefix: 'as an', heading: 'experience designer',
      projects: [
        {
          id: 'earth-admin',
          name: 'Earth-Admin / Mars-Local',
          subtitle: 'Prototype',
          role: 'Experience Designer',
          format: 'Interface prototype',
          sector: 'Experience design',
          hook: 'What would it take to get a student visa for Mars?',
          text: 'Two application systems put an international student in the same situation. Earth-Admin asks for proof before granting permission. Mars-Local shows housing, costs and work options before asking the student to commit.',
          image: 'ex-works.png',
          alt: 'An astronaut with a planet reflected in the visor',
          href: 'experience-design.html#earth-admin',
          focus: '50% 38%',
          link: 'See the research and prototype',
        },
        {
          id: 'monster-within',
          name: 'Monster Within',
          subtitle: 'Exhibition',
          role: 'Experience Designer',
          format: 'Museum exhibition',
          sector: 'Experience design',
          hook: 'An exhibition puts tapeworms on a human scale.',
          text: 'A visit to Melbourne Museum sparked a question. How do you show the scale of something hidden inside the body? Three connected rooms lead visitors from specimens and an enlarged model to magnified details and a shared screening.',
          image: 'monster/monster-16.jpg',
          alt: 'A dimly lit exhibition corridor with illuminated specimen cases',
          href: 'experience-design.html#monster-within',
          thumbnail: 'monster/monster-01.jpg',
          link: 'Explore the full exhibition',
        },
        {
          id: '2050',
          name: '2050',
          role: 'Experience Designer',
          cover: 'year-cover',
          lettering: '2050',
          pending: true,
          href: 'experience-design.html#2050',
        },
        {
          id: 'craft-victoria',
          name: 'Craft Victoria',
          role: 'Experience Designer',
          cover: 'craft-cover',
          lettering: 'Craft\nVictoria',
          pending: true,
          href: 'experience-design.html#craft-victoria',
        },
        {
          id: 'to-he',
          name: 'Tò He',
          role: 'Experience Designer',
          cover: 'to-he-cover',
          lettering: 'Tò He',
          pending: true,
          href: 'experience-design.html#to-he',
        },
      ]
    },
    {
      id: '3d', label: '3D / Video', prefix: 'as a', heading: '3D artist',
      projects: [
        {
          id: 'fire',
          name: 'Fire',
          subtitle: 'Motion Study',
          role: '3D Artist',
          format: 'Animation loop',
          sector: '3D & motion',
          hook: 'A single flame breaks into a trail of sparks.',
          text: 'A bright core sits against a black field. As smaller points of light rise and drift away, the eye follows the flame from its base to the last spark.',
          image: 'poster/fire.jpg',
          alt: 'A vertical trail of glowing sparks above a flame',
          video: 'media/intro/fire.mp4',
          href: '3d-video.html',
          link: 'View motion studies',
        },
        {
          id: 'fire-ball',
          name: 'Fire Ball',
          subtitle: 'Motion Study',
          role: '3D Artist',
          format: 'Animation loop',
          sector: '3D & motion',
          hook: 'A fixed outline holds a flame in constant motion.',
          text: 'The sphere stays still while bright currents move across its surface. In this short 3D loop, the eye can follow a single flicker or step back and see the whole shape.',
          image: 'poster/fire-ball.jpg',
          alt: 'A glowing sphere of shifting orange flames',
          video: 'media/intro/fire-ball.mp4',
          href: '3d-video.html#fire-ball',
          link: 'View motion studies',
        },
      ]
    },
    {
      id: 'posters', label: 'Poster Design', prefix: 'as a', heading: 'poster designer',
      projects: [
        {
          id: 'trung-thu',
          name: 'Vui cùng Trung Thu',
          subtitle: 'Festival Poster',
          role: 'Art Director, Illustrator',
          format: 'Illustrated poster',
          sector: 'Arts & festivals',
          hook: 'Mooncakes orbit a Vietnamese Mid-Autumn Festival.',
          text: 'The festival’s familiar cakes become planets in an illustrated night sky. A floating astronaut gives the scene a playful sense of scale and turns the poster into a small voyage through a childhood celebration.',
          image: 'poster-grid/trungthu.jpg',
          alt: 'An astronaut surrounded by mooncake planets',
          href: 'poster.html',
          link: 'View poster series',
          focus: '50% 74%',
        },
        {
          id: 'octopus-in-the-dark',
          name: 'Octopus in the Dark',
          subtitle: 'Poster',
          role: 'Graphic Designer',
          format: 'Image manipulation',
          sector: 'Visual communication',
          hook: 'A deep-sea creature becomes a source of light.',
          text: 'Blue light traces the tentacles against a near-black field. Distortion softens the boundary between the creature and the lettering, as if both were moving underwater.',
          image: 'poster-grid/octopus.jpg',
          alt: 'An electric-blue octopus on a deep blue poster',
          href: 'poster.html',
          link: 'View poster series',
          focus: '50% 59%',
        },
        {
          id: 'into-the-forest',
          name: 'Into the Forest',
          subtitle: 'Music Poster',
          role: 'Graphic Designer',
          format: 'Graphic poster',
          sector: 'Music',
          hook: 'A fox reaches for a flower in a shaft of light.',
          text: 'The song Cáo và Hoa by Nguyễn Hùng inspired a small encounter in a dark forest. A break in the canopy draws a line between the fox and the flower, leaving the surrounding trees in shadow.',
          image: 'poster-grid/into-the-forest.jpg',
          alt: 'A fox reaching towards a flower in a green forest',
          focus: '50% 55%',
          href: 'poster.html',
          link: 'View poster series',
        },
        {
          id: 'com-tam',
          name: 'Cơm Tấm',
          subtitle: 'Collage Poster',
          role: 'Art Director, Designer',
          format: 'Digital collage',
          sector: 'Food & culture',
          hook: 'A plate of broken rice becomes a map of Saigon.',
          text: 'Architecture rises behind the familiar dish in a collage of city landmarks. Warm paper textures bring the street scene and the memory of a meal into the same frame.',
          image: 'poster-grid/com-tam.jpg',
          alt: 'A paper collage of Saigon landmarks and a plate of cơm tấm',
          href: 'poster.html',
          link: 'View poster series',
          focus: '50% 74%',
        },
        {
          id: 'made-in-vietnam',
          name: 'Made in Vietnam',
          subtitle: 'Poster',
          role: 'Art Director, Designer',
          format: 'Graphic poster',
          sector: 'Cultural identity',
          hook: 'A pair of chopsticks carries a sense of home.',
          text: 'A familiar object takes the place of a national emblem. On a field of red, a photograph of chopsticks breaks through the stacked lettering and connects the everyday ritual of eating with cultural identity.',
          image: 'poster-grid/made-in-vietnam.jpg',
          alt: 'Chopsticks and cream lettering on a red poster',
          href: 'poster.html',
          link: 'View poster series',
          focus: '50% 8%',
        },
        {
          id: 'vong-xoay',
          name: 'Vòng Xoáy Tuyệt Vọng',
          subtitle: 'Awareness Poster',
          role: 'Graphic Designer',
          format: 'Graphic poster',
          sector: 'Environment',
          hook: 'Money sits at the centre of a cycle of pollution.',
          text: 'Black shapes pull the eye around a red field and back to the centre. The circular composition connects the pursuit of profit with the environmental damage it leaves behind.',
          image: 'poster-grid/vong-xoay.jpg',
          alt: 'Black circular graphic on a red environmental poster',
          focus: '50% 44%',
          href: 'poster.html',
          link: 'View poster series',
        },
        {
          id: 'looking',
          name: 'Looking',
          subtitle: 'Music Poster',
          role: 'Graphic Designer',
          format: 'Typographic poster',
          sector: 'Music',
          hook: 'A kitten peeks through the rhythm of a rap track.',
          text: 'Inspired by Datmaniac’s Mấy Con Mèo, the poster sets a small feline illustration against oversized type. Blue and green layers shift the emphasis between the glance of the cat and the shape of the words.',
          image: 'poster-grid/looking.jpg',
          alt: 'A blue kitten behind oversized green lettering',
          href: 'poster.html',
          link: 'View poster series',
          focus: '50% 67%',
        },
        {
          id: 'melbourne',
          name: 'Melbourne',
          subtitle: 'Architecture Poster',
          role: 'Graphic Designer',
          format: 'Graphic poster',
          sector: 'Architecture',
          hook: 'A familiar sign marks the skyline of Clifton Hill.',
          text: 'The stepped façade of the Clifton Hill McDonald’s becomes a stack of blue and black silhouettes. A narrow strip of lettering above the roof echoes the height of the central tower.',
          image: 'poster-grid/melbourne.jpg',
          alt: 'Blue and black illustration of the Clifton Hill McDonald’s',
          focus: '50% 69%',
          href: 'poster.html',
          link: 'View poster series',
        },
        {
          id: 'scale-it',
          name: 'Scale It',
          subtitle: 'Type Study',
          role: 'Graphic Designer',
          format: 'Typographic poster',
          sector: 'Typography',
          hook: 'How far can a letter stretch and still be read?',
          text: 'A grid holds the composition steady while Neue Frutiger letters change scale and proportion. Follow a curve from one row to the next and the words turn into a drawing.',
          image: 'poster-grid/neue-frutiger.jpg',
          alt: 'Stretched black letterforms intersect a white grid',
          href: 'poster.html',
          link: 'View poster series',
        },
      ]
    },
    {
      id: 'typography', label: 'Typography', prefix: 'as an', heading: 'editorial designer',
      projects: [
        {
          id: 'esquire',
          name: 'Esquire',
          subtitle: 'Editorial Design',
          role: 'Editorial Designer',
          format: 'Magazine layout',
          sector: 'Publishing',
          hook: 'A portrait sets the tone for an entire issue.',
          text: 'The cover pairs a tightly cropped face with the magazine’s familiar masthead. A limited red and black palette carries that tension into the quieter rhythm of the interior pages.',
          image: 'book/p02.jpg',
          alt: 'A red-tinted portrait under the Esquire masthead',
          href: 'typography.html',
          link: 'Open the book',
          focus: '50% 73%',
        },
        {
          id: 'frutiger',
          name: 'Frutiger',
          role: 'Editorial Designer',
          format: 'Type specimen',
          sector: 'Typography',
          image: 'book2/p12.jpg',
          alt: 'Frutiger lettering repeated in blue, pink and violet',
          hook: 'One word changes weight across a page.',
          text: 'The specimen moves between tightly packed letters and isolated forms. Repeating the name Frutiger at different weights makes the small changes in its strokes easier to see.',
          href: 'typography.html',
          link: 'Browse the books and spreads',
        },
        {
          id: 'waup-clarke',
          name: 'Lisa Waup & Maree Clarke',
          role: 'Editorial Designer',
          format: 'Visual essay',
          sector: 'Art & design',
          image: 'typo1/typo1-03.jpg',
          alt: 'Black-and-white portrait and title from the Maree Clarke spread',
          hook: 'What can a piece of paper carry?',
          text: 'This essay brings two First Nations artists into conversation. It traces the layers of paper in Lisa Waup’s work and considers how Maree Clarke’s practice shapes the way a designer approaches cultural material.',
          href: 'typography.html',
          link: 'Browse the books and spreads',
        },
        {
          id: 'who-i-am',
          name: 'Who I Am, Where I Am',
          role: 'Editorial Designer',
          format: 'Personal essay',
          sector: 'Typography',
          image: 'typo2/typo2-01.jpg',
          alt: 'Monochrome opening spread with a fragmented portrait',
          hook: 'A personal history told in photographs and type.',
          text: 'The pages move from where I grew up to the Country where I study. Photographs share space with short reflections on the values I want to carry into my design practice.',
          href: 'typography.html',
          link: 'Browse the books and spreads',
        },
        {
          id: 'monsoon',
          name: 'Monsoon Music Festival',
          role: 'Editorial Designer',
          format: 'Festival publication',
          sector: 'Music',
          image: 'typo3/typo3-02.jpg',
          alt: 'Artist profile with large red type and photographs',
          hook: 'Each artist gets a different rhythm on the page.',
          text: 'A festival programme alternates artist portraits, features and listings. Large type announces each act, while smaller columns give readers a place to pause between photographs.',
          href: 'typography.html',
          link: 'Browse the books and spreads',
        },
      ]
    },
    {
      id: 'digital-art', label: 'Digital Art', prefix: 'as a', heading: 'digital artist',
      projects: [
        {
          id: 'lighthouse',
          name: 'Lighthouse',
          role: 'Illustrator',
          format: 'Line drawing',
          sector: 'Digital art',
          image: 'digital-art-01.png',
          alt: 'A lighthouse and its keeper’s cottage',
          hook: 'A pair of rooflines gives the lighthouse its scale.',
          text: 'A few dark lines pick out the railing, roof and windows. The empty space around the buildings keeps the silhouette of the tower clear.',
          href: 'digital-art.html',
          link: 'View digital art',
        },
        {
          id: 'gothic-house',
          name: 'Gothic Revival House',
          role: 'Illustrator',
          format: 'Line drawing',
          sector: 'Digital art',
          image: 'digital-art-02.png',
          alt: 'A steep-roofed house behind a stone wall',
          hook: 'A low wall anchors a house full of steep angles.',
          text: 'The long stone wall cuts across the drawing. Above it, repeated strokes of the pen give the trees, windows and roof tiles their different textures.',
          href: 'digital-art.html',
          link: 'View digital art',
        },
        {
          id: 'old-alley',
          name: 'Old Alley',
          role: 'Illustrator',
          format: 'Graphite study',
          sector: 'Digital art',
          image: 'digital-art-03.png',
          alt: 'A narrow alley drawn in graphite',
          hook: 'Two rows of buildings draw the eye down a lane.',
          text: 'The darkest marks fall along the edges of the street. As the buildings recede, the marks become softer and the paper shows through.',
          href: 'digital-art.html',
          link: 'View digital art',
        },
        {
          id: 'sailboats',
          name: 'Sailboats at Sunset',
          role: 'Illustrator',
          format: 'Vector illustration',
          sector: 'Digital art',
          image: 'digital-art-04.png',
          alt: 'White sails on a pink lake beneath the mountains',
          hook: 'White sails interrupt a series of pink horizons.',
          text: 'A layered range of mountains frames a flat expanse of water. The triangular sails echo the peaks above them, with just enough space between the boats to suggest distance.',
          href: 'digital-art.html',
          link: 'View digital art',
        },
        {
          id: 'night-valley',
          name: 'Night Valley',
          subtitle: 'Vector Illustration',
          role: 'Illustrator',
          format: 'Digital illustration',
          sector: 'Digital art',
          hook: 'Two yellow trees hold the last light of the day.',
          text: 'A sequence of flat blue silhouettes builds distance across the valley. The small area of warm colour pulls the nearest trees forward without a single hard outline.',
          image: 'digital-art-05.png',
          alt: 'Illustrated night landscape with yellow trees and layered blue hills',
          href: 'digital-art.html',
          link: 'View digital art',
        },
      ]
    },
    {
      id: 'photography', label: 'Photography', prefix: 'as a', heading: 'photographer',
      projects: [
        {
          id: 'photography-folio',
          name: 'Human',
          role: 'Photographer',
          format: 'Photographic series',
          sector: 'Street photography',
          hook: 'A quiet pause in the rhythm of a city street.',
          text: 'A figure sits with knees drawn up, framed by the vertical lines of a shopfront. In black and white, the folds of the clothing and the light on the pavement take on as much weight as the figure’s expression.',
          image: 'photo/p20.jpg',
          alt: 'Black-and-white street portrait of a seated person in a knitted cap',
          href: 'photography.html',
          link: 'View photography',
          thumbnail: 'photo/p21.jpg',
          subtitle: 'Photo Series',
        },
        {
          id: 'animals',
          name: 'Animals',
          subtitle: 'Photo Series',
          role: 'Photographer',
          format: 'Photographic series',
          sector: 'Wildlife',
          hook: 'A resting tiger almost disappears into the shadows.',
          text: 'A still moment gives the eye time to wander from the stripes to the marks in the ground. The photographs move between whole animals and close studies of skin, fur and texture.',
          image: 'photo/p13.jpg',
          alt: 'A tiger stretched out against a dark green background',
          href: 'photography.html',
          link: 'View photography',
        },
        {
          id: 'landscape',
          name: 'Landscape',
          subtitle: 'Photo Series',
          role: 'Photographer',
          format: 'Photographic series',
          sector: 'Landscape photography',
          hook: 'A blue window breaks the rhythm of a brick wall.',
          text: 'The series follows the lines that organise a place. A row of windows, a group of objects on a wall and a patch of light in a room each suggest a different way of reading the space.',
          image: 'photography-07.jpg',
          alt: 'Blue windows in a brick building beneath a city skyline',
          href: 'photography.html',
          link: 'View photography',
        },
      ]
    },
    {
      id: 'brand', label: 'Brand & Identity', prefix: 'as a', heading: 'brand designer',
      projects: [
        {
          id: 'fathers-pizza',
          name: 'Father’s Pizza Rebrand',
          role: 'Brand Designer',
          format: 'Visual identity',
          sector: 'Food & hospitality',
          hook: 'A familiar face for the neighbourhood pizzeria.',
          text: 'The identity centres on two things a regular might recognise from across the street — the shape of the name and its colours. The wordmark and palette give the pizzeria a consistent voice.',
          cover: 'pizza',
          lettering: 'Father’s\nPizza',
        },
        {
          id: 'sportsgirl',
          name: 'Sportsgirl Promotional Graphics',
          role: 'Graphic Designer',
          format: 'Campaign graphics',
          sector: 'Fashion',
          hook: 'Playful type sets the pace for a fashion campaign.',
          text: 'The lettering does the work of a moving figure. Shifts in scale and spacing set up a rhythm that can carry a short promotional message at a glance.',
          cover: 'fashion',
          lettering: 'SPORTS\nGIRL',
        },
      ]
    },
    {
      id: 'web', label: 'Web & UI', prefix: 'as a', heading: 'web designer',
      projects: [
        {
          id: 'bakery-website',
          name: 'Bakery Website Design',
          role: 'Web Designer',
          format: 'Website concept',
          sector: 'Food & hospitality',
          hook: 'A shop window for the day’s bakes.',
          text: 'The first question at a bakery is often “What’s fresh today?” That question sets the hierarchy for the site. The day’s selection comes first, with the details of each bake close at hand.',
          cover: 'bakery',
          lettering: 'Bakery',
        },
      ]
    },
    {
      id: 'calendar', label: 'Calendar', prefix: 'as a', heading: 'motion designer',
      projects: [
        {
          id: 'animated-calendar',
          name: 'Animated Calendar',
          role: 'Motion Designer',
          format: 'Animated GIF',
          sector: 'Motion graphics',
          hook: 'A moving circle gives a calendar its own rhythm.',
          text: 'The dates keep their place while the illustration changes above them. The contrast between a fixed grid and a moving shape makes passing time visible.',
          image: 'poster/works-calendar.jpg',
          alt: 'A large yellow disc over a calendar grid',
          motion: 'calendar-works.gif',
          href: 'calendar.html',
          link: 'View the calendar',
          focus: '50% 38%',
        },
      ]
    },
    {
      id: 'cards', label: 'Card Design', prefix: 'as a', heading: 'card designer',
      projects: [
        {
          id: 'playing-card-design',
          name: 'Playing Card Design',
          role: 'Graphic Designer',
          format: 'Playing cards',
          sector: 'Games',
          hook: 'Four distinct suits share one visual language.',
          text: 'A deck has to work at two distances. The suit needs to be easy to spot in a hand, while the illustration rewards a closer look. A shared drawing style ties the four suits together.',
          cover: 'cards',
        },
      ]
    },
  ];

  const projects = sections.flatMap(section => section.projects);
  const params = new URLSearchParams(location.search);
  const filter = document.getElementById('work-filter');
  const switchView = document.getElementById('work-view');
  const collection = document.getElementById('work-collection');
  const gallery = page.querySelector('.work-gallery');
  const detail = page.querySelector('.work-detail');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const number = n => String(n).padStart(2, '0');
  function projectTitle(p) {
    const name = p.name.replace(/\S+-\S+/g, '<span class="work-word">$&</span>');
    return p.subtitle ? `“${name}” ${p.subtitle}` : name;
  }
  // Each project belongs to just one discipline, including in the text index.
  for (const section of sections) filter.add(new Option(section.label, section.id));
  let listMode = params.get('view') === 'index';
  const field = params.get('field') === 'spatial' ? 'experience' : params.get('field');
  if (sections.some(section => section.id === field)) filter.value = field;

  // Only carry known options between the catalogue and a project.
  function linkTo(project, anchor) {
    const query = new URLSearchParams();
    if (project) query.set('project', project.id);
    if (filter.value !== 'all') query.set('field', filter.value);
    if (listMode) query.set('view', 'index');
    const search = query.toString();
    return 'works.html' + (search ? '?' + search : '') + (anchor ? '#' + anchor : '');
  }

  function artwork(p, large = false) {
    const type = p.cover || '';
    let content;
    if (type === 'cards') {
      content = document.getElementById('card-cover').innerHTML;
    } else if (p.lettering) {
      content = `<span class="piece-lettering">${p.lettering}</span>`;
    } else if (large && p.video) {
      content = `<video controls muted loop playsinline ${reducedMotion.matches ? '' : 'autoplay'}
        aria-label="${p.alt}" poster="images/${p.image}" src="${p.video}"></video>`;
    } else {
      const src = large ? p.image.replace(/^(poster-grid\/.+)\.jpg$/, '$1-full.jpg') : p.thumbnail || p.image;
      content = `<img src="images/${src}" alt="${large ? p.alt : ''}"
        style="object-position:${p.focus || 'center'}" ${large ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
    }
    return `<div class="work-art ${type} ${large ? 'case-hero' : 'work-cover'}">${content}</div>`;
  }

  function tile(p) {
    const status = 'Case study coming soon';
    const prompt = '<span aria-hidden="true">↑ <span class="mouse-hint">click</span><span class="touch-hint">tap</span> the image above ↑</span>';
    return `<li id="${p.id}">
      <a class="work-link" href="${p.pending ? p.href : linkTo(p)}" aria-labelledby="name-${p.id}" ${p.pending ? `aria-describedby="status-${p.id}"` : ''}>
        ${listMode ? '' : artwork(p)}
        <div class="work-caption">
          ${listMode ? '' : `<span class="work-hint" id="status-${p.id}">${p.pending ? status : prompt}</span>`}
          <h3 id="name-${p.id}">${projectTitle(p)}</h3>
          <p class="work-role">${p.role}</p>
          ${listMode ? `<p class="work-hook" id="status-${p.id}">${p.pending ? status : p.hook}</p>` : ''}
        </div>
      </a>
    </li>`;
  }

  function showGallery() {
    gallery.hidden = false;
    gallery.classList.toggle('is-index', listMode);
    switchView.textContent = listMode ? 'Gallery' : 'Index List';
    let count = 0;
    collection.innerHTML = sections.map(section => {
      if (filter.value !== 'all' && section.id !== filter.value) return '';
      count += section.projects.length;
      return `<section class="work-section" id="discipline-${section.id}">
        <h2><em>${section.prefix}</em> ${section.heading}</h2>
        <ul>${section.projects.map(tile).join('')}</ul>
      </section>`;
    }).join('');
    gallery.querySelector('[role="status"]').textContent =
      `${count} project${count === 1 ? '' : 's'}, ${listMode ? 'index list' : 'gallery'}`;
  }

  function changeView() {
    showGallery();
    if (location.protocol !== 'file:') history.replaceState(null, '', linkTo());
  }

  filter.addEventListener('change', changeView);
  switchView.addEventListener('click', () => {
    listMode = !listMode;
    changeView();
  });

  // Reserve the prints' natural proportions before jumping to a later chapter.
  const photo = (n, alt) => {
    if (n <= 10) return [`photo/p${n}.jpg`, alt, 1600, 1067];
    const sizes = { 14: [1066, 1600], 16: [1066, 1600], 24: [1200, 1600] };
    const size = n >= 17 && n <= 19 ? [961, 642] : sizes[n] || [1600, 1066];
    return [`photo/p${n}.jpg`, alt, ...size];
  };
  const street = (n, alt) => [`photography-${number(n)}.jpg`, alt, 3, 2];
  const monster = (n, alt) => [`monster/portfolio/page-${number(n)}.jpg`, alt, 2160, 1528];
  const prototype = (n, alt) => [`ed/ed-${number(n)}.jpg`, alt, 1800, 1273];
  const spread = n => [`book/p${number(n)}.jpg`, `Esquire, page ${n}`, 820, 1160];
  function publication(prefix, title, count, width, height) {
    return {
      label: 'Editorial spreads',
      images: Array.from({ length: count }, (_, index) => [
        `${prefix}${number(index + 1)}.jpg`, `${title}, spread ${index + 1}`, width, height
      ])
    };
  }

  const stories = {
    'monster-within': {
      inspiration: ['From Bugs Alive to a new museum route',
        'In Melbourne Museum’s Bugs Alive gallery, a glass case lets visitors stand inches from a creature they might usually avoid. That distance became the starting point for Monster Within. Each room changes how close the visitor can get.'],
      montage: [
        monster(11, 'Visitor route through three rooms'),
        monster(12, 'Three-dimensional floor plan'),
        monster(13, 'Entrance signage and opening panel')
      ],
      caption: 'The route from the museum entrance to the circular screening room.',
      objective: 'Give visitors three ways to understand scale. They can compare a model with their own height, lean in to look through a microscope, then sit together to watch the organism move.',
      backdrop: monster(16, 'Gallery seating beneath an illustrated wall'),
      unit: 'Room',
      chapters: [
        {
          title: 'Encounter', subtitle: 'A specimen at human scale',
          banner: monster(17, 'A suspended tapeworm model surrounded by seating'),
          text: 'A series of small illuminated cases leads to a model suspended over a bench. From the seat, visitors can follow the curve of the worm from one end to the other.',
          label: 'The first gallery',
          images: [monster(15, 'Cases along the outer gallery'), monster(14, 'Design study for the first room')]
        },
        {
          title: 'Investigate', subtitle: 'A closer look through the lens',
          banner: ['monster/monster-17.jpg', 'A visitor studying an illuminated display'],
          text: 'The route narrows at a pair of microscopes. A nearby reconstruction introduces the people behind a historical experiment and asks whose story a museum chooses to tell.',
          label: 'Magnification',
          images: [monster(19, 'Microscope stations'), monster(20, 'Historical reconstruction and explanatory panels')]
        },
        {
          title: 'Connect', subtitle: 'A shared screening at the centre',
          banner: ['monster/monster-18.jpg', 'Visitors watching a curved projection'],
          text: 'The final room brings everyone back to the same scale. A curved projection follows the wall, and a dedicated passage carries visitors out of the exhibition.',
          label: 'Screening room',
          images: [monster(22, 'Wide view of the curved screen'), monster(21, 'Seating and projection in the third room')]
        }
      ],
      label: 'Exhibition identity',
      images: [
        monster(23, 'Invitation design'), monster(24, 'Printed invitation cards in hand'),
        monster(25, 'Admission ticket'), monster(26, 'Street poster for the exhibition'),
        monster(27, 'Monster Within billboard')
      ]
    },
    'earth-admin': {
      inspiration: ['What does a form let you see?',
        'A visa application asks for a great deal of information from a student. What if the student could ask just as much of the place they are moving to? The two prototypes follow Ethan as he considers the same move through two different interfaces.'],
      montage: [prototype(3, 'Ethan’s move to Mars'), prototype(4, 'Control and care compared')],
      caption: 'One student, two approaches to the same application.',
      objective: 'Make the difference between getting permission and making a decision visible in the order of the screens.',
      backdrop: ['ex-works.png', 'A planet reflected in an astronaut’s visor'],
      label: 'Interface studies',
      images: [
        prototype(5, 'Earth-Admin document checks'), prototype(6, 'Earth-Admin decision screen'),
        prototype(7, 'Preparing to move with Mars-Local'), prototype(8, 'Housing options and living costs'),
        prototype(9, 'Balancing work and study'), prototype(10, 'How the student can act on the information')
      ]
    },
    'photography-folio': {
      inspiration: ['The view through the glass',
        'The window of a café holds two scenes at once. Inside, somebody is working or waiting. Outside, the street slides across their face in reflection. These photographs follow that overlap through shopfronts, night streets and portraits.'],
      montage: [
        street(2, 'Profiles at a window'), street(11, 'Two people in a lit window at night'),
        street(13, 'Blue neon on the glass')
      ],
      caption: 'Window light, reflections and figures seen from the street.',
      objective: 'Give a passing gesture the space of a portrait. The sequence moves from shared spaces to individual faces, then steps back into the city after dark.',
      backdrop: street(14, 'Two figures embracing behind lettering on a shop window'),
      unit: 'Album',
      chapters: [
        {
          title: 'At work', subtitle: 'The private rhythm of a public place',
          banner: street(3, 'A woman working behind a counter against a red wall'),
          text: 'A counter marks the edge between a customer and the person working on the other side. The photographs stay with the small gestures that happen between orders.',
          images: [
            street(4, 'A worker looking down at a counter'), street(5, 'A woman facing a display'),
            street(8, 'Headphones and a laptop at a table'), street(9, 'A reader beneath a warm light')
          ]
        },
        {
          title: 'Portraits', subtitle: 'An exchange of glances',
          banner: photo(21, 'Portrait against a yellow and green wall'),
          text: 'Some people turn towards the lens. Others hold their gaze just outside the frame. Placing the pictures side by side keeps that small difference visible.',
          images: [
            photo(17, 'Black-and-white portrait in front of a mural'), photo(22, 'Street portrait in a pale blue hood'),
            photo(19, 'A long beard framed by a painted backdrop'), photo(18, 'Two faces against a monochrome mural'),
            street(17, 'Three painted figures on display'), street(18, 'A sepia portrait on a gallery wall'),
            photo(24, 'Portrait printed on a T-shirt'), photo(1, 'A figure beside a window')
          ]
        },
        {
          title: 'After dark', subtitle: 'The city lit from within',
          banner: street(10, 'A pair of figures on a street at night'),
          text: 'As daylight falls away, shop signs and lamps pick out small areas of the frame. The camera moves between these islands of light.',
          images: [
            street(12, 'Two figures beside a lit escalator'), photo(23, 'A person sitting in a pool of street light')
          ]
        }
      ]
    },
    animals: {
      inspiration: ['Between camouflage and portrait',
        'A stripe can belong to a tiger or to the shadow behind it. The wider photographs leave that question open for a moment. In the closer portraits, a single eye gives the animal away.'],
      label: 'Animal portraits',
      images: [
        photo(14, 'Close portrait of a tiger'), photo(15, 'Scales catching the light along a lizard’s back'),
        photo(16, 'A green lizard facing the camera'), photo(10, 'A reptile among fern leaves'),
        photo(11, 'A small animal curled inside a tyre'), photo(12, 'A patch of fur inside a blue tyre'),
        street(21, 'A white bird landing in the grass'), street(22, 'Gulls resting on a lawn'),
        street(23, 'A gull in profile'), street(24, 'A gull flying across a city street'),
        photo(7, 'A spider under an amber light'), photo(8, 'A spider against blue and red light'),
        photo(2, 'A skeleton in warm light'), photo(3, 'Dinosaur skeletons in a museum'),
        photo(4, 'A skull seen from below'), photo(5, 'Side view of a mounted skeleton'),
        photo(6, 'Detail of a skull')
      ]
    },
    landscape: {
      label: 'Places and details',
      images: [
        street(1, 'Green light on a narrow workbench'), street(6, 'A pair of shoes in a dark display'),
        street(15, 'A pattern of curved lines'), street(16, 'Objects suspended against an orange wall'),
        street(19, 'Blue light spilling through a canopy'), street(20, 'A room filled with warm light'),
        photo(9, 'A lamp on a desk in a dark room')
      ]
    },
    esquire: {
      inspiration: ['A rhythm set in red',
        'The cover brings the reader face to face with the subject. Inside the issue, columns of text give way to photographs, empty margins and smaller portraits. The same red tint links these changes of pace.'],
      label: 'Selected pages',
      images: [3, 4, 6, 8, 9, 10, 11, 12, 14, 15].map(spread)
    },
    frutiger: {
      label: 'Selected pages',
      images: [2, 4, 7, 10, 12, 14, 16, 18, 20, 24, 26, 30].map(n =>
        [`book2/p${number(n)}.jpg`, `Frutiger, page ${n}`, 820, 1156])
    },
    'waup-clarke': publication('typo1/typo1-', 'Lisa Waup & Maree Clarke', 6, 1800, 1273),
    'who-i-am': publication('typo2/typo2-', 'Who I Am, Where I Am', 7, 1200, 852),
    monsoon: publication('typo3/typo3-', 'Monsoon Music Festival', 12, 1200, 777)
  };

  function image([file, alt, width, height], sequence = 0) {
    const dimensions = width && height ? `width="${width}" height="${height}"` : '';
    return `<img src="images/${file}" ${dimensions} style="--sequence:${sequence+1}" loading="lazy" decoding="async" alt="${alt}">`;
  }

  function copyBand(title, heading, text, variant = '', background) {
    return `<section class="case-band ${variant}">
      ${background ? image(background) : ''}
      <h2>${title}</h2>
      <div>${heading ? `<h3>${heading}</h3>` : ''}<p>${text}</p></div>
    </section>`;
  }

  function prints(label, images) {
    if (!images?.length) return '';
    if (images.length === 1) {
      return `<section class="case-print"><h2>${label}</h2>${image(images[0])}</section>`;
    }
    const column = parity => images.map((item, i) => i % 2 === parity ? image(item, i) : '').join('');
    return `<section class="case-prints">
      <div><h2>${label}</h2>${column(1)}</div>
      <div>${column(0)}</div>
    </section>`;
  }

  function chapters({unit, chapters}) {
    if (!chapters) return '';
    const links = chapters.map((chapter, i) => `
      <a href="#chapter-${i+1}">
        <span>${unit} ${i+1}</span>
        <strong>${chapter.title}</strong>
        <em>${chapter.subtitle}</em>
      </a>`).join('');
    const content = chapters.map((chapter, i) => `
      <section id="chapter-${i+1}" class="case-chapter">
        <header class="case-banner">
          ${image(chapter.banner)}
          <h2>${unit} ${i+1} · ${chapter.title}</h2>
          <p>${chapter.subtitle}</p>
        </header>
        ${copyBand(unit === 'Album' ? 'Inspiration' : 'Visitor experience', '', chapter.text)}
        ${prints(chapter.label || 'Final photographs', chapter.images)}
      </section>`).join('');
    return `<nav class="case-contents" aria-label="Table of Contents">
      <h2>Table of <span>Contents</span></h2>${links}
    </nav>${content}`;
  }

  function showProject(p, section) {
    const story = stories[p.id] || {};
    const selected = section.projects.filter(item => !item.pending);
    const next = selected[(selected.indexOf(p) + 1) % selected.length];
    const no = number(projects.indexOf(p) + 1);
    document.title = `${p.name} — TanTamTrang`;
    document.querySelector('meta[name="description"]').content = p.hook;
    document.querySelector('link[rel="canonical"]').href = `https://tantamtrang.com/works.html?project=${p.id}`;
    page.setAttribute('aria-label', p.name);
    let results = '';
    if (p.image?.startsWith('poster-grid/')) {
      results = prints('Final poster', [[p.image.replace('.jpg', '-full.jpg'), p.alt]]);
    } else if (section.id === 'digital-art') {
      results = prints('Full illustration', [[p.image, p.alt]]);
    } else if (p.motion) {
      results = prints('The calendar', [[reducedMotion.matches ? p.image : p.motion, p.alt]]);
    } else {
      results = prints(story.label, story.images);
    }

    detail.innerHTML = `
      <h1><span>Project No.${no}</span> · ${projectTitle(p)}</h1>
      ${artwork(p, true)}
      <dl class="case-facts">
        <div><dt>Role</dt><dd>${p.role}</dd></div>
        <div><dt>Format</dt><dd>${p.format}</dd></div>
        <div><dt>Sector</dt><dd>${p.sector}</dd></div>
      </dl>
      ${copyBand('Project overview', p.hook, p.text)}
      ${story.inspiration ? copyBand('Inspiration', ...story.inspiration, 'dark') : ''}
      ${story.montage ? `<figure class="case-montage">
        <div>${story.montage.map(image).join('')}</div><figcaption>${story.caption}</figcaption>
      </figure>` : ''}
      ${story.objective ? copyBand('Objective', '', story.objective, 'objective', story.backdrop) : ''}
      ${chapters(story)}
      ${results}
      ${p.href ? `<p class="case-more"><a href="${p.href}">${p.link}</a></p>` : ''}
      <nav class="case-nav" aria-label="Browse projects">
        <a href="${linkTo(null, p.id)}">Back to Works</a>
        ${next !== p ? `<a href="${linkTo(next)}"><em>Next project</em> ${next.name}</a>` : ''}
      </nav>`;
    detail.hidden = false;
  }

  const project = projects.find(p => p.id === params.get('project'));
  if (project && !project.pending) {
    const section = sections.find(group => group.projects.includes(project));
    if (filter.value !== section.id) filter.value = 'all';
    showProject(project, section);
  } else {
    if (project?.pending) filter.value = sections.find(group => group.projects.includes(project)).id;
    showGallery();
  }
})();
