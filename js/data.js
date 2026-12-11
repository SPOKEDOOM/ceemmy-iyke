/* ==========================================================
   Site content used by the scripts.
   To add a project: copy one line in WORKS, change the details,
   and put its picture in the images folder.
   service must be one of: design, print, large, finishing
   ========================================================== */
window.App = window.App || {};

App.CONTACT = {
  phone: '+2347010189638',
  whatsapp: 'https://wa.me/2347010189638',
  business: 'CEE EMMY IYKE VENTURES'
};

App.WORKS = [
  { img: 'images/lunch-prayers-flyer.jpg',  title: 'Lunch Prayers event flyer',      client: 'The Church of Pentecost',                     designer: 'Ikechukwu Kelvin', service: 'design',    tag: 'Flyer' },
  { img: 'images/yoshibi-flyer.jpg',        title: '“Now Open” menu flyer',          client: 'Yoshibi Foods',                               designer: 'Ikechukwu Kelvin', service: 'design',    tag: 'Flyer' },
  { img: 'images/induction-programme.jpg',  title: 'Induction ceremony programme',   client: 'Med. Sct. Nnachi Susan Uchenna',              designer: 'Ikechukwu Kelvin', service: 'design',    tag: 'Programme' },
  { img: 'images/soil-science-id-card.jpg', title: 'Executive ID card',              client: 'Soil Science Society of Nigeria, OAU Chapter', designer: 'Ikechukwu Kelvin', service: 'print',     tag: 'ID card' },
  { img: 'images/akeju-jotter.jpg',         title: 'Induction jotter',               client: 'Dr. Akeju E. Opeyemi',                        designer: 'Ikechukwu Kelvin', service: 'print',     tag: 'Jotter' },
  { img: 'images/agoreyo-jotter.jpg',       title: 'Induction & oath-taking jotter', client: 'Dr. Miracle Agoreyo',                         designer: 'Ikechukwu Kelvin', service: 'print',     tag: 'Jotter' },
  { img: 'images/fade-leather-jotter.jpg',  title: 'Custom embossed leather jotter', client: 'Fade',                                        designer: 'Ikechukwu Kelvin', service: 'finishing', tag: 'Embossing' }
];

App.SERVICES = {
  design:    { num: '01 / IDENTITY', title: 'Brand & design',   titleA: 'Brand &',    titleB: 'design', desc: 'Identities, campaign artwork and graphics that make your business recognisable.', items: 'Logo design · Brand stationery · Campaign artwork' },
  print:     { num: '02 / PRINT',    title: 'Commercial print', titleA: 'Commercial', titleB: 'print',  desc: 'Business cards, flyers, brochures, stationery and publications.',                 items: 'ID cards · Jotters · Flyers · Brochures' },
  large:     { num: '03 / SCALE',    title: 'Large format',     titleA: 'Large',      titleB: 'format', desc: 'Banners, signage and displays with room to make an impression.',                  items: 'Banners · Roll-ups · Signage' },
  finishing: { num: '04 / DETAIL',   title: 'Finishing',        titleA: 'Finishing',  titleB: '',       desc: 'Binding, lamination and the details that bring every piece together.',            items: 'Embossing · Binding · Lamination' }
};

/* Filters shown in the "All work" panel, in order */
App.FILTERS = [
  { id: 'all',       label: 'All work',         eyebrow: 'OUR WORK',      titleA: 'All',        titleB: 'work' },
  { id: 'design',    label: 'Brand & design',   eyebrow: '01 / IDENTITY', titleA: 'Brand &',    titleB: 'design' },
  { id: 'print',     label: 'Commercial print', eyebrow: '02 / PRINT',    titleA: 'Commercial', titleB: 'print' },
  { id: 'large',     label: 'Large format',     eyebrow: '03 / SCALE',    titleA: 'Large',      titleB: 'format' },
  { id: 'finishing', label: 'Finishing',        eyebrow: '04 / DETAIL',   titleA: 'Finishing',  titleB: '' }
];
