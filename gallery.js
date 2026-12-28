/* ===== GALLERY: "Mosaic" view (all photos at a glance), "Exhibit" view, "Where in the sky" view and zoomable full screen with slideshow =====
   A photo is recognised from its file name (for example "M42-final.jpg" or "Orion nebula.png").
   BEFORE AND AFTER: put the unprocessed frame in a "raw" folder inside the album, with the same name as the photo
   (for example gallery/Deep Sky/raw/M8-final.jpg next to gallery/Deep Sky/M8-final.png). The extension may differ.
   Export it with the same crop and size as the final photo, so the two line up. A "Before and after" button then appears.
   All 110 Messier objects are listed, so new photos named after them get their info automatically. To add another object, add a line to CATALOG:
   [code, file name pattern, hours of right ascension, declination, distance in light years, English name, Greek name, English constellation, Greek constellation] */
const CATALOG=[
 ["M1","m[ _-]?1|crab",5.575,22.02,6500,"Crab Nebula","Νεφέλωμα του Καρκίνου","Taurus","Ταύρος"],
 ["M2","m[ _-]?2",21.558,-0.82,37500,"Globular Cluster M2","Σφαιρωτό Σμήνος M2","Aquarius","Υδροχόος"],
 ["M3","m[ _-]?3",13.703,28.38,33900,"Globular Cluster M3","Σφαιρωτό Σμήνος M3","Canes Venatici","Θηρευτικοί Κύνες"],
 ["M4","m[ _-]?4",16.393,-26.53,7200,"Globular Cluster M4","Σφαιρωτό Σμήνος M4","Scorpius","Σκορπιός"],
 ["M5","m[ _-]?5",15.31,2.08,24500,"Globular Cluster M5","Σφαιρωτό Σμήνος M5","Serpens","Όφις"],
 ["M6","m[ _-]?6|butterfly cluster",17.668,-32.25,1600,"Butterfly Cluster","Σμήνος της Πεταλούδας","Scorpius","Σκορπιός"],
 ["M7","m[ _-]?7|ptolemy",17.898,-34.8,980,"Ptolemy Cluster","Σμήνος του Πτολεμαίου","Scorpius","Σκορπιός"],
 ["M8","m[ _-]?8|lagoon",18.06,-24.38,4100,"Lagoon Nebula","Νεφέλωμα της Λιμνοθάλασσας","Sagittarius","Τοξότης",
  "A giant cloud of gas where new stars are being born. A dark lane of dust cuts across it, which gave it the name Lagoon, and a young star cluster, NGC 6530, shines inside. Under a dark sky it can be glimpsed with the naked eye.",
  "Ένα γιγάντιο νέφος αερίου όπου γεννιούνται νέα άστρα. Μια σκοτεινή λωρίδα σκόνης το διασχίζει, εξ ου και το όνομα Λιμνοθάλασσα, και μέσα του λάμπει το νεαρό σμήνος NGC 6530. Σε σκοτεινό ουρανό διακρίνεται και με γυμνό μάτι."],
 ["M9","m[ _-]?9",17.32,-18.52,25800,"Globular Cluster M9","Σφαιρωτό Σμήνος M9","Ophiuchus","Οφιούχος"],
 ["M10","m[ _-]?10",16.952,-4.1,14300,"Globular Cluster M10","Σφαιρωτό Σμήνος M10","Ophiuchus","Οφιούχος"],
 ["M11","m[ _-]?11|wild duck",18.852,-6.27,6200,"Wild Duck Cluster","Σμήνος της Αγριόπαπιας","Scutum","Ασπίδα"],
 ["M12","m[ _-]?12",16.787,-1.95,15700,"Globular Cluster M12","Σφαιρωτό Σμήνος M12","Ophiuchus","Οφιούχος"],
 ["M13","m[ _-]?13|hercules",16.695,36.47,22200,"Hercules Cluster","Σμήνος του Ηρακλή","Hercules","Ηρακλής"],
 ["M14","m[ _-]?14",17.627,-3.25,30300,"Globular Cluster M14","Σφαιρωτό Σμήνος M14","Ophiuchus","Οφιούχος"],
 ["M15","m[ _-]?15",21.5,12.17,33600,"Globular Cluster M15","Σφαιρωτό Σμήνος M15","Pegasus","Πήγασος"],
 ["M16","m[ _-]?16|eagle",18.313,-13.78,5700,"Eagle Nebula","Νεφέλωμα του Αετού","Serpens","Όφις",
  "Home of the famous Pillars of Creation, towers of gas and dust that the Hubble telescope made world known in 1995. New stars are forming inside them, while the strong light of young stars slowly wears them away.",
  "Εδώ βρίσκονται οι διάσημοι Στύλοι της Δημιουργίας, πύργοι αερίου και σκόνης που το τηλεσκόπιο Hubble έκανε γνωστούς σε όλο τον κόσμο το 1995. Μέσα τους σχηματίζονται νέα άστρα, ενώ το έντονο φως των νεαρών άστρων τους διαβρώνει σιγά σιγά."],
 ["M17","m[ _-]?17|omega neb|swan neb",18.347,-16.18,5500,"Omega Nebula","Νεφέλωμα Ωμέγα","Sagittarius","Τοξότης"],
 ["M18","m[ _-]?18",18.332,-17.1,4900,"Open Cluster M18","Ανοιχτό Σμήνος M18","Sagittarius","Τοξότης"],
 ["M19","m[ _-]?19",17.043,-26.27,28700,"Globular Cluster M19","Σφαιρωτό Σμήνος M19","Ophiuchus","Οφιούχος"],
 ["M20","m[ _-]?20|trifid",18.043,-23.03,5200,"Trifid Nebula","Τριχοτομημένο Νεφέλωμα","Sagittarius","Τοξότης"],
 ["M21","m[ _-]?21",18.077,-22.5,4250,"Open Cluster M21","Ανοιχτό Σμήνος M21","Sagittarius","Τοξότης"],
 ["M22","m[ _-]?22",18.607,-23.9,10600,"Globular Cluster M22","Σφαιρωτό Σμήνος M22","Sagittarius","Τοξότης"],
 ["M23","m[ _-]?23",17.947,-19.02,2150,"Open Cluster M23","Ανοιχτό Σμήνος M23","Sagittarius","Τοξότης"],
 ["M24","m[ _-]?24|star cloud",18.282,-18.55,10000,"Sagittarius Star Cloud","Αστρικό Νέφος του Τοξότη","Sagittarius","Τοξότης"],
 ["M25","m[ _-]?25",18.527,-19.25,2000,"Open Cluster M25","Ανοιχτό Σμήνος M25","Sagittarius","Τοξότης"],
 ["M26","m[ _-]?26",18.753,-9.4,5000,"Open Cluster M26","Ανοιχτό Σμήνος M26","Scutum","Ασπίδα"],
 ["M27","m[ _-]?27|(?<!little[ _-])dumbbell",19.993,22.72,1360,"Dumbbell Nebula","Νεφέλωμα του Αλτήρα","Vulpecula","Αλώπηξ",
  "The glowing shell of gas thrown off by a dying star like our Sun. What is left of the star is a tiny, very hot white dwarf at the centre. Found by Charles Messier in 1764, it was the first planetary nebula ever discovered.",
  "Το φωτεινό κέλυφος αερίου που εκτόξευσε ένα ετοιμοθάνατο άστρο σαν τον Ήλιο μας. Ό,τι απέμεινε από το άστρο είναι ένας μικροσκοπικός, πολύ θερμός λευκός νάνος στο κέντρο. Το βρήκε ο Charles Messier το 1764 και ήταν το πρώτο πλανητικό νεφέλωμα που ανακαλύφθηκε."],
 ["M28","m[ _-]?28",18.408,-24.87,17900,"Globular Cluster M28","Σφαιρωτό Σμήνος M28","Sagittarius","Τοξότης"],
 ["M29","m[ _-]?29",20.398,38.52,4000,"Open Cluster M29","Ανοιχτό Σμήνος M29","Cygnus","Κύκνος"],
 ["M30","m[ _-]?30",21.673,-23.18,27100,"Globular Cluster M30","Σφαιρωτό Σμήνος M30","Capricornus","Αιγόκερως"],
 ["M31","m[ _-]?31|andromeda",0.712,41.27,25e5,"Andromeda Galaxy","Γαλαξίας της Ανδρομέδας","Andromeda","Ανδρομέδα",
  "The nearest large galaxy to ours, with around a trillion stars, and the farthest thing most people can see with the naked eye. It is moving towards the Milky Way and the two may merge billions of years from now.",
  "Ο κοντινότερος μεγάλος γαλαξίας στον δικό μας, με περίπου ένα τρισεκατομμύριο άστρα, και το πιο μακρινό αντικείμενο που μπορούν να δουν οι περισσότεροι με γυμνό μάτι. Πλησιάζει τον Γαλαξία μας και οι δύο ίσως συγχωνευτούν σε δισεκατομμύρια χρόνια."],
 ["M32","m[ _-]?32",0.712,40.87,249e4,"Dwarf Galaxy M32","Νάνος Γαλαξίας M32","Andromeda","Ανδρομέδα"],
 ["M33","m[ _-]?33|triangulum",1.565,30.65,27e5,"Triangulum Galaxy","Γαλαξίας του Τριγώνου","Triangulum","Τρίγωνο",
  "The third largest galaxy of our Local Group, after Andromeda and the Milky Way. We see it almost face on. Its spiral arms hold NGC 604, one of the biggest star forming regions known.",
  "Ο τρίτος μεγαλύτερος γαλαξίας της Τοπικής Ομάδας, μετά την Ανδρομέδα και τον δικό μας. Τον βλέπουμε σχεδόν κατά μέτωπο. Στις σπείρες του βρίσκεται το NGC 604, μία από τις μεγαλύτερες γνωστές περιοχές γέννησης άστρων."],
 ["M34","m[ _-]?34",2.702,42.77,1500,"Open Cluster M34","Ανοιχτό Σμήνος M34","Perseus","Περσέας"],
 ["M35","m[ _-]?35",6.148,24.33,2800,"Open Cluster M35","Ανοιχτό Σμήνος M35","Gemini","Δίδυμοι"],
 ["M36","m[ _-]?36",5.602,34.13,4100,"Open Cluster M36","Ανοιχτό Σμήνος M36","Auriga","Ηνίοχος"],
 ["M37","m[ _-]?37",5.873,32.55,4500,"Open Cluster M37","Ανοιχτό Σμήνος M37","Auriga","Ηνίοχος"],
 ["M38","m[ _-]?38|starfish",5.478,35.85,4200,"Starfish Cluster","Σμήνος του Αστερία","Auriga","Ηνίοχος"],
 ["M39","m[ _-]?39",21.528,48.43,1000,"Open Cluster M39","Ανοιχτό Σμήνος M39","Cygnus","Κύκνος"],
 ["M40","m[ _-]?40|winnecke",12.37,58.08,510,"Double Star Winnecke 4","Διπλό Άστρο Winnecke 4","Ursa Major","Μεγάλη Άρκτος"],
 ["M41","m[ _-]?41",6.767,-20.77,2300,"Open Cluster M41","Ανοιχτό Σμήνος M41","Canis Major","Μεγάλος Κύων"],
 ["M42","m[ _-]?42|orion",5.588,-5.38,1344,"Orion Nebula","Νεφέλωμα του Ωρίωνα","Orion","Ωρίων",
  "The closest large nursery of stars to Earth, visible to the naked eye in Orion's sword. A group of young, hot stars called the Trapezium lights up the cloud, and new planetary systems are forming inside it.",
  "Το κοντινότερο στη Γη μεγάλο «μαιευτήριο» άστρων, ορατό με γυμνό μάτι στο ξίφος του Ωρίωνα. Μια ομάδα νεαρών, θερμών άστρων, το Τραπέζιο, φωτίζει το νέφος, και μέσα του σχηματίζονται νέα πλανητικά συστήματα."],
 ["M43","m[ _-]?43|mairan",5.593,-5.27,1600,"De Mairan's Nebula","Νεφέλωμα του De Mairan","Orion","Ωρίων"],
 ["M44","m[ _-]?44|beehive|praesepe",8.673,19.67,577,"Beehive Cluster","Φάτνη","Cancer","Καρκίνος",
  "A swarm of about a thousand stars born together some 600 million years ago. To the naked eye it is a soft misty patch, and Galileo was one of the first to see it break into separate stars through a telescope.",
  "Ένα σμήνος περίπου χιλίων άστρων που γεννήθηκαν μαζί πριν από περίπου 600 εκατομμύρια χρόνια. Με γυμνό μάτι μοιάζει με αχνή θολή κηλίδα, και ο Γαλιλαίος ήταν από τους πρώτους που το είδαν να αναλύεται σε ξεχωριστά άστρα με τηλεσκόπιο."],
 ["M45","m[ _-]?45|pleiades",3.79,24.12,444,"Pleiades","Πλειάδες","Taurus","Ταύρος",
  "The Seven Sisters: young, hot blue stars only about 100 million years old. The blue haze around them is a cloud of dust they happen to be passing through, reflecting their light. Most eyes can pick out six of them.",
  "Οι Επτά Αδελφές: νεαρά, θερμά γαλάζια άστρα ηλικίας μόλις 100 εκατομμυρίων ετών περίπου. Η γαλάζια άχλη γύρω τους είναι ένα νέφος σκόνης από το οποίο τυχαίνει να περνούν και αντανακλά το φως τους. Τα περισσότερα μάτια διακρίνουν έξι από αυτά."],
 ["M46","m[ _-]?46",7.697,-14.82,5400,"Open Cluster M46","Ανοιχτό Σμήνος M46","Puppis","Πρύμνη"],
 ["M47","m[ _-]?47",7.61,-14.48,1600,"Open Cluster M47","Ανοιχτό Σμήνος M47","Puppis","Πρύμνη"],
 ["M48","m[ _-]?48",8.228,-5.75,1500,"Open Cluster M48","Ανοιχτό Σμήνος M48","Hydra","Ύδρα"],
 ["M49","m[ _-]?49",12.497,8,56e6,"Elliptical Galaxy M49","Ελλειπτικός Γαλαξίας M49","Virgo","Παρθένος"],
 ["M50","m[ _-]?50",7.047,-8.38,3200,"Open Cluster M50","Ανοιχτό Σμήνος M50","Monoceros","Μονόκερως"],
 ["M51","m[ _-]?51|whirlpool",13.498,47.2,23e6,"Whirlpool Galaxy","Γαλαξίας της Δίνης","Canes Venatici","Θηρευτικοί Κύνες",
  "Two galaxies interacting: a large spiral and its small companion, NGC 5195, whose gravity helps shape its arms. In 1845 it became the first galaxy in which spiral arms were seen.",
  "Δύο γαλαξίες που αλληλεπιδρούν: μια μεγάλη σπείρα και ο μικρός συνοδός της, ο NGC 5195, του οποίου η βαρύτητα βοηθά να διαμορφωθούν οι βραχίονές της. Το 1845 έγινε ο πρώτος γαλαξίας στον οποίο παρατηρήθηκαν σπειροειδείς βραχίονες."],
 ["M52","m[ _-]?52",23.403,61.58,5000,"Open Cluster M52","Ανοιχτό Σμήνος M52","Cassiopeia","Κασσιόπη"],
 ["M53","m[ _-]?53",13.215,18.17,58000,"Globular Cluster M53","Σφαιρωτό Σμήνος M53","Coma Berenices","Κόμη της Βερενίκης"],
 ["M54","m[ _-]?54",18.918,-30.48,87400,"Globular Cluster M54","Σφαιρωτό Σμήνος M54","Sagittarius","Τοξότης"],
 ["M55","m[ _-]?55",19.667,-30.97,17600,"Globular Cluster M55","Σφαιρωτό Σμήνος M55","Sagittarius","Τοξότης"],
 ["M56","m[ _-]?56",19.277,30.18,32900,"Globular Cluster M56","Σφαιρωτό Σμήνος M56","Lyra","Λύρα"],
 ["M57","m[ _-]?57|ring neb",18.893,33.03,2300,"Ring Nebula","Δακτυλιοειδές Νεφέλωμα","Lyra","Λύρα",
  "A ring of gas about one light year across, blown off by a dying star. The white dwarf left in the middle makes the gas glow. It looks like a tiny smoke ring and shows what may happen to our Sun one day.",
  "Ένας δακτύλιος αερίου με διάμετρο περίπου ένα έτος φωτός, που εκτόξευσε ένα ετοιμοθάνατο άστρο. Ο λευκός νάνος που απέμεινε στο κέντρο κάνει το αέριο να λάμπει. Μοιάζει με μικρό δαχτυλίδι καπνού και δείχνει τι ίσως συμβεί κάποτε στον Ήλιο μας."],
 ["M58","m[ _-]?58",12.628,11.82,62e6,"Barred Spiral Galaxy M58","Ραβδωτός Σπειροειδής Γαλαξίας M58","Virgo","Παρθένος"],
 ["M59","m[ _-]?59",12.7,11.65,60e6,"Elliptical Galaxy M59","Ελλειπτικός Γαλαξίας M59","Virgo","Παρθένος"],
 ["M60","m[ _-]?60",12.728,11.55,55e6,"Elliptical Galaxy M60","Ελλειπτικός Γαλαξίας M60","Virgo","Παρθένος"],
 ["M61","m[ _-]?61",12.365,4.47,525e5,"Spiral Galaxy M61","Σπειροειδής Γαλαξίας M61","Virgo","Παρθένος"],
 ["M62","m[ _-]?62",17.02,-30.12,22200,"Globular Cluster M62","Σφαιρωτό Σμήνος M62","Ophiuchus","Οφιούχος"],
 ["M63","m[ _-]?63|sunflower",13.263,42.03,29e6,"Sunflower Galaxy","Γαλαξίας του Ηλιοτρόπιου","Canes Venatici","Θηρευτικοί Κύνες"],
 ["M64","m[ _-]?64|black eye",12.945,21.68,17e6,"Black Eye Galaxy","Γαλαξίας του Μαύρου Ματιού","Coma Berenices","Κόμη της Βερενίκης"],
 ["M65","m[ _-]?65",11.315,13.1,35e6,"Spiral Galaxy M65","Σπειροειδής Γαλαξίας M65","Leo","Λέων"],
 ["M66","m[ _-]?66",11.338,12.98,31e6,"Spiral Galaxy M66","Σπειροειδής Γαλαξίας M66","Leo","Λέων"],
 ["M67","m[ _-]?67",8.855,11.8,2700,"Open Cluster M67","Ανοιχτό Σμήνος M67","Cancer","Καρκίνος"],
 ["M68","m[ _-]?68",12.658,-26.75,33600,"Globular Cluster M68","Σφαιρωτό Σμήνος M68","Hydra","Ύδρα"],
 ["M69","m[ _-]?69",18.523,-32.35,29700,"Globular Cluster M69","Σφαιρωτό Σμήνος M69","Sagittarius","Τοξότης"],
 ["M70","m[ _-]?70",18.72,-32.3,29300,"Globular Cluster M70","Σφαιρωτό Σμήνος M70","Sagittarius","Τοξότης"],
 ["M71","m[ _-]?71",19.897,18.78,13000,"Globular Cluster M71","Σφαιρωτό Σμήνος M71","Sagitta","Οιστός"],
 ["M72","m[ _-]?72",20.892,-12.53,55400,"Globular Cluster M72","Σφαιρωτό Σμήνος M72","Aquarius","Υδροχόος"],
 ["M73","m[ _-]?73",20.982,-12.63,2500,"Star Group M73","Ομάδα Άστρων M73","Aquarius","Υδροχόος"],
 ["M74","m[ _-]?74|phantom",1.612,15.78,32e6,"Phantom Galaxy","Γαλαξίας Φάντασμα","Pisces","Ιχθύες"],
 ["M75","m[ _-]?75",20.102,-21.92,67500,"Globular Cluster M75","Σφαιρωτό Σμήνος M75","Sagittarius","Τοξότης"],
 ["M76","m[ _-]?76|little dumbbell",1.705,51.58,2500,"Little Dumbbell Nebula","Μικρό Νεφέλωμα του Αλτήρα","Perseus","Περσέας"],
 ["M77","m[ _-]?77",2.712,-0.02,47e6,"Barred Spiral Galaxy M77","Ραβδωτός Σπειροειδής Γαλαξίας M77","Cetus","Κήτος"],
 ["M78","m[ _-]?78",5.78,0.02,1350,"Casper the Friendly Ghost Nebula","Νεφέλωμα του Κάσπερ, του φιλικού φαντάσματος","Orion","Ωρίων",
  "The brightest reflection nebula of its kind in the sky: it makes no light of its own but reflects the light of young blue stars, like fog around a streetlamp. It belongs to the huge Orion cloud complex.",
  "Το λαμπρότερο διάχυτο ανακλαστικό νεφέλωμα του ουρανού: δεν παράγει δικό του φως, αλλά αντανακλά το φως νεαρών γαλάζιων άστρων, όπως η ομίχλη γύρω από μια λάμπα του δρόμου. Ανήκει στο τεράστιο σύμπλεγμα νεφών του Ωρίωνα."],
 ["M79","m[ _-]?79",5.403,-24.52,41000,"Globular Cluster M79","Σφαιρωτό Σμήνος M79","Lepus","Λαγωός"],
 ["M80","m[ _-]?80",16.283,-22.98,32600,"Globular Cluster M80","Σφαιρωτό Σμήνος M80","Scorpius","Σκορπιός"],
 ["M81","m[ _-]?81|bode",9.927,69.07,118e5,"Bode's Galaxy","Γαλαξίας του Bode","Ursa Major","Μεγάλη Άρκτος",
  "A bright spiral galaxy found by Johann Bode in 1774, with a black hole of about 70 million Suns at its centre. It has a close neighbour, the Cigar Galaxy M82, and their gravity has stirred up a burst of new stars there.",
  "Ένας λαμπρός σπειροειδής γαλαξίας που βρήκε ο Johann Bode το 1774, με μια μαύρη τρύπα περίπου 70 εκατομμυρίων ηλιακών μαζών στο κέντρο του. Έχει κοντινό γείτονα τον Γαλαξία του Πούρου, M82, και η μεταξύ τους βαρύτητα προκάλεσε εκεί έκρηξη γέννησης άστρων."],
 ["M82","m[ _-]?82|cigar",9.932,69.68,12e6,"Cigar Galaxy","Γαλαξίας του Πούρου","Ursa Major","Μεγάλη Άρκτος"],
 ["M83","m[ _-]?83|southern pinwheel",13.617,-29.87,15e6,"Southern Pinwheel Galaxy","Νότιος Γαλαξίας του Ανεμόμυλου","Hydra","Ύδρα"],
 ["M84","m[ _-]?84",12.418,12.88,60e6,"Lenticular Galaxy M84","Φακοειδής Γαλαξίας M84","Virgo","Παρθένος"],
 ["M85","m[ _-]?85",12.423,18.18,60e6,"Lenticular Galaxy M85","Φακοειδής Γαλαξίας M85","Coma Berenices","Κόμη της Βερενίκης"],
 ["M86","m[ _-]?86",12.437,12.95,52e6,"Lenticular Galaxy M86","Φακοειδής Γαλαξίας M86","Virgo","Παρθένος"],
 ["M87","m[ _-]?87",12.513,12.38,535e5,"Virgo A Galaxy","Γαλαξίας Παρθένος Α","Virgo","Παρθένος"],
 ["M88","m[ _-]?88",12.533,14.42,47e6,"Spiral Galaxy M88","Σπειροειδής Γαλαξίας M88","Coma Berenices","Κόμη της Βερενίκης"],
 ["M89","m[ _-]?89",12.595,12.55,50e6,"Elliptical Galaxy M89","Ελλειπτικός Γαλαξίας M89","Virgo","Παρθένος"],
 ["M90","m[ _-]?90",12.613,13.17,587e5,"Spiral Galaxy M90","Σπειροειδής Γαλαξίας M90","Virgo","Παρθένος"],
 ["M91","m[ _-]?91",12.59,14.5,63e6,"Barred Spiral Galaxy M91","Ραβδωτός Σπειροειδής Γαλαξίας M91","Coma Berenices","Κόμη της Βερενίκης"],
 ["M92","m[ _-]?92",17.285,43.13,26700,"Globular Cluster M92","Σφαιρωτό Σμήνος M92","Hercules","Ηρακλής"],
 ["M93","m[ _-]?93",7.742,-23.85,3600,"Open Cluster M93","Ανοιχτό Σμήνος M93","Puppis","Πρύμνη"],
 ["M94","m[ _-]?94",12.848,41.12,16e6,"Spiral Galaxy M94","Σπειροειδής Γαλαξίας M94","Canes Venatici","Θηρευτικοί Κύνες"],
 ["M95","m[ _-]?95",10.733,11.7,33e6,"Barred Spiral Galaxy M95","Ραβδωτός Σπειροειδής Γαλαξίας M95","Leo","Λέων"],
 ["M96","m[ _-]?96",10.78,11.82,31e6,"Spiral Galaxy M96","Σπειροειδής Γαλαξίας M96","Leo","Λέων"],
 ["M97","m[ _-]?97|owl",11.247,55.02,2030,"Owl Nebula","Νεφέλωμα της Κουκουβάγιας","Ursa Major","Μεγάλη Άρκτος"],
 ["M98","m[ _-]?98",12.23,14.9,444e5,"Spiral Galaxy M98","Σπειροειδής Γαλαξίας M98","Coma Berenices","Κόμη της Βερενίκης"],
 ["M99","m[ _-]?99",12.313,14.42,50e6,"Spiral Galaxy M99","Σπειροειδής Γαλαξίας M99","Coma Berenices","Κόμη της Βερενίκης"],
 ["M100","m[ _-]?100",12.382,15.82,55e6,"Spiral Galaxy M100","Σπειροειδής Γαλαξίας M100","Coma Berenices","Κόμη της Βερενίκης"],
 ["M101","m[ _-]?101|pinwheel",14.053,54.35,21e6,"Pinwheel Galaxy","Γαλαξίας του Ανεμόμυλου","Ursa Major","Μεγάλη Άρκτος",
  "A huge spiral galaxy seen face on, much wider than our Milky Way. Its arms are full of pink star forming regions. In 2023 a supernova, SN 2023ixf, exploded in it and could be seen with small telescopes.",
  "Ένας τεράστιος σπειροειδής γαλαξίας που τον βλέπουμε κατά μέτωπο, πολύ πιο πλατύς από τον δικό μας. Οι βραχίονές του είναι γεμάτοι ροζ περιοχές γέννησης άστρων. Το 2023 εξερράγη μέσα του ένας υπερκαινοφανής, ο SN 2023ixf, ορατός με μικρά τηλεσκόπια."],
 ["M102","m[ _-]?102|spindle",15.108,55.77,50e6,"Spindle Galaxy","Γαλαξίας της Ατράκτου","Draco","Δράκων"],
 ["M103","m[ _-]?103",1.553,60.65,8500,"Open Cluster M103","Ανοιχτό Σμήνος M103","Cassiopeia","Κασσιόπη"],
 ["M104","m[ _-]?104|sombrero",12.667,-11.62,31e6,"Sombrero Galaxy","Γαλαξίας του Σομπρέρο","Virgo","Παρθένος",
  "A galaxy seen almost edge on, with a bright bulging centre and a dark lane of dust that make it look like a Mexican hat. At its heart sits a black hole of about a billion Suns.",
  "Ένας γαλαξίας που τον βλέπουμε σχεδόν από το πλάι, με φωτεινό φουσκωτό κέντρο και σκοτεινή λωρίδα σκόνης που τον κάνουν να μοιάζει με μεξικάνικο καπέλο. Στην καρδιά του βρίσκεται μια μαύρη τρύπα περίπου ενός δισεκατομμυρίου ηλιακών μαζών."],
 ["M105","m[ _-]?105",10.797,12.58,32e6,"Elliptical Galaxy M105","Ελλειπτικός Γαλαξίας M105","Leo","Λέων"],
 ["M106","m[ _-]?106",12.317,47.3,237e5,"Spiral Galaxy M106","Σπειροειδής Γαλαξίας M106","Canes Venatici","Θηρευτικοί Κύνες"],
 ["M107","m[ _-]?107",16.542,-13.05,20900,"Globular Cluster M107","Σφαιρωτό Σμήνος M107","Ophiuchus","Οφιούχος"],
 ["M108","m[ _-]?108|surfboard",11.192,55.67,46e6,"Surfboard Galaxy","Γαλαξίας της Σανίδας του Σερφ","Ursa Major","Μεγάλη Άρκτος"],
 ["M109","m[ _-]?109",11.96,53.37,835e5,"Barred Spiral Galaxy M109","Ραβδωτός Σπειροειδής Γαλαξίας M109","Ursa Major","Μεγάλη Άρκτος"],
 ["M110","m[ _-]?110",0.673,41.68,269e4,"Dwarf Galaxy M110","Νάνος Γαλαξίας M110","Andromeda","Ανδρομέδα"],
 ["NGC 7000","ngc[ _-]?7000|north america",20.988,44.33,2600,"North America Nebula","Νεφέλωμα της Βόρειας Αμερικής","Cygnus","Κύκνος"],
 ["Sirius","sirius",6.752,-16.72,8.6,"Sirius","Σείριος","Canis Major","Μεγάλος Κύων",
  "Sirius is the brightest star in the night sky, almost twice as bright as the next one, Canopus. It is also called the Dog Star, and a tiny white dwarf, Sirius B, orbits it.",
  "Ο Σείριος είναι το λαμπρότερο άστρο του νυχτερινού ουρανού, σχεδόν διπλάσια λαμπρό από το επόμενο, τον Κάνωπο. Λέγεται και Άστρο του Κυνός, και γύρω του περιφέρεται ένας μικροσκοπικός λευκός νάνος, ο Σείριος Β."],
 ["Polaris","polaris|north star",2.53,89.26,433,"Polaris, the North Star","Πολικός Αστέρας","Ursa Minor","Μικρή Άρκτος",
  "Polaris is our North Star. It sits almost exactly above Earth's North Pole, so as the Earth turns, the whole sky seems to spin around it while Polaris stays put. Find it and you have found north, and its height above the horizon is close to your latitude. It is not the brightest star, only the most useful one.",
  "Ο Πολικός είναι το άστρο του Βορρά. Βρίσκεται σχεδόν ακριβώς πάνω από τον Βόρειο Πόλο της Γης, έτσι καθώς η Γη γυρίζει, όλος ο ουρανός μοιάζει να περιστρέφεται γύρω του ενώ εκείνος μένει ακίνητος. Αν τον βρεις, έχεις βρει τον βορρά, και το ύψος του πάνω από τον ορίζοντα είναι περίπου ίσο με το γεωγραφικό σου πλάτος. Δεν είναι το λαμπρότερο άστρο, αλλά το πιο χρήσιμο."],
 ["Lyra","lyra|vega",18.85,36,null,"Constellation Lyra","Αστερισμός Λύρα","Lyra","Λύρα",
  "Lyra is a small constellation that stands for the harp of Orpheus. Its star Vega is the fifth brightest in the night sky and one corner of the Summer Triangle. The Ring Nebula, M57, also lives here.",
  "Η Λύρα είναι ένας μικρός αστερισμός που συμβολίζει τη λύρα του Ορφέα. Το άστρο της, ο Βέγας, είναι το πέμπτο λαμπρότερο του νυχτερινού ουρανού και μία από τις κορυφές του Θερινού Τριγώνου. Εδώ βρίσκεται και το Δακτυλιοειδές Νεφέλωμα, M57."],   // null distance: a constellation or asterism has no single distance
 ["Cr 399","brocchi|coathanger|collinder[ _-]?399",19.43,20.18,null,"Brocchi's Cluster (Coathanger)","Σμήνος του Brocchi (Κρεμάστρα)","Vulpecula","Αλώπηξ",
  "It looks like a coat hanger flipped upside down: a straight row of six stars for the bar and four more for the hook. It is not a real cluster, since its stars lie at very different distances and only line up from our point of view. Binoculars show it well.",
  "Μοιάζει με αναποδογυρισμένη κρεμάστρα: έξι άστρα σε ευθεία γραμμή για τη βάση και άλλα τέσσερα για τον γάντζο. Δεν είναι πραγματικό σμήνος, γιατί τα άστρα του βρίσκονται σε πολύ διαφορετικές αποστάσεις και απλώς ευθυγραμμίζονται από τη δική μας οπτική. Φαίνεται όμορφα με κιάλια."]
].map(c=>({code:c[0],cre:new RegExp("(^|[^a-z0-9])"+c[0].replace(" ","[ _-]?")+"(?![0-9])","i"),re:new RegExp("(^|[^a-z0-9])("+c[1]+")(?![0-9])","i"),ra:c[2],dec:c[3],ly:c[4],name:{en:c[5],el:c[6]},con:{en:c[7],el:c[8]},fact:c[9]&&{en:c[9],el:c[10]}}));

