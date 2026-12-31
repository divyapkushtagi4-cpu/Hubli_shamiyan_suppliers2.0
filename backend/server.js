const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');

// Ensure directories
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
}
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Initial DB template
const defaultDb = {
  company: {
    name: "Hubli Shamiyana Suppliers",
    founded: 1988,
    headline: "Celebrate With Us!",
    tagline: "Thoughtful details. Beautiful moments. We create memorable celebrations with carefully planned décor and event experiences.",
    phone: "+91 98452 50550",
    phoneSecondary: "+91 94481 12345",
    whatsapp: "+919845250550",
    email: "hublishamiyana@gmail.com",
    address: "Opp. Shri Srinivas Garden, Kusugal Road, Keshwapur, Hubballi, Karnataka - 580023",
    mapQuery: "Hubli Shamiyana Suppliers, Kusugal Road, Keshwapur, Hubballi, Karnataka 580023",
    mapEmbed: "https://www.google.com/maps?q=Hubli+Shamiyana+Suppliers,+Kusugal+Road,+Keshwapur,+Hubballi,+Karnataka+580023&output=embed",
    instagram: "https://www.instagram.com/hubli_shamiyana_/"
  },
  admin: {
    username: "admin",
    password: "admin123",
    name: "HSS Administrator"
  },
  enquiries: [],
  gallery: [
    { id: "g1", title: "Grand Wedding Reception Mandap", category: "Weddings", image: "assets/gallery/img1.jpeg", featured: true },
    { id: "g2", title: "Luxury Floral Stage Backdrop", category: "Stage Decorations", image: "assets/gallery/img2.jpeg", featured: true },
    { id: "g3", title: "Royal Traditional Mandap Décor", category: "Weddings", image: "assets/gallery/img3.jpeg", featured: true },
    { id: "g4", title: "Spectacular Evening Canopy Lighting", category: "Shamiyana Structures", image: "assets/gallery/img4.jpeg", featured: true },
    { id: "g5", title: "Grand Banquet Seating & Ambience", category: "Weddings", image: "assets/gallery/img5.jpeg", featured: true },
    { id: "g6", title: "VIP Stage & Floral Arch Setup", category: "Stage Decorations", image: "assets/gallery/i1.jpeg", featured: false },
    { id: "g7", title: "Hospet Doctor Conference Auditorium Stage", category: "Conferences", image: "assets/gallery/i2.jpeg", featured: true },
    { id: "g8", title: "Outdoor Shamiyana & Banquet Setup", category: "Shamiyana Structures", image: "assets/gallery/i3.jpeg", featured: false },
    { id: "g9", title: "Premium Mandap Floral Canopy", category: "Weddings", image: "assets/gallery/i5.jpeg", featured: false },
    { id: "g10", title: "Traditional South Indian Wedding Stage", category: "Weddings", image: "assets/gallery/i6.jpeg", featured: false },
    { id: "g11", title: "Warm Glow Night Reception Ambience", category: "Wedding Receptions", image: "assets/gallery/i7.jpeg", featured: true },
    { id: "g12", title: "Elegant Dining Pavilion & Tables", category: "Shamiyana Structures", image: "assets/gallery/i8.jpeg", featured: false },
    { id: "g13", title: "Royal Golden Stage Architecture", category: "Stage Decorations", image: "assets/gallery/i9.jpeg", featured: false },
    { id: "g14", title: "Grand Exhibition & Mega Tent Layout", category: "Exhibitions", image: "assets/gallery/i10.jpeg", featured: true },
    { id: "g15", title: "State Government Function VIP Seating", category: "Government Functions", image: "assets/gallery/i11.jpeg", featured: true },
    { id: "g16", title: "Outdoor Cultural Festival Setup", category: "Cultural Events", image: "assets/gallery/i12.jpeg", featured: false },
    { id: "g17", title: "Luxury Sangeet Evening Lights", category: "Weddings", image: "assets/gallery/i13.jpeg", featured: false },
    { id: "g18", title: "Grand Shamiyana Iron Truss Architecture", category: "Shamiyana Structures", image: "assets/gallery/i14.jpeg", featured: false },
    { id: "g19", title: "Floral Aisle & Grand Entrance Pathway", category: "Stage Decorations", image: "assets/gallery/i15.jpeg", featured: false },
    { id: "g20", title: "Hospet Medical Conclave Delegate Seating", category: "Conferences", image: "assets/gallery/i16.jpeg", featured: false },
    { id: "g21", title: "Government Dignitary Inauguration Dias", category: "Government Functions", image: "assets/gallery/i17.jpeg", featured: true },
    { id: "g22", title: "Fresh Blossom Floral Tablepiece", category: "Stage Decorations", image: "assets/gallery/flower.jpg", featured: false }
  ],
  videos: [
    {
      id: "v1",
      title: "Grand Wedding Ceremony Highlights",
      category: "Weddings",
      videoUrl: "assets/videos/v1.mp4",
      description: "Atmospheric traditional wedding mandap décor and illumination in Hubli.",
      featured: true
    },
    {
      id: "v2",
      title: "Royal Wedding Reception Setup",
      category: "Wedding Receptions",
      videoUrl: "assets/videos/v2.mp4",
      description: "Lavish floral stage, golden backdrops and ambient spotlighting.",
      featured: true
    },
    {
      id: "v3",
      title: "State Inaugural Event & Stage Layout",
      category: "Government Functions",
      videoUrl: "assets/videos/v3.mp4",
      description: "Large-scale VIP dais, security barricading, and audience shamiyana.",
      featured: true
    },
    {
      id: "v4",
      title: "Sangeet & Musical Night Décor",
      category: "Weddings",
      videoUrl: "assets/videos/v4.mp4",
      description: "Vibrant lighting, dynamic acoustic arrangement and themed lounge.",
      featured: false
    },
    {
      id: "v5",
      title: "Hospet Doctor Conference Conclave",
      category: "Conferences",
      videoUrl: "assets/videos/v5.mp4",
      description: "Mega conference dome, acoustic walls and audio-visual stage rig.",
      featured: true
    },
    {
      id: "v6",
      title: "Cultural Festival & Public Gathering",
      category: "Corporate Events",
      videoUrl: "assets/videos/v6.mp4",
      description: "Comprehensive public staging with weatherproof canopy covering 5000+ guests.",
      featured: false
    },
    {
      id: "v7",
      title: "Luxury Mandap & Canopy Architecture",
      category: "Stage Decorations",
      videoUrl: "assets/videos/v7.mp4",
      description: "Bespoke ceiling draping and crystal chandelier integration.",
      featured: false
    },
    {
      id: "v8",
      title: "Grand Evening Ambience & Drone Aerial View",
      category: "Corporate Events",
      videoUrl: "assets/videos/v8.mp4",
      description: "Expansive night panorama showcasing total event management.",
      featured: true
    },
    {
      id: "v-drone",
      title: "Drone Aerial View of Mega Shamiyana",
      category: "Corporate Events",
      videoUrl: "assets/videos/dron.mp4",
      description: "Aerial drone footage of full event site execution by Hubli Shamiyana Suppliers.",
      featured: true
    }
  ],
  testimonials: [
    {
      id: "t1",
      clientName: "Dr. K. S. Patil",
      event: "Hospet Doctor Conference",
      location: "Hospet, Karnataka",
      quote: "Hubli Shamiyana Suppliers transformed our medical conference venue into an international-standard auditorium. Flawless acoustic setup, stage presentation and seating arrangements for over 1500 delegates.",
      rating: 5
    },
    {
      id: "t2",
      clientName: "Anand Deshpande & Family",
      event: "Grand Wedding Reception",
      location: "Hubballi",
      quote: "The floral mandap and nighttime shamiyana lighting were truly breathtaking. The Rao family and their team took personal care of every detail, making our wedding completely stress-free.",
      rating: 5
    },
    {
      id: "t3",
      clientName: "Karnataka State Cultural Committee",
      event: "State Inauguration Programme",
      location: "Dharwad District",
      quote: "Reliable, disciplined and punctual. Their in-house workforce executed a massive 4,000-seater weatherproof shamiyana on short notice with complete VIP protocol compliance.",
      rating: 5
    }
  ]
};

