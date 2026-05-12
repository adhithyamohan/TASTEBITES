
  // Original Menu (24 items)
  const menuItems = [
    { name: "Truffle Risotto", desc: "Creamy arborio, wild mushrooms, parmesan foam.", price:" ₹424", img:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=250&fit=crop" },
    { name: "Grilled Ribeye", desc: "Grass-fed beef, chimichurri, roasted veggies.", price: "₹536", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=250&fit=crop" },
    { name: "Lobster Ravioli", desc: "Homemade pasta, saffron cream, shrimp butter.", price: "₹332", img: " lobster-ravioli.webp" },
    { name: "Spicy Margherita", desc: "San Marzano, bufala mozzarella, basil, chili oil.", price: "₹418", img: "Spicy_Margarita_2597x2597_primary-4460e82ef0b24462883ae97db8e4b5bf.jpg " },
    { name: "Chocolate Lava", desc: "Molten dark chocolate, vanilla gelato, berries.", price: "₹311", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=250&fit=crop" },
    { name: "Mediterranean Bowl", desc: "Quinoa, falafel, tzatziki, roasted peppers.", price: "₹319", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop" },
    { name: "Seared Salmon", desc: "Citrus glaze, asparagus, lemon beurre blanc.", price: "₹828", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=250&fit=crop" },
    { name: "Wild Mushroom Pizza", desc: "Truffle oil, arugula, fontina cheese.", price: "₹621", img: "1685055-lg.webp" },
    { name: "Thai Green Curry", desc: "Coconut milk, bamboo shoots, thai basil.", price: "₹522", img: " Green-curry-chicken-sq-2.jpg" },
    { name: "BBQ Pork Ribs", desc: "Slow-cooked, smoky bbq sauce, coleslaw.", price: "₹634", img: "images.jpg" },
    { name: "Caprese Salad", desc: "Heirloom tomatoes, burrata, balsamic glaze.", price: "₹615", img: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=400&h=250&fit=crop" },
    { name: "Lamb Kofta", desc: "Spiced ground lamb, yogurt sauce, flatbread.", price: "₹627", img: "Lamb-Kofta-with-whipped-feta-Square-FS.jpg " },
    { name: "Shrimp Tacos", desc: "Chipotle crema, cabbage slaw, avocado.", price: "₹520", img: "shrimp_tacos-1.jpg " },
    { name: "French Onion Soup", desc: "Caramelized onions, gruyere crouton.", price: "₹812", img: "French-onion-soup-square-1200.jpg " },
    { name: "Eggplant Parmesan", desc: "Layered with marinara, mozzarella, basil.", price: "₹718", img: "eggplant-parmesan-1.jpg " },
    { name: "Octopus Appetizer", desc: "Grilled octopus, paprika, potato purée.", price: "₹524", img: "octopus-with-potatoes-appetizer-recipe.jpg " },
    { name: "Tiramisu", desc: "Classic Italian, mascarpone, espresso dust.", price: "₹590", img: "tiramisu1-ezgif.com-jpg-to-webp-converter-1-1.webp " },
    { name: "Sushi Platter", desc: "Salmon, sticky rice, sesame, avocado.", price: "₹510", img: "tobiko-roll-1200.jpg " },
    { name: "Paella Valenciana", desc: "Saffron rice, chicken, seafood, chorizo.", price: "₹444", img: " paella.jpg.webp" },
    { name: "Vegan Buddha Bowl", desc: "Sweet potato, kale, avocado, tahini.", price: "₹817", img: "veganbuddhabowl-2.jpg" },
    { name: "Beef Wellington", desc: "Prosciutto, duxelles, puff pastry, red wine.", price: "₹644", img: "beef-wellington-FT-RECIPE0321-c9a63fccde3b45889ad78fdad078153f.jpg " },
    { name: "Panna Cotta", desc: "Vanilla bean, berry coulis, mint.", price: "₹558", img: "LH-Panna-Cotta-wczm-videoSixteenByNineJumbo1600.jpg " },
    { name: "French Croissants", desc: "Flour, egg, milk, chocolate.", price:"₹252", img: " Croissant-French-Toast-5.jpg" },
    { name: "American Cheeseburger", desc:"Beef patty, bun, cheese, lettuce, tomato", price:"₹499", img: " intro-import.jpg" },
    { name: "Bratwurst Platter", desc: "German sausage with sauerkraut, mustard and potato salad.", price: "₹449", img: "md-Sheet-Pan-Bratwurst-5-1-scaled.jpg" },
    { name: "Turkish Pide", desc: "Boat-shaped flatbread with cheese, spinach and egg topping.", price: "₹299", img: "TURKISH-PIDE-thumbnail-24.jpg" },
    { name: "New York Cheesecake", desc: "Creamy baked cheesecake with berry compote.", price: "₹279", img: " New-York-cheesecake-with-no-water-bath-and-raspberry-coulis.jpg" },
    { name: "Moussaka", desc: "Greek eggplant lasagna with spiced meat and creamy béchamel topping.", price: "₹459", img: " vegan-moussaka-800x1200.jpg" },
    { name: "Greek Salad", desc: "Feta cheese, kalamata olives, cucumber, tomato and oregano dressing.", price: "₹269", img: " EWL-Chopped-Greek-Salad-Chicken-1x1-086-09a1b3a5b6d343099fea5a60358dfa76.jpg" },
    { name: "Quiche Lorraine", desc: "Egg and bacon tart with creamy custard filling in buttery pastry.", price: "₹389", img: " quiche.jpg"},
  ];
  function renderMenu() { const c=document.getElementById('menuGrid'); if(c) c.innerHTML=menuItems.map(i=>`<div class="menu-card"><div class="menu-img" style="background-image:url('${i.img}');"><span class="menu-img-badge"><i class="fas fa-fire"></i> Chef's special</span></div><div class="menu-info"><h3>${i.name}<span class="price">${i.price}</span></h3><p class="desc">${i.desc}</p></div></div>`).join(''); }

  // Slideshow
  let currentSlide=1; const totalSlides=4;
  function startSlideshow(){ setInterval(()=>{ let next=currentSlide+1; if(next>totalSlides) next=1; for(let i=1;i<=totalSlides;i++){ const s=document.getElementById(`slide${i}`); if(s) s.style.opacity=(i===next)?'1':'0'; } currentSlide=next; },5000); }

  const galleryImages=["https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=250&fit=crop","https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop","https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=250&fit=crop","https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=250&fit=crop","https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&h=250&fit=crop","https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=400&h=250&fit=crop"];
  function renderGallery(){ const g=document.getElementById('galleryGrid'); if(g) g.innerHTML=galleryImages.map(img=>`<div class="gallery-item"><img src="${img}" loading="lazy"></div>`).join(''); }
  let reviewsData=[{name:"Priya Mehta",stars:5,comment:"Amazing experience! The truffle risotto is divine."},{name:"Rahul Sharma",stars:4,comment:"Great vibes, friendly staff. Sushi was fresh!"},{name:"Anjali Kapoor",stars:5,comment:"Perfect date night spot. Desserts are heavenly."}];
  function renderReviews(){ const r=document.getElementById('reviewsList'); if(r) r.innerHTML=reviewsData.map(rev=>`<div class="review-card"><div class="reviewer"><i class="fas fa-user-circle"></i> ${escapeHtml(rev.name)}</div><div class="stars">${'⭐'.repeat(rev.stars)}${'☆'.repeat(5-rev.stars)}</div><div class="review-text">${escapeHtml(rev.comment)}</div></div>`).join(''); }
  function escapeHtml(str){ return str.replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m])); }

  const galleryModal=document.getElementById('galleryModal'), reviewsModal=document.getElementById('reviewsModal');
  function openModal(m){ if(m) m.style.display='flex'; } function closeModal(m){ if(m) m.style.display='none'; }
  document.getElementById('navGalleryBtn')?.addEventListener('click',(e)=>{ e.preventDefault(); renderGallery(); openModal(galleryModal); const mn=document.getElementById('nav-links'); if(mn.classList.contains('active')) mn.classList.remove('active'); });
  document.getElementById('navReviewsBtn')?.addEventListener('click',(e)=>{ e.preventDefault(); renderReviews(); openModal(reviewsModal); const mn=document.getElementById('nav-links'); if(mn.classList.contains('active')) mn.classList.remove('active'); });
  document.getElementById('closeGalleryModal')?.addEventListener('click',()=>closeModal(galleryModal));
  document.getElementById('closeReviewsModal')?.addEventListener('click',()=>closeModal(reviewsModal));
  window.onclick=(e)=>{ if(e.target===galleryModal) closeModal(galleryModal); if(e.target===reviewsModal) closeModal(reviewsModal); };
  document.getElementById('submitReviewBtn')?.addEventListener('click',()=>{ const name=document.getElementById('reviewerName')?.value.trim(); const stars=parseInt(document.getElementById('reviewStars')?.value); const comment=document.getElementById('reviewComment')?.value.trim(); if(!name||!comment){ showToast("Please fill name & review","#a82313"); return; } reviewsData.unshift({name,stars,comment}); renderReviews(); document.getElementById('reviewerName').value=''; document.getElementById('reviewComment').value=''; showToast("Thank you for your review! ❤️","#2e7d32"); });

  // DOB formatting with 4-digit year (DD-MM-YYYY)
  const dobInput=document.getElementById('dob');
  if(dobInput){
    dobInput.addEventListener('input',function(e){
      let value=e.target.value.replace(/\D/g,'');
      if(value.length>8) value=value.slice(0,8);
      let formatted='';
      if(value.length>2){ formatted+=value.slice(0,2)+'-'; if(value.length>4){ formatted+=value.slice(2,4)+'-'; formatted+=value.slice(4,8); } else if(value.length>2){ formatted+=value.slice(2); } }
      else { formatted=value; }
      e.target.value=formatted;
    });
  }

  // Navigation - Consistent navbar across all pages + Logo & Home always go to Home
  const sections = {
    home: document.getElementById('home'),
    menu: document.getElementById('menu'),
    about: document.getElementById('about'),
    contact: document.getElementById('contact')
  };
  const navLinkItems = document.querySelectorAll('.nav-link');
  
  function showPage(pageId) {
    // Hide all sections
    Object.keys(sections).forEach(id => {
      if (sections[id]) sections[id].classList.remove('active-section');
    });
    // Show selected section
    if (sections[pageId]) sections[pageId].classList.add('active-section');
    
    // Update active class on nav links
    navLinkItems.forEach(link => {
      const linkPage = link.getAttribute('data-page');
      if (linkPage === pageId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    
    // Re-render menu if needed
    if (pageId === 'menu') renderMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Add click handlers to all nav links (Home, Menu, About, Reservations)
  navLinkItems.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      if (page && sections[page]) {
        showPage(page);
        // Close mobile menu if open
        const mobileNav = document.getElementById('nav-links');
        if (mobileNav.classList.contains('active')) {
          mobileNav.classList.remove('active');
        }
      }
    });
  });

  // Logo click handler - always goes to Home
  const logoBtn = document.getElementById('logoHomeBtn');
  if (logoBtn) {
    logoBtn.addEventListener('click', () => {
      showPage('home');
      // Close mobile menu if open
      const mobileNav = document.getElementById('nav-links');
      if (mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
      }
    });
  }

  // Hero buttons
  document.getElementById('exploreMenuBtn')?.addEventListener('click', () => showPage('menu'));
  document.getElementById('bookTableHeroBtn')?.addEventListener('click', () => showPage('contact'));

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobile-menu');
  const navLinksContainer = document.getElementById('nav-links');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
    });
  }
  
  // Close mobile menu on window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 850 && navLinksContainer.classList.contains('active')) {
      navLinksContainer.classList.remove('active');
    }
  });

  // Reservation Handler
  const reservationForm = document.getElementById('reservationForm');
  reservationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const phone = document.getElementById('phone')?.value.trim();
    const date = document.getElementById('date')?.value;
    const guests = document.getElementById('guests')?.value;
    const dob = document.getElementById('dob')?.value.trim();
    if (!name || !email || !phone || !date) { showToast("Please fill all required fields 📝", "#a82313"); return; }
    if (!email.includes('@')) { showToast("Valid email required", "#a82313"); return; }
    let dobMessage = '';
    if (dob) {
      const dobPattern = /^\d{2}-\d{2}-\d{4}$/;
      if (!dobPattern.test(dob)) { showToast("Please enter DOB in DD-MM-YYYY format (e.g., 25-12-1995)", "#a82313"); return; }
      dobMessage = ` (DOB: ${dob})`;
    }
    showToast(`🍽️ Thank you ${name}! Your table for ${guests} on ${date} is reserved.${dobMessage} We'll confirm shortly.`, "#2e7d32");
    reservationForm.reset();
    if (dobInput) dobInput.value = '';
  });

  function showToast(msg, bg) { 
    let t = document.querySelector('.toast-msg'); 
    if (t) t.remove(); 
    let toast = document.createElement('div'); 
    toast.className = 'toast-msg'; 
    toast.textContent = msg; 
    toast.style.backgroundColor = bg; 
    document.body.appendChild(toast); 
    setTimeout(() => toast.remove(), 3800); 
  }
  
  const dateInput = document.getElementById('date'); 
  if (dateInput) { 
    const today = new Date().toISOString().split('T')[0]; 
    dateInput.min = today; 
  }
  
  renderMenu(); 
  showPage('home'); 
  startSlideshow();