/* The Sun, Moon, planets and comets move across the sky, so they get facts instead of a fixed position:
   [file name pattern, English name, Greek name, [[label from GT, English value, Greek value], ...], English fact, Greek fact] */
const SOLAR=[
 ["sun","Sun","Ήλιος",[["g_size","1,392,700 km","1.392.700 km"],["g_earth","149.6 million km","149,6 εκατ. km"],["g_temp","about 5,500 °C at the surface","περίπου 5.500 °C στην επιφάνεια"]],"Its light takes about 8 minutes and 20 seconds to reach the camera. Never point a telescope at it without a proper solar filter. It is a star about 4.6 billion years old and holds 99.8% of all the mass in the solar system; about 1.3 million Earths would fit inside it. In its core, at around 15 million °C, hydrogen fuses into helium and releases the energy that lights every planet. The dark sunspots are areas where strong magnetic fields make the surface cooler than its surroundings.","Το φως του κάνει περίπου 8 λεπτά και 20 δευτερόλεπτα να φτάσει στην κάμερα. Ποτέ μη στρέφεις τηλεσκόπιο σε αυτόν χωρίς κατάλληλο ηλιακό φίλτρο. Είναι ένα άστρο ηλικίας περίπου 4,6 δισεκατομμυρίων ετών και συγκεντρώνει το 99,8% όλης της μάζας του ηλιακού συστήματος· μέσα του θα χωρούσαν περίπου 1,3 εκατομμύρια Γαίες. Στον πυρήνα του, στους 15 εκατομμύρια °C περίπου, το υδρογόνο συντήκεται σε ήλιο και απελευθερώνει την ενέργεια που φωτίζει όλους τους πλανήτες. Οι σκοτεινές ηλιακές κηλίδες είναι περιοχές όπου ισχυρά μαγνητικά πεδία κάνουν την επιφάνεια ψυχρότερη από το περιβάλλον της."],
 ["mercury","Mercury","Ερμής",[["g_size","4,879 km","4.879 km"],["g_sun","57.9 million km","57,9 εκατ. km"],["g_year","88 days","88 ημέρες"],["g_moons","0","0"],["g_temp","−180 to 430 °C","από −180 έως 430 °C"]],"The smallest planet and the closest to the Sun. It never strays far from the Sun in our sky, so it is only seen low in twilight. With almost no atmosphere to hold the heat, it swings from scorching days to freezing nights. Its surface is covered in craters and looks a lot like our Moon, while a huge iron core fills most of its inside. From one sunrise to the next takes 176 Earth days, twice as long as its year. Like the Moon, it shows phases through a telescope.","Ο μικρότερος πλανήτης και ο πλησιέστερος στον Ήλιο. Δεν απομακρύνεται ποτέ πολύ από τον Ήλιο στον ουρανό μας, γι' αυτό φαίνεται μόνο χαμηλά στο λυκόφως. Χωρίς σχεδόν καθόλου ατμόσφαιρα να κρατήσει τη θερμότητα, περνά από καυτές μέρες σε παγωμένες νύχτες. Η επιφάνειά του είναι γεμάτη κρατήρες και θυμίζει πολύ τη Σελήνη, ενώ ένας τεράστιος σιδερένιος πυρήνας καταλαμβάνει το μεγαλύτερο μέρος του εσωτερικού του. Από τη μια ανατολή του Ήλιου ως την επόμενη περνούν 176 γήινες μέρες, διπλάσιος χρόνος από το έτος του. Όπως η Σελήνη, δείχνει φάσεις στο τηλεσκόπιο."],
 ["venus","Venus","Αφροδίτη",[["g_size","12,104 km","12.104 km"],["g_sun","108.2 million km","108,2 εκατ. km"],["g_year","225 days","225 ημέρες"],["g_moons","0","0"],["g_temp","about 465 °C","περίπου 465 °C"]],"The brightest planet in our sky. A day on Venus (243 Earth days) lasts longer than its year. It is almost the same size as Earth, but its thick carbon dioxide atmosphere traps heat so well that it is the hottest planet, hot enough to melt lead. The air pressure on the ground is about 90 times ours, and clouds of sulphuric acid hide the surface completely. It also spins backwards, so there the Sun rises in the west. A small telescope shows its phases.","Ο λαμπρότερος πλανήτης του ουρανού μας. Μια μέρα στην Αφροδίτη (243 γήινες μέρες) διαρκεί περισσότερο από το έτος της. Έχει σχεδόν το μέγεθος της Γης, αλλά η πυκνή ατμόσφαιρα από διοξείδιο του άνθρακα παγιδεύει τη θερμότητα τόσο καλά που είναι ο θερμότερος πλανήτης, αρκετά καυτός για να λιώσει ο μόλυβδος. Η πίεση στο έδαφος είναι περίπου 90 φορές η δική μας και σύννεφα θειικού οξέος κρύβουν εντελώς την επιφάνεια. Περιστρέφεται και ανάποδα, έτσι εκεί ο Ήλιος ανατέλλει από τη δύση. Με ένα μικρό τηλεσκόπιο φαίνονται οι φάσεις της."],
 ["mineral moon","Mineral Moon","Ορυκτολογική Σελήνη",[["g_size","3,474 km","3.474 km"],["g_earth","384,400 km","384.400 km"]],"The colours are real but boosted: blue areas are rich in titanium, orange and brown areas are richer in iron and poorer in titanium. The effect comes from raising the colour saturation of an ordinary photo, which brings out small differences that the eye cannot see. These colours act like a geological map, showing where lavas of different composition flowed.","Τα χρώματα είναι πραγματικά αλλά ενισχυμένα: οι μπλε περιοχές είναι πλούσιες σε τιτάνιο, οι πορτοκαλί και καφέ πιο πλούσιες σε σίδηρο και φτωχότερες σε τιτάνιο. Το αποτέλεσμα προκύπτει αυξάνοντας τον κορεσμό των χρωμάτων μιας κανονικής φωτογραφίας, ώστε να φανούν μικρές διαφορές που το μάτι δεν διακρίνει. Τα χρώματα λειτουργούν σαν γεωλογικός χάρτης και δείχνουν πού κύλησαν λάβες διαφορετικής σύστασης."],
 ["plato","Plato Crater","Κρατήρας Πλάτων",[["g_size","101 km","101 km"],["g_where","Moon, north edge of Mare Imbrium","Σελήνη, βόρεια άκρη της Θάλασσας των Βροχών"]],"Its floor was flooded by lava billions of years ago, which is why it looks so dark and smooth. Its rim rises about 2 km above the floor and throws long, sharp shadows when the Sun is low there. The tiny craterlets on the floor are a classic test of a telescope and of how steady the air is.","Ο πυθμένας του πλημμύρισε από λάβα πριν από δισεκατομμύρια χρόνια, γι' αυτό φαίνεται τόσο σκούρος και λείος. Το χείλος του υψώνεται περίπου 2 km πάνω από τον πυθμένα και ρίχνει μακριές, έντονες σκιές όταν ο Ήλιος είναι χαμηλά εκεί. Οι μικροσκοπικοί κρατήρες στον πυθμένα είναι κλασική δοκιμή για ένα τηλεσκόπιο και για τη σταθερότητα της ατμόσφαιρας."],
 ["moon|lunar","Moon","Σελήνη",[["g_size","3,474 km","3.474 km"],["g_earth","384,400 km","384.400 km"],["g_orbit","27.3 days","27,3 ημέρες"]],"Its light takes about 1.3 seconds to reach the camera. It always shows us the same face. It most likely formed about 4.5 billion years ago from the debris of a huge collision with the young Earth. The dark areas, called seas, are old plains of solidified lava, and the bright rugged ones are highlands full of craters. It moves about 3.8 cm farther from us every year. Twelve people walked on it between 1969 and 1972.","Το φως της κάνει περίπου 1,3 δευτερόλεπτα να φτάσει στην κάμερα. Μας δείχνει πάντα την ίδια πλευρά της. Πιθανότατα σχηματίστηκε πριν από περίπου 4,5 δισεκατομμύρια χρόνια από τα θραύσματα μιας τεράστιας σύγκρουσης με τη νεαρή Γη. Οι σκοτεινές περιοχές, οι λεγόμενες θάλασσες, είναι παλιές πεδιάδες στερεοποιημένης λάβας, και οι φωτεινές, ανώμαλες περιοχές είναι υψίπεδα γεμάτα κρατήρες. Απομακρύνεται από εμάς περίπου 3,8 cm κάθε χρόνο. Δώδεκα άνθρωποι περπάτησαν πάνω της από το 1969 ως το 1972."],
 ["mars","Mars","Άρης",[["g_size","6,779 km","6.779 km"],["g_sun","227.9 million km","227,9 εκατ. km"],["g_year","687 days","687 ημέρες"],["g_moons","2 (Phobos, Deimos)","2 (Φόβος, Δείμος)"],["g_temp","about −60 °C on average","περίπου −60 °C κατά μέσο όρο"]],"Home to Olympus Mons, the tallest volcano in the solar system, about 22 km high. Its red colour comes from iron oxide, essentially rust, in the soil. A day lasts 24 hours and 37 minutes, and the tilted axis gives it seasons much like ours. It has white polar caps of water ice and frozen carbon dioxide, a huge canyon system called Valles Marineris, and dry river beds and lake deposits showing that liquid water once flowed there. Valles Marineris dwarfs the Grand Canyon: it is about 4,000 km long, up to 200 km wide and 7 km deep, against 446 km, 29 km and about 1.8 km. That makes it roughly 9 times longer, 7 times wider and 4 times deeper. It is best seen at opposition, roughly every 26 months; the next one is in February 2027.","Εδώ βρίσκεται το Όλυμπος Μονς, το ψηλότερο ηφαίστειο του ηλιακού συστήματος, ύψους περίπου 22 km. Το κόκκινο χρώμα του οφείλεται στο οξείδιο του σιδήρου, ουσιαστικά σκουριά, στο έδαφος. Η μέρα του διαρκεί 24 ώρες και 37 λεπτά και η κλίση του άξονά του του δίνει εποχές όπως οι δικές μας. Έχει λευκούς πολικούς πάγους από νερό και παγωμένο διοξείδιο του άνθρακα, ένα τεράστιο σύστημα φαραγγιών, τις Valles Marineris, και ξερές κοίτες ποταμών και ιζήματα λιμνών που δείχνουν ότι κάποτε έρεε εκεί υγρό νερό. Οι Valles Marineris κάνουν το Γκραντ Κάνιον να μοιάζει μικρό: έχουν μήκος περίπου 4.000 km, πλάτος ως 200 km και βάθος ως 7 km, έναντι 446 km, 29 km και περίπου 1,8 km. Δηλαδή είναι περίπου 9 φορές μακρύτερες, 7 φορές φαρδύτερες και 4 φορές βαθύτερες. Φαίνεται καλύτερα στην αντίθεση, περίπου κάθε 26 μήνες· η επόμενη είναι τον Φεβρουάριο του 2027."],
 ["jupiter","Jupiter","Δίας",[["g_size","139,820 km","139.820 km"],["g_sun","778.5 million km","778,5 εκατ. km"],["g_year","11.9 years","11,9 έτη"],["g_moons","over 90","πάνω από 90"],["g_temp","about −110 °C at the cloud tops","περίπου −110 °C στις κορυφές των νεφών"]],"The largest planet: more than 1,300 Earths would fit inside it. The Great Red Spot is a storm wider than Earth. It is a gas giant made mostly of hydrogen and helium, with about two and a half times the mass of all the other planets put together. It spins so fast that a day lasts under 10 hours, which stretches its clouds into light zones and dark belts and flattens it slightly at the poles. A small telescope shows its four large moons, Io, Europa, Ganymede and Callisto, changing position from night to night. Ganymede is bigger than Mercury, and Europa hides an ocean under its ice.","Ο μεγαλύτερος πλανήτης: χωρούν μέσα του πάνω από 1.300 Γαίες. Η Μεγάλη Ερυθρά Κηλίδα είναι μια καταιγίδα φαρδύτερη από τη Γη. Είναι ένας αέριος γίγαντας από υδρογόνο και ήλιο κυρίως, με περίπου δυόμισι φορές τη μάζα όλων των άλλων πλανητών μαζί. Περιστρέφεται τόσο γρήγορα που η μέρα του διαρκεί λιγότερο από 10 ώρες, κάτι που απλώνει τα σύννεφά του σε φωτεινές ζώνες και σκοτεινές λωρίδες και τον πεπλατύνει λίγο στους πόλους. Με ένα μικρό τηλεσκόπιο φαίνονται οι τέσσερις μεγάλοι δορυφόροι του, η Ιώ, η Ευρώπη, ο Γανυμήδης και η Καλλιστώ, να αλλάζουν θέση από νύχτα σε νύχτα. Ο Γανυμήδης είναι μεγαλύτερος από τον Ερμή και η Ευρώπη κρύβει έναν ωκεανό κάτω από τον πάγο της."],
 ["saturn","Saturn","Κρόνος",[["g_size","116,460 km","116.460 km"],["g_sun","1.43 billion km","1,43 δισ. km"],["g_year","29.4 years","29,4 έτη"],["g_moons","over 270","πάνω από 270"],["g_temp","about −140 °C at the cloud tops","περίπου −140 °C στις κορυφές των νεφών"]],"Its rings are about 280,000 km across, yet mostly only tens of metres thick. Saturn is less dense than water. The rings are made of countless pieces of almost pure water ice, from tiny grains to chunks as big as a house, and the dark gap in them is called the Cassini Division. A day lasts only about 10 and a half hours. Its largest moon, Titan, is bigger than Mercury and has a thick atmosphere with lakes of liquid methane. At the north pole there is a strange six-sided storm. The Cassini spacecraft studied the planet from 2004 to 2017.","Οι δακτύλιοί του έχουν διάμετρο περίπου 280.000 km, αλλά πάχος συνήθως μόλις μερικές δεκάδες μέτρα. Ο Κρόνος είναι λιγότερο πυκνός από το νερό. Οι δακτύλιοι αποτελούνται από αμέτρητα κομμάτια σχεδόν καθαρού πάγου νερού, από μικροσκοπικούς κόκκους ως όγκους μεγάλους σαν σπίτι, και το σκοτεινό κενό τους λέγεται Διαίρεση Cassini. Η μέρα του διαρκεί μόνο περίπου δέκα ώρες και μισή. Ο μεγαλύτερος δορυφόρος του, ο Τιτάνας, είναι μεγαλύτερος από τον Ερμή και έχει πυκνή ατμόσφαιρα και λίμνες υγρού μεθανίου. Στον βόρειο πόλο υπάρχει μια παράξενη εξαγωνική καταιγίδα. Το διαστημόπλοιο Cassini μελέτησε τον πλανήτη από το 2004 ως το 2017."],
 ["uranus","Uranus","Ουρανός",[["g_size","50,724 km","50.724 km"],["g_sun","2.87 billion km","2,87 δισ. km"],["g_year","84 years","84 έτη"],["g_moons","over 25","πάνω από 25"],["g_temp","about −195 °C at the cloud tops","περίπου −195 °C στις κορυφές των νεφών"]],"The first planet found with a telescope, by William Herschel in 1781. It appears here as a tiny pale cyan disc because it is nearly 3 billion km from the Sun. Its light takes more than two and a half hours to reach us. In reality it is about four times wider than Earth. Its colour comes from methane in the upper atmosphere, which absorbs red light and lets blue and green tones show through. Uranus also spins on its side, tilted by about 98 degrees, so each pole gets around 42 years of sunlight followed by 42 years of darkness.","Ο πρώτος πλανήτης που ανακαλύφθηκε με τηλεσκόπιο, από τον William Herschel το 1781. Εδώ φαίνεται σαν ένας μικροσκοπικός, απαλός γαλαζοπράσινος δίσκος, επειδή απέχει σχεδόν 3 δισεκατομμύρια km από τον Ήλιο. Το φως του κάνει πάνω από δυόμισι ώρες να φτάσει σε εμάς. Στην πραγματικότητα είναι περίπου τέσσερις φορές φαρδύτερος από τη Γη. Το χρώμα του οφείλεται στο μεθάνιο της ανώτερης ατμόσφαιρας, που απορροφά το κόκκινο φως και αφήνει να φανούν οι μπλε και πράσινοι τόνοι. Ο Ουρανός περιστρέφεται ξαπλωμένος στο πλάι, με κλίση περίπου 98 μοιρών, έτσι κάθε πόλος έχει γύρω στα 42 χρόνια φως και μετά 42 χρόνια σκοτάδι."],
 ["10p|tempel","Comet 10P/Tempel","Κομήτης 10P/Tempel",[["g_size","about 10 km","περίπου 10 km"],["g_orbit","5.4 years","5,4 έτη"],["g_peri","2 August 2026","2 Αυγούστου 2026"],["g_found","1873, Wilhelm Tempel","1873, Wilhelm Tempel"]],"Also called Tempel 2. A comet is a ball of ice and dust: near the Sun the ice turns to gas and forms a glowing halo and a tail. This one is a periodic visitor that travels between the Sun and Jupiter's region. In 2026 it passed unusually close, about 0.41 times the Earth to Sun distance, and had a small outburst in mid August.","Λέγεται και Tempel 2. Ο κομήτης είναι μια μπάλα από πάγο και σκόνη: κοντά στον Ήλιο ο πάγος γίνεται αέριο και σχηματίζει μια φωτεινή άλω και ουρά. Αυτός είναι περιοδικός επισκέπτης που ταξιδεύει από τον Ήλιο ως την περιοχή του Δία. Το 2026 πέρασε ασυνήθιστα κοντά, στο 0,41 της απόστασης Γης και Ήλιου, και είχε μια μικρή έκλαμψη στα μέσα Αυγούστου."],
 ["220p|mcnaught","Comet 220P/McNaught","Κομήτης 220P/McNaught",[["g_orbit","5.5 years","5,5 έτη"],["g_peri","14 June 2026","14 Ιουνίου 2026"],["g_found","20 May 2004, Robert McNaught","20 Μαΐου 2004, Robert McNaught"]],"A small, normally faint comet discovered from Siding Spring Observatory in Australia. In 2026 it surprised everyone with two outbursts, sudden jumps in brightness as it threw out gas and dust. The second, in late July and August, made it more than a thousand times brighter, bright enough for binoculars.","Ένας μικρός, συνήθως αχνός κομήτης που ανακαλύφθηκε από το αστεροσκοπείο Siding Spring στην Αυστραλία. Το 2026 εξέπληξε τους πάντες με δύο εκλάμψεις, απότομες αυξήσεις της λαμπρότητας καθώς εκτόξευε αέριο και σκόνη. Η δεύτερη, από τα τέλη Ιουλίου ως τον Αύγουστο, τον έκανε πάνω από χίλιες φορές λαμπρότερο, ορατό με κιάλια."]
].map(c=>({re:new RegExp("(^|[^a-z0-9])("+c[0]+")(?![a-z0-9])","i"),name:{en:c[1],el:c[2]},rows:c[3],fact:{en:c[4],el:c[5]}}));