// Initialize DB if not present
function loadDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), 'utf-8');
      return defaultDb;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error loading db.json:', err);
    return defaultDb;
  }
}

function saveDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving db.json:', err);
    return false;
  }
}

// MIME types
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

// Parse request body helper
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 10 * 1024 * 1024) { // 10MB limit
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        // Try urlencoded
        const params = new URLSearchParams(body);
        const obj = {};
        for (const [k, v] of params.entries()) obj[k] = v;
        resolve(obj);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// HTTP Server
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method.toUpperCase();

  // CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  // --- API ROUTES ---
  if (pathname.startsWith('/api/')) {
    const db = loadDb();

    // 1. Health check
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, {
        status: 'ok',
        app: 'Hubli Shamiyana Suppliers API',
        version: '2.0.0',
        timestamp: new Date().toISOString()
      });
    }

    // 2. Company Info
    if (pathname === '/api/company' && method === 'GET') {
      return sendJson(res, 200, db.company);
    }
    if (pathname === '/api/company' && method === 'POST') {
      const body = await parseBody(req);
      db.company = { ...db.company, ...body };
      saveDb(db);
      return sendJson(res, 200, { success: true, company: db.company });
    }

    // 3. Enquiries
    if (pathname === '/api/enquiry' && method === 'POST') {
      try {
        const body = await parseBody(req);
        if (!body.name || !body.phone || !body.message) {
          return sendJson(res, 400, { success: false, error: 'Name, phone number, and message are required.' });
        }
        const newEnquiry = {
          id: 'enq_' + Date.now(),
          name: String(body.name).trim(),
          email: String(body.email || '').trim(),
          phone: String(body.phone).trim(),
          eventType: String(body.eventType || body.event_type || 'General Celebration').trim(),
          eventDate: String(body.eventDate || body.event_date || '').trim(),
          eventLocation: String(body.eventLocation || body.event_location || '').trim(),
          guests: String(body.guests || body.guest_count || '').trim(),
          message: String(body.message).trim(),
          status: 'new',
          createdAt: new Date().toISOString()
        };
        db.enquiries.unshift(newEnquiry);
        saveDb(db);
        return sendJson(res, 201, { success: true, message: 'Enquiry submitted successfully! We will contact you soon.', enquiry: newEnquiry });
      } catch (err) {
        return sendJson(res, 500, { success: false, error: err.message });
      }
    }
    if (pathname === '/api/enquiries' && method === 'GET') {
      return sendJson(res, 200, db.enquiries);
    }
    if (pathname.startsWith('/api/enquiry/') && method === 'DELETE') {
      const id = pathname.replace('/api/enquiry/', '');
      db.enquiries = db.enquiries.filter(e => e.id !== id);
      saveDb(db);
      return sendJson(res, 200, { success: true, message: 'Enquiry deleted' });
    }

    // 4. Admin Auth
    if (pathname === '/api/admin/login' && method === 'POST') {
      const body = await parseBody(req);
      if (body.username === db.admin.username && body.password === db.admin.password) {
        return sendJson(res, 200, {
          success: true,
          token: 'hss_token_' + Date.now(),
          user: { username: db.admin.username, name: db.admin.name }
        });
      }
      return sendJson(res, 401, { success: false, error: 'Invalid username or password' });
    }

    // 5. Gallery CRUD
    if (pathname === '/api/gallery' && method === 'GET') {
      return sendJson(res, 200, db.gallery);
    }
    if (pathname === '/api/gallery' && method === 'POST') {
      const body = await parseBody(req);
      const newItem = {
        id: 'g_' + Date.now(),
        title: body.title || 'Untitled Event',
        category: body.category || 'Weddings',
        image: body.image || 'assets/gallery/img1.jpeg',
        description: body.description || '',
        featured: Boolean(body.featured),
        createdAt: new Date().toISOString()
      };
      db.gallery.unshift(newItem);
      saveDb(db);
      return sendJson(res, 201, { success: true, item: newItem });
    }
    if (pathname.startsWith('/api/gallery/') && method === 'DELETE') {
      const id = pathname.replace('/api/gallery/', '');
      db.gallery = db.gallery.filter(g => g.id !== id);
      saveDb(db);
      return sendJson(res, 200, { success: true, message: 'Gallery item deleted' });
    }

    // 6. Videos CRUD
    if (pathname === '/api/videos' && method === 'GET') {
      return sendJson(res, 200, db.videos);
    }
    if (pathname === '/api/videos' && method === 'POST') {
      const body = await parseBody(req);
      const newVideo = {
        id: 'v_' + Date.now(),
        title: body.title || 'Event Video',
        category: body.category || 'Weddings',
        videoUrl: body.videoUrl || '',
        description: body.description || '',
        featured: Boolean(body.featured),
        createdAt: new Date().toISOString()
      };
      db.videos.unshift(newVideo);
      saveDb(db);
      return sendJson(res, 201, { success: true, item: newVideo });
    }
    if (pathname.startsWith('/api/videos/') && method === 'DELETE') {
      const id = pathname.replace('/api/videos/', '');
      db.videos = db.videos.filter(v => v.id !== id);
      saveDb(db);
      return sendJson(res, 200, { success: true, message: 'Video removed' });
    }

    // 7. Testimonials
    if (pathname === '/api/testimonials' && method === 'GET') {
      return sendJson(res, 200, db.testimonials);
    }
    if (pathname === '/api/testimonials' && method === 'POST') {
      const body = await parseBody(req);
      const newT = {
        id: 't_' + Date.now(),
        clientName: body.clientName || 'Anonymous',
        event: body.event || 'Private Celebration',
        location: body.location || 'Hubli',
        quote: body.quote || '',
        rating: Number(body.rating) || 5,
        createdAt: new Date().toISOString()
      };
      db.testimonials.unshift(newT);
      saveDb(db);
      return sendJson(res, 201, { success: true, item: newT });
    }

    return sendJson(res, 404, { error: 'API endpoint not found' });
  }

  // --- STATIC FILE SERVING FOR FRONTEND & ASSETS ---
  let reqPath = decodeURIComponent(parsedUrl.pathname);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  // Path resolution: look in frontend/ directory
  let filePath = path.join(FRONTEND_DIR, reqPath);

  // If path is root asset lookup like /assets/...
  if (!fs.existsSync(filePath)) {
    if (reqPath === '/assets/videos/arial_vd.mp4') {
      filePath = path.join(__dirname, '..', 'arial_vd.mp4');
    } else if (reqPath === '/assets/videos/dron_shot.mp4') {
      filePath = path.join(__dirname, '..', 'dron_shot.mp4');
    }

    // try fallback to e:\hubli_shamiyan_project\assets\...
    const altPath = path.join(__dirname, '..', reqPath);
    if (fs.existsSync(altPath) && fs.statSync(altPath).isFile()) {
      filePath = altPath;
    }
  }

  // Check if file exists
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    // Handle range requests for large MP4 video streaming
    const stat = fs.statSync(filePath);
    const range = req.headers.range;

    if (range && (ext === '.mp4' || ext === '.mov')) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
      const chunksize = (end - start) + 1;
      const fileStream = fs.createReadStream(filePath, { start, end });
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*'
      });
      return fileStream.pipe(res);
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stat.size,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache'
      });
      return fs.createReadStream(filePath).pipe(res);
    }
  }

  // 404 fallback
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<h1>404 Not Found</h1><p>The file <code>${pathname}</code> was not found on the server.</p>`);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`=======================================================`);
  console.log(`HUBLI SHAMIYANA SUPPLIERS - SINCE 1988`);
  console.log(`Vanilla HTML/CSS/JS Production Server Running!`);
  console.log(`Local Access:  http://localhost:${PORT}`);
  console.log(`Health Check:  http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});
