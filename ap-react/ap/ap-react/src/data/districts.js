const districts = {
  srikakulam: {
    name: "Srikakulam",
    busStand: { address: "Srikakulam APSRTC Complex", gps: "18.2989, 83.8974" },
    railwayStation: {
      address: "Srikakulam Road Railway Station",
      gps: "18.3949, 83.9075",
    },
    places: [
      {
        name: "Arasavalli Sun Temple",
        description: "Historic sun temple and major pilgrimage site",
        address: "Arasavalli, Srikakulam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Arasavalli_Sun_Temple.jpg/440px-Arasavalli_Sun_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Arasavalli+Sun+Temple+Srikakulam",
      },
      {
        name: "Kalingapatnam Beach",
        description: "Scenic beach with historic Dutch cemetery",
        address: "Kalingapatnam, Srikakulam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Kalingapatnam_Beach.jpg/440px-Kalingapatnam_Beach.jpg",
        searchUrl:
          "https://www.google.com/search?q=Kalingapatnam+Beach+Srikakulam",
      },
      {
        name: "Srikurmam Temple",
        description: "Unique temple dedicated to Kurma incarnation",
        address: "Srikurmam, Srikakulam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/SriKurmam_Temple.jpg/440px-SriKurmam_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Srikurmam+Temple+Srikakulam",
      },
      {
        name: "Baruva Beach",
        description: "Pristine beach with lighthouse views",
        address: "Baruva, Srikakulam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Baruva_Beach.jpg/440px-Baruva_Beach.jpg",
        searchUrl: "https://www.google.com/search?q=Baruva+Beach+Srikakulam",
      },
      {
        name: "Salihundam Buddhist Site",
        description: "Ancient Buddhist excavations and stupas",
        address: "Salihundam, Srikakulam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Salihundam_Buddhist_Site.jpg/440px-Salihundam_Buddhist_Site.jpg",
        searchUrl:
          "https://www.google.com/search?q=Salihundam+Buddhist+Site+Srikakulam",
      },
    ],
  },
  vizianagaram: {
    name: "Vizianagaram",
    busStand: { address: "Vizianagaram APSRTC Depot", gps: "18.1167, 83.4127" },
    railwayStation: {
      address: "Vizianagaram Junction",
      gps: "18.1167, 83.4130",
    },
    places: [
      {
        name: "Simhachalam Temple",
        description: "Ancient Narasimha temple on hilltop",
        address: "Simhachalam, Vizianagaram",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Simhachalam_Temple.jpg/440px-Simhachalam_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Simhachalam+Temple+Vizianagaram",
      },
      {
        name: "Ramakrishna Beach",
        description: "Popular beach and promenade",
        address: "Beach Road, Vizianagaram",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ramakrishna_Beach_Visakhapatnam.jpg/440px-Ramakrishna_Beach_Visakhapatnam.jpg",
        searchUrl:
          "https://www.google.com/search?q=Ramakrishna+Beach+Vizianagaram",
      },
      {
        name: "Kondakarla Lake",
        description: "Serene lake for bird watching",
        address: "Kondakarla, Vizianagaram",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Kondakarla_Lake.jpg/440px-Kondakarla_Lake.jpg",
        searchUrl:
          "https://www.google.com/search?q=Kondakarla+Lake+Vizianagaram",
      },
      {
        name: "Tatipudi Reservoir",
        description: "Scenic reservoir with boating",
        address: "Tatipudi, Vizianagaram",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Tatipudi_Reservoir.jpg/440px-Tatipudi_Reservoir.jpg",
        searchUrl:
          "https://www.google.com/search?q=Tatipudi+Reservoir+Vizianagaram",
      },
      {
        name: "Bojjannakonda",
        description: "Buddhist rock-cut caves and stupas",
        address: "Sankaram, Vizianagaram",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Bojjannakonda_Buddhist_Site.jpg/440px-Bojjannakonda_Buddhist_Site.jpg",
        searchUrl: "https://www.google.com/search?q=Bojjannakonda+Vizianagaram",
      },
    ],
  },
  visakhapatnam: {
    name: "Visakhapatnam",
    busStand: {
      address: "RTC Complex, Dwaraka Nagar",
      gps: "17.6903, 83.2107",
    },
    railwayStation: {
      address: "Visakhapatnam Junction",
      gps: "17.7039, 83.2969",
    },
    places: [
      {
        name: "RK Beach",
        description: "Popular beachfront with promenade",
        address: "Beach Road, Visakhapatnam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/RK_Beach_Visakhapatnam.jpg/440px-RK_Beach_Visakhapatnam.jpg",
        searchUrl: "https://www.google.com/search?q=RK+Beach+Visakhapatnam",
      },
      {
        name: "Borra Caves",
        description: "Limestone caves with stunning formations",
        address: "Ananthagiri Hills, Vizag",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Borra_Caves.jpg/440px-Borra_Caves.jpg",
        searchUrl: "https://www.google.com/search?q=Borra+Caves+Visakhapatnam",
      },
      {
        name: "Kailasagiri Hill",
        description: "Hill park with panoramic city views",
        address: "Kailasagiri, Visakhapatnam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Kailasagiri_Hill_Vizag.jpg/440px-Kailasagiri_Hill_Vizag.jpg",
        searchUrl:
          "https://www.google.com/search?q=Kailasagiri+Hill+Visakhapatnam",
      },
      {
        name: "Araku Valley",
        description: "Scenic valley with coffee plantations",
        address: "Araku, Visakhapatnam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Araku_Valley.jpg/440px-Araku_Valley.jpg",
        searchUrl: "https://www.google.com/search?q=Araku+Valley+Visakhapatnam",
      },
      {
        name: "Submarine Museum",
        description: "Decommissioned submarine museum",
        address: "RK Beach, Visakhapatnam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Submarine_Museum_Vizag.jpg/440px-Submarine_Museum_Vizag.jpg",
        searchUrl:
          "https://www.google.com/search?q=Submarine+Museum+Visakhapatnam",
      },
    ],
  },
  "east-godavari": {
    name: "East Godavari",
    busStand: { address: "Rajahmundry Bus Station", gps: "17.0005, 81.8040" },
    railwayStation: {
      address: "Rajahmundry Railway Station",
      gps: "17.0042, 81.7821",
    },
    places: [
      {
        name: "Coringa Wildlife Sanctuary",
        description: "Mangrove forests and wildlife",
        address: "Coringa, East Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Coringa_Wildlife_Sanctuary.jpg/440px-Coringa_Wildlife_Sanctuary.jpg",
        searchUrl:
          "https://www.google.com/search?q=Coringa+Wildlife+Sanctuary+East+Godavari",
      },
      {
        name: "Dindi Resort",
        description: "Backwater resort on Godavari",
        address: "Dindi, East Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Dindi_Resort.jpg/440px-Dindi_Resort.jpg",
        searchUrl: "https://www.google.com/search?q=Dindi+Resort+East+Godavari",
      },
      {
        name: "Antarvedi Temple",
        description: "Temple at river confluence",
        address: "Antarvedi, East Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Antarvedi_Temple.jpg/440px-Antarvedi_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Antarvedi+Temple+East+Godavari",
      },
      {
        name: "Kadiyapulanka Beach",
        description: "Quiet beach near Kakinada",
        address: "Kadiyapulanka, East Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Kadiyapulanka_Beach.jpg/440px-Kadiyapulanka_Beach.jpg",
        searchUrl:
          "https://www.google.com/search?q=Kadiyapulanka+Beach+East+Godavari",
      },
      {
        name: "Draksharamam Temple",
        description: "Ancient Shiva temple",
        address: "Draksharamam, East Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Draksharamam_Temple.jpg/440px-Draksharamam_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Draksharamam+Temple+East+Godavari",
      },
    ],
  },
  "west-godavari": {
    name: "West Godavari",
    busStand: { address: "Eluru Bus Station", gps: "16.7107, 81.0952" },
    railwayStation: {
      address: "Eluru Railway Station",
      gps: "16.7159, 81.0952",
    },
    places: [
      {
        name: "Perupalem Beach",
        description: "Scenic beach with lighthouse",
        address: "Perupalem, West Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Perupalem_Beach.jpg/440px-Perupalem_Beach.jpg",
        searchUrl:
          "https://www.google.com/search?q=Perupalem+Beach+West+Godavari",
      },
      {
        name: "Kolleru Lake",
        description: "Largest freshwater lake and bird sanctuary",
        address: "Kolleru, West Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Kolleru_Lake.jpg/440px-Kolleru_Lake.jpg",
        searchUrl: "https://www.google.com/search?q=Kolleru+Lake+West+Godavari",
      },
      {
        name: "Dwaraka Tirumala Temple",
        description: "Hill shrine known as Chinna Tirupati",
        address: "Dwaraka Tirumala, West Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Dwaraka_Tirumala_Temple.jpg/440px-Dwaraka_Tirumala_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Dwaraka+Tirumala+Temple+West+Godavari",
      },
      {
        name: "Eluru City",
        description: "Heritage town with ancient sites",
        address: "Eluru, West Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Eluru_City.jpg/440px-Eluru_City.jpg",
        searchUrl: "https://www.google.com/search?q=Eluru+City+West+Godavari",
      },
      {
        name: "Tanuku Temple",
        description: "Historic temple with architecture",
        address: "Tanuku, West Godavari",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Tanuku_Temple.jpg/440px-Tanuku_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Tanuku+Temple+West+Godavari",
      },
    ],
  },
  krishna: {
    name: "Krishna",
    busStand: {
      address: "PN Bus Station, Vijayawada",
      gps: "16.5193, 80.6305",
    },
    railwayStation: { address: "Vijayawada Junction", gps: "16.5193, 80.6186" },
    places: [
      {
        name: "Kanaka Durga Temple",
        description: "Iconic hilltop temple over Krishna river",
        address: "Indrakeeladri Hill, Vijayawada",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Kanaka_Durga_Temple_Vijayawada.jpg/440px-Kanaka_Durga_Temple_Vijayawada.jpg",
        searchUrl:
          "https://www.google.com/search?q=Kanaka+Durga+Temple+Vijayawada",
      },
      {
        name: "Prakasam Barrage",
        description: "Historic barrage with scenic views",
        address: "Krishna River, Vijayawada",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Prakasam_Barrage_Vijayawada.jpg/440px-Prakasam_Barrage_Vijayawada.jpg",
        searchUrl:
          "https://www.google.com/search?q=Prakasam+Barrage+Vijayawada",
      },
      {
        name: "Bhavani Island",
        description: "River island with water sports",
        address: "Krishna River, Vijayawada",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bhavani_Island_Vijayawada.jpg/440px-Bhavani_Island_Vijayawada.jpg",
        searchUrl: "https://www.google.com/search?q=Bhavani+Island+Vijayawada",
      },
      {
        name: "Undavalli Caves",
        description: "Rock-cut caves with monolithic architecture",
        address: "Undavalli, Krishna District",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Undavalli_Caves.jpg/440px-Undavalli_Caves.jpg",
        searchUrl: "https://www.google.com/search?q=Undavalli+Caves+Krishna",
      },
      {
        name: "Kondapalli Fort",
        description: "Historic hill fort with views",
        address: "Kondapalli, Krishna District",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kondapalli_Fort.jpg/440px-Kondapalli_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Kondapalli+Fort+Krishna",
      },
    ],
  },
  guntur: {
    name: "Guntur",
    busStand: { address: "Guntur Bus Station", gps: "16.3067, 80.4365" },
    railwayStation: { address: "Guntur Junction", gps: "16.2989, 80.4412" },
    places: [
      {
        name: "Amaravati Buddhist Site",
        description: "Ancient Buddhist capital with stupas",
        address: "Amaravati, Guntur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Amaravati_Stupa.jpg/440px-Amaravati_Stupa.jpg",
        searchUrl:
          "https://www.google.com/search?q=Amaravati+Buddhist+Site+Guntur",
      },
      {
        name: "Uppalapadu Bird Sanctuary",
        description: "Sanctuary for migratory birds",
        address: "Uppalapadu, Guntur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Uppalapadu_Bird_Sanctuary.jpg/440px-Uppalapadu_Bird_Sanctuary.jpg",
        searchUrl:
          "https://www.google.com/search?q=Uppalapadu+Bird+Sanctuary+Guntur",
      },
      {
        name: "Kondaveedu Fort",
        description: "Medieval hill fort ruins",
        address: "Kondaveedu, Guntur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Kondaveedu_Fort.jpg/440px-Kondaveedu_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Kondaveedu+Fort+Guntur",
      },
      {
        name: "Mangalagiri Temple",
        description: "Hill temple with unique offerings",
        address: "Mangalagiri, Guntur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Mangalagiri_Temple.jpg/440px-Mangalagiri_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Mangalagiri+Temple+Guntur",
      },
      {
        name: "Kotappakonda Temple",
        description: "Shiva temple on hilltop",
        address: "Kotappakonda, Guntur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Kotappakonda_Temple.jpg/440px-Kotappakonda_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Kotappakonda+Temple+Guntur",
      },
    ],
  },
  prakasam: {
    name: "Prakasam",
    busStand: { address: "Ongole Bus Station", gps: "15.5057, 80.0499" },
    railwayStation: {
      address: "Ongole Railway Station",
      gps: "15.5030, 80.0440",
    },
    places: [
      {
        name: "Chirala Beach",
        description: "Long sandy beach with lighthouse",
        address: "Chirala, Prakasam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Chirala_Beach.jpg/440px-Chirala_Beach.jpg",
        searchUrl: "https://www.google.com/search?q=Chirala+Beach+Prakasam",
      },
      {
        name: "Vodarevu Beach",
        description: "Pristine beach with fishing village",
        address: "Vodarevu, Prakasam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Vodarevu_Beach.jpg/440px-Vodarevu_Beach.jpg",
        searchUrl: "https://www.google.com/search?q=Vodarevu+Beach+Prakasam",
      },
      {
        name: "Kandaleru Dam",
        description: "Large reservoir with scenic surroundings",
        address: "Kandaleru, Prakasam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Kandaleru_Dam.jpg/440px-Kandaleru_Dam.jpg",
        searchUrl: "https://www.google.com/search?q=Kandaleru+Dam+Prakasam",
      },
      {
        name: "Cumbum Lake",
        description: "Freshwater lake for bird watching",
        address: "Cumbum, Prakasam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Cumbum_Lake.jpg/440px-Cumbum_Lake.jpg",
        searchUrl: "https://www.google.com/search?q=Cumbum+Lake+Prakasam",
      },
      {
        name: "Markapur Temple",
        description: "Historic temple with carvings",
        address: "Markapur, Prakasam",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Markapur_Temple.jpg/440px-Markapur_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Markapur+Temple+Prakasam",
      },
    ],
  },
  nellore: {
    name: "Nellore",
    busStand: { address: "Nellore Bus Station", gps: "14.4426, 79.9865" },
    railwayStation: {
      address: "Nellore Railway Station",
      gps: "14.4499, 79.9784",
    },
    places: [
      {
        name: "Nellapattu Bird Sanctuary",
        description: "Pelican breeding sanctuary",
        address: "Nellapattu, Nellore",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Nellapattu_Bird_Sanctuary.jpg/440px-Nellapattu_Bird_Sanctuary.jpg",
        searchUrl:
          "https://www.google.com/search?q=Nellapattu+Bird+Sanctuary+Nellore",
      },
      {
        name: "Pulicat Lake",
        description: "Brackish water lagoon with flamingos",
        address: "Pulicat, Nellore",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Pulicat_Lake.jpg/440px-Pulicat_Lake.jpg",
        searchUrl: "https://www.google.com/search?q=Pulicat+Lake+Nellore",
      },
      {
        name: "Venkatagiri Fort",
        description: "Historic fort with palace",
        address: "Venkatagiri, Nellore",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Venkatagiri_Fort.jpg/440px-Venkatagiri_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Venkatagiri+Fort+Nellore",
      },
      {
        name: "Ranganatha Temple",
        description: "Ancient Vishnu temple",
        address: "Nellore City",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Ranganatha_Temple_Nellore.jpg/440px-Ranganatha_Temple_Nellore.jpg",
        searchUrl: "https://www.google.com/search?q=Ranganatha+Temple+Nellore",
      },
      {
        name: "Mypadu Beach",
        description: "Beach with port activities",
        address: "Mypadu, Nellore",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Mypadu_Beach.jpg/440px-Mypadu_Beach.jpg",
        searchUrl: "https://www.google.com/search?q=Mypadu+Beach+Nellore",
      },
    ],
  },
  kadapa: {
    name: "Kadapa",
    busStand: { address: "Kadapa Bus Station", gps: "14.4673, 78.8242" },
    railwayStation: {
      address: "Kadapa Railway Station",
      gps: "14.4742, 78.8239",
    },
    places: [
      {
        name: "Gandikota Fort",
        description: "Grand Canyon of India with gorge views",
        address: "Gandikota, Kadapa",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Gandikota_Fort.jpg/440px-Gandikota_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Gandikota+Fort+Kadapa",
      },
      {
        name: "Vontimitta Temple",
        description: "Kodandarama temple with architecture",
        address: "Vontimitta, Kadapa",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Vontimitta_Temple.jpg/440px-Vontimitta_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Vontimitta+Temple+Kadapa",
      },
      {
        name: "Ameen Peer Dargah",
        description: "Historic dargah pilgrimage site",
        address: "Kadapa City",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Ameen_Peer_Dargah.jpg/440px-Ameen_Peer_Dargah.jpg",
        searchUrl: "https://www.google.com/search?q=Ameen+Peer+Dargah+Kadapa",
      },
      {
        name: "Belum Caves",
        description: "Second-longest cave system in India",
        address: "Belum, Kadapa",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Belum_Caves.jpg/440px-Belum_Caves.jpg",
        searchUrl: "https://www.google.com/search?q=Belum+Caves+Kadapa",
      },
      {
        name: "Pushpagiri Temple",
        description: "Hill temple with panoramic views",
        address: "Pushpagiri, Kadapa",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Pushpagiri_Temple.jpg/440px-Pushpagiri_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Pushpagiri+Temple+Kadapa",
      },
    ],
  },
  chittoor: {
    name: "Chittoor",
    busStand: { address: "Chittoor Bus Station", gps: "13.2172, 79.1003" },
    railwayStation: {
      address: "Chittoor Railway Station",
      gps: "13.2090, 79.0943",
    },
    places: [
      {
        name: "Tirupati Temple",
        description: "World-famous Venkateswara temple",
        address: "Tirumala, Chittoor",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tirumala_Venkateswara_Temple.jpg/440px-Tirumala_Venkateswara_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Tirupati+Temple+Chittoor",
      },
      {
        name: "Horsley Hills",
        description: "Hill station with pleasant climate",
        address: "Horsley Hills, Chittoor",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Horsley_Hills.jpg/440px-Horsley_Hills.jpg",
        searchUrl: "https://www.google.com/search?q=Horsley+Hills+Chittoor",
      },
      {
        name: "Srikalahasti Temple",
        description: "Vayu linga temple with unique rituals",
        address: "Srikalahasti, Chittoor",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Srikalahasti_Temple.jpg/440px-Srikalahasti_Temple.jpg",
        searchUrl:
          "https://www.google.com/search?q=Srikalahasti+Temple+Chittoor",
      },
      {
        name: "Kanipakam Temple",
        description: "Ganesha temple with growing idol legend",
        address: "Kanipakam, Chittoor",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Kanipakam_Temple.jpg/440px-Kanipakam_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Kanipakam+Temple+Chittoor",
      },
      {
        name: "Talakona Waterfall",
        description: "Highest waterfall in AP with trekking",
        address: "Talakona, Chittoor",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Talakona_Waterfall.jpg/440px-Talakona_Waterfall.jpg",
        searchUrl:
          "https://www.google.com/search?q=Talakona+Waterfall+Chittoor",
      },
    ],
  },
  anantapur: {
    name: "Anantapur",
    busStand: { address: "Anantapur Bus Station", gps: "14.6819, 77.6006" },
    railwayStation: {
      address: "Anantapur Railway Station",
      gps: "14.6833, 77.5959",
    },
    places: [
      {
        name: "Lepakshi Temple",
        description: "Hanging pillar and Veerabhadra temple",
        address: "Lepakshi, Anantapur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Lepakshi_Temple.jpg/440px-Lepakshi_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Lepakshi+Temple+Anantapur",
      },
      {
        name: "Penukonda Fort",
        description: "Historic fort with multiple gates",
        address: "Penukonda, Anantapur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Penukonda_Fort.jpg/440px-Penukonda_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Penukonda+Fort+Anantapur",
      },
      {
        name: "Thimmamma Marrimanu",
        description: "World's largest banyan tree",
        address: "Kadiri, Anantapur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Thimmamma_Marrimanu.jpg/440px-Thimmamma_Marrimanu.jpg",
        searchUrl:
          "https://www.google.com/search?q=Thimmamma+Marrimanu+Anantapur",
      },
      {
        name: "Gooty Fort",
        description: "Hill fort with strategic history",
        address: "Gooty, Anantapur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Gooty_Fort.jpg/440px-Gooty_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Gooty+Fort+Anantapur",
      },
      {
        name: "Sai Baba Ashram",
        description: "Spiritual ashram and meditation center",
        address: "Puttaparthi, Anantapur",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Prasanthi_Nilayam.jpg/440px-Prasanthi_Nilayam.jpg",
        searchUrl:
          "https://www.google.com/search?q=Sai+Baba+Ashram+Puttaparthi",
      },
    ],
  },
  kurnool: {
    name: "Kurnool",
    busStand: { address: "Kurnool Bus Station", gps: "15.8281, 78.0373" },
    railwayStation: {
      address: "Kurnool City Railway Station",
      gps: "15.8317, 78.0387",
    },
    places: [
      {
        name: "Srisailam Temple",
        description: "Jyotirlinga temple on Krishna river",
        address: "Srisailam, Kurnool",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Srisailam_Temple.jpg/440px-Srisailam_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Srisailam+Temple+Kurnool",
      },
      {
        name: "Kurnool Fort",
        description: "Fort with underground chambers",
        address: "Kurnool City",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Kurnool_Fort.jpg/440px-Kurnool_Fort.jpg",
        searchUrl: "https://www.google.com/search?q=Kurnool+Fort",
      },
      {
        name: "Oravakallu Rock Garden",
        description: "Natural rock formations and gardens",
        address: "Oravakallu, Kurnool",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Oravakallu_Rock_Garden.jpg/440px-Oravakallu_Rock_Garden.jpg",
        searchUrl:
          "https://www.google.com/search?q=Oravakallu+Rock+Garden+Kurnool",
      },
      {
        name: "Rollapadu Wildlife Sanctuary",
        description: "Grassland sanctuary for great Indian bustard",
        address: "Rollapadu, Kurnool",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Rollapadu_Wildlife_Sanctuary.jpg/440px-Rollapadu_Wildlife_Sanctuary.jpg",
        searchUrl:
          "https://www.google.com/search?q=Rollapadu+Wildlife+Sanctuary+Kurnool",
      },
      {
        name: "Ahobilam Temples",
        description: "Nine Narasimha temples on hills",
        address: "Ahobilam, Kurnool",
        image:
          "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Ahobilam_Temple.jpg/440px-Ahobilam_Temple.jpg",
        searchUrl: "https://www.google.com/search?q=Ahobilam+Temples+Kurnool",
      },
    ],
  },
};

export default districts;