/* your own words about one photo, shown above the object's info. The key is the file name without its extension */
const NOTES={
 "M45 - Pleiades-iphone":{
  en:"I took this with my iPhone 13 from my balcony, just to showcase the Pleiades. You can clearly see the Seven Sisters in the middle of the frame.",
  el:"Την τράβηξα με το iPhone 13 από το μπαλκόνι μου, απλώς για να αναδείξω τις Πλειάδες. Οι Επτά Αδελφές φαίνονται καθαρά στη μέση του κάδρου."}
};

/* the date in a file name, day first: "Jupiter 3-6-2026" or just a year, "Mars - 2021" (not the number in "NGC 2024") */
const DAY_RE=/(?<!\d)(\d{1,2})[-._](\d{1,2})[-._]((?:19|20)\d\d)(?!\d)/,YEAR_RE=/(?<![a-z\d])(?<!(?:ngc|ic)[ _-]?)((?:19|20)\d\d)(?!\d)/i;
const shotDate=file=>{const m=file.match(DAY_RE);if(m&&+m[2]>=1&&+m[2]<=12&&+m[1]>=1&&+m[1]<=31)return new Date(Date.UTC(+m[3],m[2]-1,+m[1])).toLocaleDateString(locale(),{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
 const y=file.match(YEAR_RE);return y?y[1]:""};

/* bright stars that help you find your way on the map: [hours, degrees, English, Greek] */
const GUIDES=[[6.752,-16.72,"Sirius","Σείριος"],[5.919,7.41,"Betelgeuse","Μπετελγκέζ"],[5.278,46,"Capella","Αίγα"],[14.261,19.18,"Arcturus","Αρκτούρος"],[18.616,38.78,"Vega","Βέγας"],[19.846,8.87,"Altair","Αλτάιρ"],[20.69,45.28,"Deneb","Ντενέμπ"],[16.49,-26.43,"Antares","Αντάρης"],[10.139,11.97,"Regulus","Βασιλίσκος"],[13.42,-11.16,"Spica","Στάχυς"],[2.53,89.26,"Polaris","Πολικός"]];

const GT={
 en:{v_wall:"Mosaic",v_show:"Exhibit",g_play:"Slideshow (space)",g_pause:"Pause (space)",v_map:"Where in the sky",g_con:"Constellation",g_dist:"Distance",g_ly:"light years",g_million:"million",g_tonight:"Its height tonight from {p}",g_peak:"Highest in the dark: {a}° at {t}",g_low:"Too low to photograph during tonight's darkness",g_best:"Best time of year: {m}",g_open:"Open full screen",g_hint:"Scroll or pinch to zoom, drag to move",g_map:"Each photo sits where its object is in the real sky. Press one to see it.",g_now:"Above your horizon now",g_mw:"Milky Way",g_dark:"Dark hours",g_cmp:"Before and after",g_raw:"Raw",g_fin:"Processed",g_drag:"Move the line to compare the raw frame with the processed photo",g_shot:"Photographed: {d}",g_size:"Diameter",g_sun:"Distance from the Sun",g_earth:"Distance from Earth",g_year:"A year lasts",g_moons:"Moons",g_temp:"Temperature",g_orbit:"Orbit takes",g_found:"Discovered",g_peri:"Closest to the Sun",g_where:"Where"},
 el:{v_wall:"Ψηφιδωτό",v_show:"Έκθεση",g_play:"Αυτόματη προβολή (space)",g_pause:"Παύση (space)",v_map:"Πού στον ουρανό",g_con:"Αστερισμός",g_dist:"Απόσταση",g_ly:"έτη φωτός",g_million:"εκατ.",g_tonight:"Το ύψος του απόψε από: {p}",g_peak:"Μέγιστο ύψος στο σκοτάδι: {a}° στις {t}",g_low:"Πολύ χαμηλά για φωτογράφιση στο αποψινό σκοτάδι",g_best:"Καλύτερη εποχή: {m}",g_open:"Άνοιγμα σε πλήρη οθόνη",g_hint:"Κύλισε ή τσίμπησε για μεγέθυνση, σύρε για μετακίνηση",g_map:"Κάθε φωτογραφία βρίσκεται εκεί που είναι το αντικείμενο στον πραγματικό ουρανό. Πάτησε μία για να τη δεις.",g_now:"Πάνω από τον ορίζοντά σου τώρα",g_mw:"Γαλαξίας",g_dark:"Ώρες σκότους",g_cmp:"Πριν και μετά",g_raw:"Ακατέργαστη",g_fin:"Επεξεργασμένη",g_drag:"Μετακίνησε τη γραμμή για να συγκρίνεις την ακατέργαστη λήψη με την τελική φωτογραφία",g_shot:"Φωτογράφιση: {d}",g_size:"Διάμετρος",g_sun:"Απόσταση από τον Ήλιο",g_earth:"Απόσταση από τη Γη",g_year:"Διάρκεια έτους",g_moons:"Δορυφόροι",g_temp:"Θερμοκρασία",g_orbit:"Περίοδος περιφοράς",g_found:"Ανακάλυψη",g_peri:"Πλησιέστερα στον Ήλιο",g_where:"Θέση"}
};
/* Greek names for the album folders; an album that is not here keeps its folder name */
const ALBUMS={Comets:"Κομήτες","Deep Sky":"Βαθύς Ουρανός",Planets:"Πλανήτες",Stars:"Αστέρια"},albumName=n=>lang==="el"&&ALBUMS[n]||n;
const gt=(k,v={})=>GT[lang][k].replace(/\{(\w)\}/g,(_,x)=>v[x]);

let gview="wall",gsel="",gl=[],gcmp=false,gsweep=false;   // gcmp: the before and after view is on
/* gallery.json lists each photo as {"src": original, "thumb": small copy, "large": web copy, "w","h": size, "raw": raw frame}.
   Older lists with just the path still work: then the original is used everywhere */
const photoInfo=e=>{const f=typeof e==="string"?e:e.src,file=f.split("/").pop().replace(/\.\w+$/,""),o=CATALOG.find(c=>c.cre.test(file))||CATALOG.find(c=>c.re.test(file)),s=!o&&SOLAR.find(c=>c.re.test(file));   // the code in the file name beats a nickname: "M92 Hercules" is M92, not M13
 return{note:NOTES[file],src:encodeURI(f),thumb:encodeURI(e.thumb||f),large:encodeURI(e.large||f),r:e.w&&e.h?e.w/e.h:0,raw:e.raw?encodeURI(e.raw):"",album:f.split("/")[1]||"",obj:o,sol:s,date:shotDate(file),title:(o||s)?(o||s).name[lang]:file.replace(DAY_RE,"").replace(YEAR_RE,"").replace(/[_-]+/g," ").replace(/\b(final|compressed|siril)\b/gi,"").trim()||file}};
const far=ly=>ly>=1e6?(ly/1e6).toLocaleString(locale(),{maximumFractionDigits:1})+" "+GT[lang].g_million:ly.toLocaleString(locale());
const altAt=(o,ts)=>altOf({ra:o.ra*15*RAD,dec:o.dec*RAD},jd(ts));

/* how high the object climbs between sunset and sunrise tonight */
function nightChart(o){
 const [y,m,d]=new Date(Date.now()-8*36e5).toLocaleDateString("sv-SE",{timeZone:TZ}).split("-").map(Number),t0=dayStart(y,m-1,d);
 const sun=cross(sunAlt,-.833,t0+12*36e5,t0+36*36e5),dk=cross(sunAlt,-18,t0+12*36e5,t0+36*36e5);
 const best=new Date(Date.UTC(2025,8,21)+((o.ra*15.22)%365)*DAY).toLocaleDateString(locale(),{month:"long",timeZone:"UTC"});
 const season=`<p class="g-note">${gt("g_best",{m:best})}</p>`;
 if(!sun.down||!sun.up)return season;
 const a=sun.down,b=sun.up,W=320,H=110,X=ts=>(ts-a)/(b-a)*W,Y=h=>H-Math.max(0,h)/90*H;
 let pts=[],peak=null;
 for(let i=0;i<=96;i++){const ts=a+(b-a)*i/96,h=altAt(o,ts);pts.push(X(ts).toFixed(1)+","+Y(h).toFixed(1));if(dk.down&&dk.up&&ts>=dk.down&&ts<=dk.up&&(!peak||h>peak.h))peak={h,ts}}
 return `<h4>${gt("g_tonight",{p:esc(place())})}</h4>
 <svg class="g-chart" viewBox="0 -4 ${W} ${H+8}" role="img" aria-label="${gt("g_tonight",{p:esc(place())})}">
  ${dk.down&&dk.up?`<rect x="${X(dk.down)}" y="0" width="${X(dk.up)-X(dk.down)}" height="${H}" class="dk"/>`:""}
  ${[30,60,90].map(h=>`<line x1="0" x2="${W}" y1="${Y(h)}" y2="${Y(h)}" class="gr"/><text x="3" y="${Y(h)+11}">${h}°</text>`).join("")}
  <line x1="0" x2="${W}" y1="${H}" y2="${H}" class="hz"/><polyline points="${pts.join(" ")}" class="cv"/>
  ${peak&&peak.h>10?`<circle cx="${X(peak.ts)}" cy="${Y(peak.h)}" r="4" class="pk"/>`:""}</svg>
 <div class="g-axis"><span>${hm(a)}</span><span><i></i>${gt("g_dark")}</span><span>${hm(b)}</span></div>
 <p class="g-note"><b>${peak&&peak.h>10?gt("g_peak",{a:Math.round(peak.h),t:hm(peak.ts)}):gt("g_low")}</b></p>${season}`}

function exhibit(list){
 let i=Math.max(0,list.findIndex(p=>p.src===gsel));const p=list[i],o=p.obj,cmp=gcmp&&p.raw;gsel=p.src;
 return `<div class="g-show">
  <div class="g-stage" style="--img:url('${p.thumb.replace(/'/g,"%27")}')">
   ${cmp?`<div class="g-cmp" style="--x:50%"><img src="${p.large}" alt="${esc(p.title)}"><img class="raw" src="${p.raw}" alt="">
    <span class="g-lab l">${GT[lang].g_raw}</span><span class="g-lab r">${GT[lang].g_fin}</span><i class="line"></i>
    <span class="knob" role="slider" tabindex="0" aria-label="${GT[lang].g_drag}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg width="24" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 2 2 7l5 5M17 2l5 5-5 5"/></svg></span></div>`
   :`<button class="g-main" data-open="${i}" aria-label="${GT[lang].g_open}"><img src="${p.large}" alt="${esc(p.title)}"></button>`}
   ${list.length>1?`<span class="g-count">${i+1} / ${list.length}</span>`:""}
   ${p.raw?`<button class="g-tog" data-cmp aria-pressed="${!!cmp}">◐ ${GT[lang].g_cmp}</button>`:""}
   ${list.length>1?`<button class="g-arrow p" data-step="-1" aria-label="${t("prev")}">&#8249;</button><button class="g-arrow n" data-step="1" aria-label="${t("next")}">&#8250;</button>`:""}
  </div>
  <div class="g-info">
   <h3>${esc(p.title)}</h3>
   <p class="g-code">${o?o.code+", ":""}${esc(albumName(p.album))}</p>
   ${p.note?`<p class="g-light">${p.note[lang]}</p>`:""}
   ${p.date?`<p class="g-note">${gt("g_shot",{d:p.date})}</p>`:""}
   ${o?`<dl><div><dt>${GT[lang].g_con}</dt><dd>${o.con[lang]}</dd></div>${o.ly?`<div><dt>${GT[lang].g_dist}</dt><dd>${far(o.ly)} ${GT[lang].g_ly}</dd></div>`:""}</dl>
   ${o.fact?`<p class="g-light">${o.fact[lang]}</p>`:""}${nightChart(o)}`:""}
   ${p.sol?`<dl>${p.sol.rows.map(r=>`<div><dt>${GT[lang][r[0]]}</dt><dd>${r[lang==="el"?2:1]}</dd></div>`).join("")}</dl><p class="g-light">${p.sol.fact[lang]}</p>`:""}
   <button class="btn" data-open="${i}">${GT[lang].g_open}</button>
  </div>
 </div>
 ${list.length>1?`<div class="g-strip">${list.map(x=>`<button class="g-thumb${x.src===gsel?" on":""}" data-pick="${x.src}" aria-label="${esc(x.title)}"><img loading="lazy" decoding="async" src="${x.thumb}" alt=""><span>${esc(x.title)}</span></button>`).join("")}</div>`:""}`}

/* Mosaic: every photo at its own shape, in rows of equal height that fill the width (like a photo wall).
   Each tile grows in proportion to its width/height, so a row always ends exactly at the edge */
function wall(list){
 return `<div class="g-wall">${list.map((p,i)=>`<button class="g-tile" data-pick="${p.src}" style="--r:${(p.r||1.5).toFixed(3)};--d:${Math.min(i,10)*30}ms" aria-label="${esc(p.title)}">
  <img loading="lazy" decoding="async" src="${p.thumb}" alt=""${p.r?"":` data-measure`}>
  <span class="g-cap"><b>${esc(p.title)}</b><small>${[p.obj&&p.obj.code,albumName(p.album),p.date].filter(Boolean).map(esc).join(" · ")}</small></span></button>`).join("")}<i class="g-fill"></i></div>`}

let swiped=false;
function galStep(k){const i=gl.findIndex(p=>p.src===gsel);gsel=gl[(i+k+gl.length)%gl.length].src;renderGallery();const im=document.querySelector(".g-main img");if(im)glide(im,k*36,0,320,true)}
/* from the mosaic to the exhibit: a copy of the pressed photo flies from its tile to its place on the stage */
function flyPhoto(src,a){
 const im=document.querySelector(".g-main img");if(!im||calm())return;
 const b=im.getBoundingClientRect(),q=a.width/a.height,w=Math.min(b.width,b.height*q),h=w/q,x=b.left+(b.width-w)/2,y=b.top+(b.height-h)/2,c=new Image();
 c.src=src;c.alt="";c.className="g-fly";c.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;document.body.append(c);im.style.visibility="hidden";im.style.animation="none";
 c.animate([{transform:`translate(${a.left-x}px,${a.top-y}px) scale(${a.width/w})`},{transform:"none"}],{duration:420,easing:"cubic-bezier(.16,1,.3,1)"}).finished.catch(()=>{}).then(()=>{im.style.visibility="";c.remove()})}
/* after picking a photo in the mosaic or the map, bring the big photo into view */
function galTop(now){const r=document.getElementById("albums").getBoundingClientRect(),nav=parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav"))||68;
 if(r.top<nav||r.top>innerHeight*.4)scrollTo({top:scrollY+r.top-nav-14,behavior:now||calm()?"instant":"smooth"})}
/* arrow keys change the photo while the Exhibit is on screen (and full screen is closed) */
addEventListener("keydown",e=>{if(e.defaultPrevented||gview!=="show"||lightbox.classList.contains("on")||e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||document.querySelector(".modal.on"))return;
 const k={ArrowLeft:-1,ArrowRight:1}[e.key],r=document.getElementById("photos").getBoundingClientRect();
 if(k&&gl.length>1&&r.top<innerHeight*.6&&r.bottom>innerHeight*.4){e.preventDefault();galStep(k)}});

function renderGallery(){
 const names=Object.keys(gal),A=document.getElementById("albums"),V=document.getElementById("gviews"),P=document.getElementById("photos");
 /* everything below is rebuilt: remember which button has the keyboard and give it back at the end */
 const had=document.activeElement,key=[A,V,P].some(x=>x.contains(had))&&["data-a","data-v","data-pick","data-step","data-open","data-cmp"].find(k=>had.hasAttribute(k)),val=key&&had.getAttribute(key);
 if(!names.length){A.innerHTML=V.innerHTML="";P.innerHTML=galState==="fail"?failBox("gal_err","loadGal"):galState?`<p class="sub">${t("gal_empty")}</p>`:"";return}
 if(cur&&!gal[cur])cur="";
 const total=names.reduce((a,n)=>a+gal[n].length,0);
 A.innerHTML=[""].concat(names).map(n=>`<button class="btn ${n===cur?"":"ghost"}" data-a="${esc(n)}" aria-pressed="${n===cur}">${esc(n?albumName(n):t("all"))}<span class="g-n">${n?gal[n].length:total}</span></button>`).join("");
 V.innerHTML=["wall","show","map"].map(v=>`<button data-v="${v}" aria-pressed="${v===gview}">${GT[lang]["v_"+v]}</button>`).join("");
 const list=(cur?[cur]:names).flatMap(n=>gal[n]).map(photoInfo);gl=list;
 const was=P.querySelector(".g-strip")?.scrollLeft;
 P.innerHTML=gview==="map"?skyChart(list):gview==="wall"?wall(list):exhibit(list);
 P.querySelectorAll("img[data-measure]").forEach(im=>im.onload=()=>im.parentNode.style.setProperty("--r",(im.naturalWidth/im.naturalHeight).toFixed(3)));
 const wrap=P.querySelector(".g-mapwrap");if(wrap)wireMap(wrap);
 A.querySelectorAll("button").forEach(b=>b.onclick=()=>{cur=b.dataset.a;renderGallery()});
 V.querySelectorAll("button").forEach(b=>b.onclick=()=>{gview=b.dataset.v;renderGallery()});
 P.querySelectorAll("[data-pick]").forEach(b=>{const go=()=>{const jump=gview!=="show",tile=gview==="wall"&&b.querySelector("img"),from=tile&&b.getBoundingClientRect();gsel=b.dataset.pick;gview="show";renderGallery();if(jump){P.querySelector("[data-open]").focus({preventScroll:true});galTop(tile);if(tile)flyPhoto(tile.src,from)}};b.onclick=go;b.onkeydown=e=>{if(b.tagName!=="BUTTON"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go()}}});
 P.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>galStep(+b.dataset.step));
 P.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{if(swiped){swiped=false;return}openLb(+b.dataset.open)});
 /* the active thumbnail sits in the middle of the strip; the photos next to it load in the background */
 const strip=P.querySelector(".g-strip"),on=strip&&strip.querySelector(".on");
 if(on){if(was!=null)strip.scrollLeft=was;strip.scrollTo({left:on.offsetLeft-(strip.clientWidth-on.offsetWidth)/2,behavior:was==null||calm()?"instant":"smooth"})}
 if(gview==="show"&&list.length>1){const i=list.findIndex(p=>p.src===gsel);[1,-1].forEach(k=>{new Image().src=list[(i+k+list.length)%list.length].large})}
 /* swipe the big photo on a phone to change it */
 const st=P.querySelector(".g-main");
 if(st){let x0=null;st.onpointerdown=e=>{x0=e.pointerType==="mouse"?null:e.clientX};st.onpointerup=e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50){swiped=true;setTimeout(()=>swiped=false,400);galStep(dx<0?1:-1)}}}
 P.querySelectorAll("[data-cmp]").forEach(b=>b.onclick=()=>{gcmp=!gcmp;gsweep=gcmp;renderGallery()});
 const cmp=P.querySelector(".g-cmp");if(cmp)wireCompare(cmp,gsweep);gsweep=false;
 if(key)([...document.querySelectorAll(`#gallery [${key}]`)].find(b=>b.getAttribute(key)===val)||P.querySelector("[data-open]"))?.focus({preventScroll:true});
}

/* ===== BEFORE AND AFTER slider: drag anywhere on the photo, or focus the round knob and use the arrow keys.
   When it opens, the line sweeps from the right edge to the middle, uncovering the processed photo ===== */
function wireCompare(el,sweep){
 const knob=el.querySelector(".knob");let x=50,touched=false;
 const set=v=>{x=Math.min(100,Math.max(0,v));el.style.setProperty("--x",x+"%");knob.setAttribute("aria-valuenow",Math.round(x))};
 const at=e=>{const r=el.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};
 el.onpointerdown=e=>{touched=true;el.setPointerCapture(e.pointerId);if(e.pointerType==="mouse")at(e);el.onpointermove=at};
 el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null};
 knob.onkeydown=e=>{const k={ArrowLeft:-5,ArrowRight:5,Home:-100,End:100}[e.key];if(k){e.preventDefault();touched=true;set(x+k)}};
 if(!sweep||matchMedia("(prefers-reduced-motion:reduce)").matches)return set(50);
 const t0=performance.now(),step=now=>{if(touched)return;const k=Math.min(1,(now-t0)/1200);set(100-50*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};
 set(100);requestAnimationFrame(step)}

/* ===== FULL SCREEN with zoom: wheel, double click, pinch, drag. Arrows and swipe change photo.
   It opens the light web copy; the full size original is downloaded only when you zoom in.
   Slideshow: the play button (or the space bar) moves on every 6 seconds with a slow drift ===== */
let gi=0,z=1,zx=0,zy=0,lbFull=false,play=null;const PLAY_MS=6000;
function setPlay(on){clearInterval(play);play=on?setInterval(()=>openLb(gi+1,true),PLAY_MS):null;lightbox.classList.toggle("play",!!on);
 lbPlay.innerHTML=on?"&#10074;&#10074;":"&#9654;";lbPlay.setAttribute("aria-label",GT[lang][on?"g_pause":"g_play"]);lbPlay.title=GT[lang][on?"g_pause":"g_play"];if(on)lbBarGo()}
const lbBarGo=()=>{lbBar.classList.remove("go");void lbBar.offsetWidth;lbBar.classList.add("go")};
lbPlay.onclick=e=>{e.stopPropagation();setPlay(!play)};
lbImg.onload=()=>{if(!lbImg.dataset.fresh)return;delete lbImg.dataset.fresh;lbImg.classList.remove("in");void lbImg.offsetWidth;lbImg.classList.add("in")};
const applyZoom=()=>{if(z<=1){z=1;zx=zy=0}lbImg.style.transform=`translate(${zx}px,${zy}px) scale(${z})`;lbImg.style.cursor=z>1?"grab":"zoom-in"};
function zoomAt(nz,cx,cy){nz=Math.min(8,Math.max(1,nz));if(nz>1){if(play)setPlay(false);if(!lbFull){lbFull=true;lbImg.src=gl[gi].src}}const k=nz/z,ox=cx-innerWidth/2,oy=cy-innerHeight/2;zx=ox-(ox-zx)*k;zy=oy-(oy-zy)*k;z=nz;applyZoom()}
function openLb(n,auto){if(!gl.length)return;gi=(n+gl.length)%gl.length;z=1;applyZoom();const p=gl[gi];lbFull=p.large===p.src;
 lbImg.dataset.fresh=1;lbImg.src=p.large;lbImg.alt=p.title;new Image().src=gl[(gi+1)%gl.length].large;
 if(play){if(!auto)setPlay(true);else lbBarGo()}else setPlay(false);
 lbCount.textContent=p.title+"  "+(gi+1)+" / "+gl.length+". "+GT[lang].g_hint;if(!lightbox.classList.contains("on")){lbFrom=document.activeElement;lightbox.classList.add("on");focusOn(lightbox);cover(true)}}
let lbFrom;   // the button that opened the viewer gets the keyboard back
const closeLb=()=>{setPlay(false);lightbox.classList.remove("on");cover(false);lbFrom?.focus({preventScroll:true})};
lbPrev.onclick=e=>{e.stopPropagation();openLb(gi-1)};lbNext.onclick=e=>{e.stopPropagation();openLb(gi+1)};lbClose.onclick=closeLb;
lightbox.onclick=e=>{if(e.target===lightbox)closeLb()};
lightbox.addEventListener("wheel",e=>{e.preventDefault();zoomAt(z*(e.deltaY<0?1.2:1/1.2),e.clientX,e.clientY)},{passive:false});
lbImg.ondblclick=e=>zoomAt(z>1?1:3,e.clientX,e.clientY);lbImg.draggable=false;
{const touches=new Map();let start=0,dist=0;
 lbImg.onpointerdown=e=>{lbImg.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);start=e.clientX;dist=0};
 lbImg.onpointermove=e=>{const old=touches.get(e.pointerId);if(!old)return;touches.set(e.pointerId,e);
  if(touches.size===2){const [a,b]=[...touches.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(dist)zoomAt(z*d/dist,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2);dist=d;start=null}
  else if(z>1){zx+=e.clientX-old.clientX;zy+=e.clientY-old.clientY;applyZoom()}};
 lbImg.onpointerup=lbImg.onpointercancel=e=>{touches.delete(e.pointerId);dist=0;if(z===1&&start!==null&&e.pointerType==="touch"){const dx=e.clientX-start;if(Math.abs(dx)>50)openLb(gi+(dx<0?1:-1))}}}
addEventListener("keydown",e=>{if(!lightbox.classList.contains("on"))return;if(e.key==="ArrowLeft")openLb(gi-1);if(e.key==="ArrowRight")openLb(gi+1);if(e.key==="Escape")closeLb();if(e.key===" "&&e.target.tagName!=="BUTTON"){e.preventDefault();setPlay(!play)}if(e.key==="+"||e.key==="=")zoomAt(z*1.4,innerWidth/2,innerHeight/2);if(e.key==="-")zoomAt(z/1.4,innerWidth/2,innerHeight/2)});
