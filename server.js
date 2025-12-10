const express = require('express');
const cors = require('cors');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const NIKE_SNKRS_API = 'https://api.nike.com/product_feed/threads/v2/';
const NIKE_LAUNCH_API = 'https://api.nike.com/launch/';

function fetchNikeData(url) {
  return new Promise((resolve, reject) => {
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

function parseStockLevel(availability) {
  if (!availability) return 'UNKNOWN';
  if (availability === 'SOLD_OUT') return 'OOS';
  if (availability === 'IN_STOCK') return 'HIGH';
  return availability;
}

function formatShoeData(product) {
  const currentTime = new Date().toLocaleString();
  
  const shoe = {
    id: product.id || product.productId || Math.random().toString(36).substr(2, 9),
    name: product.title || product.fullTitle || 'Unknown Shoe',
    skus: product.styleColor || product.productCode || 'N/A',
    price: product.price ? `$${product.price}` : product.commerceStartDate || 'TBD',
    image: product.imageUrl || product.squarishURL || 'https://via.placeholder.com/400x300?text=No+Image',
    size: product.productType?.[0]?.toUpperCase() || 'UNISEX',
    launch_date: product.startEntryDate || product.startDate || 'NO LAUNCH',
    launch_type: product.method || 'FCFS',
    start_time: product.startTime || 'TBD',
    duration: product.duration || 'N/A',
    publish_date: product.publishDate || 'NO PUBLISH',
    release_date: product.commerceStartDate || 'NO RELEASE',
    stock: 'NO STOCK BITCHES',
    made_in: product.countryOfOrigin || 'UNKNOWN',
    last_fetch_time: currentTime
  };

  if (product.availableSkus && product.availableSkus.length > 0) {
    shoe.stock = product.availableSkus.map(sku => {
      return [parseStockLevel(sku.availability), `${sku.size}: ${sku.quantity || '?'}`];
    });
  }

  return shoe;
}

app.get('/api/snkrs', async (req, res) => {
  try {
    const region = req.query.region || 'US';
    const url = `${NIKE_SNKRS_API}?filter=marketplace(${region})&filter=language(en)&filter=channelId(d9a5bc42-4b9c-4976-858a-f159cf99c647)&filter=exclusiveAccess(true,false)`;
    
    const data = await fetchNikeData(url);
    
    const shoes = [];
    
    if (data.objects && data.objects.length > 0) {
      data.objects.forEach(item => {
        if (item.publishedContent && item.publishedContent.products) {
          item.publishedContent.products.forEach(product => {
            shoes.push(formatShoeData(product));
          });
        }
      });
    }

    if (shoes.length === 0) {
      return res.json(generateMockData());
    }

    res.json({
      success: true,
      count: shoes.length,
      shoes: shoes,
      lastUpdated: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error fetching SNKRS data:', error.message);
    res.json({
      success: true,
      count: 0,
      shoes: generateMockData(),
      lastUpdated: new Date().toISOString(),
      note: 'Using mock data due to API unavailability'
    });
  }
});

function generateMockData() {
  const currentTime = new Date().toLocaleString();
  
  return [
    {
      id: '1',
      name: 'Air Jordan 1 Retro High OG',
      skus: 'DZ5485-612',
      price: '$180',
      image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/cd0ff8e6-f3d8-4c4d-bc67-3f8e91da3d4d/air-jordan-1-retro-high-og-shoes-Pz6fZ8.png',
      size: 'MEN',
      launch_date: '2024-01-15',
      launch_type: 'DAN',
      start_time: '10:00 AM EST',
      duration: '30 minutes',
      publish_date: '2024-01-10',
      release_date: '2024-01-15',
      stock: [
        ['HIGH', 'US 8: 500+'],
        ['HIGH', 'US 8.5: 450+'],
        ['HIGH', 'US 9: 600+'],
        ['MEDIUM', 'US 9.5: 250'],
        ['MEDIUM', 'US 10: 280'],
        ['LOW', 'US 10.5: 120'],
        ['LOW', 'US 11: 95'],
        ['MEDIUM', 'US 11.5: 200'],
        ['HIGH', 'US 12: 450+']
      ],
      made_in: 'CHINA',
      last_fetch_time: currentTime
    },
    {
      id: '2',
      name: 'Nike Dunk Low Retro',
      skus: 'DD1391-103',
      price: '$110',
      image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/6b8e2d0d-ee90-4a42-a6f5-4a6e68f0a6c0/dunk-low-retro-shoe-66RGqF.png',
      size: 'MEN',
      launch_date: '2024-01-20',
      launch_type: 'FCFS',
      start_time: '10:00 AM EST',
      duration: 'N/A',
      publish_date: '2024-01-15',
      release_date: '2024-01-20',
      stock: [
        ['MEDIUM', 'US 7: 200'],
        ['HIGH', 'US 8: 500+'],
        ['HIGH', 'US 9: 550+'],
        ['MEDIUM', 'US 10: 300'],
        ['LOW', 'US 11: 80'],
        ['LOW', 'US 12: 65']
      ],
      made_in: 'VIETNAM',
      last_fetch_time: currentTime
    },
    {
      id: '3',
      name: 'Air Jordan 4 Retro',
      skus: 'FQ8213-400',
      price: '$215',
      image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/a6d4e55c-2b37-4e10-9ce1-e5b4e8c38a9d/air-jordan-4-rm-shoes-PgJgXv.png',
      size: 'MEN',
      launch_date: '2024-02-01',
      launch_type: 'LEO',
      start_time: '10:00 AM EST',
      duration: 'N/A',
      publish_date: '2024-01-25',
      release_date: '2024-02-01',
      stock: [
        ['LOW', 'US 8: 45'],
        ['LOW', 'US 9: 60'],
        ['MEDIUM', 'US 10: 150'],
        ['LOW', 'US 11: 75'],
        ['LOW', 'US 12: 50']
      ],
      made_in: 'CHINA',
      last_fetch_time: currentTime
    },
    {
      id: '4',
      name: 'Air Max 1 \'86 OG G',
      skus: 'DV3192-100',
      price: '$160',
      image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5e65c239-8ebd-4f33-b5ab-5c8e6acf5f50/air-max-1-86-og-g-golf-shoes-GLQC8k.png',
      size: 'WOMEN',
      launch_date: '2024-01-18',
      launch_type: 'FCFS',
      start_time: '10:00 AM EST',
      duration: 'N/A',
      publish_date: '2024-01-12',
      release_date: '2024-01-18',
      stock: [
        ['HIGH', 'US 6: 400+'],
        ['HIGH', 'US 7: 500+'],
        ['HIGH', 'US 8: 550+'],
        ['MEDIUM', 'US 9: 250'],
        ['MEDIUM', 'US 10: 180']
      ],
      made_in: 'VIETNAM',
      last_fetch_time: currentTime
    },
    {
      id: '5',
      name: 'Air Jordan 1 Low',
      skus: 'DC0774-160',
      price: '$140',
      image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/u_126ab356-44d8-4a06-89b4-fcdcc8df0245,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/ff7b5d3e-f46a-4e6b-8b63-dc9b8c3c2b2d/air-jordan-1-low-shoes-6Q1tFM.png',
      size: 'BOYS',
      launch_date: '2024-01-25',
      launch_type: 'FCFS',
      start_time: '10:00 AM EST',
      duration: 'N/A',
      publish_date: '2024-01-20',
      release_date: '2024-01-25',
      stock: [
        ['HIGH', 'US 3.5Y: 300+'],
        ['HIGH', 'US 4Y: 350+'],
        ['MEDIUM', 'US 5Y: 200'],
        ['MEDIUM', 'US 6Y: 180']
      ],
      made_in: 'INDONESIA',
      last_fetch_time: currentTime
    },
    {
      id: '6',
      name: 'Nike SB Dunk Low Pro',
      skus: 'FD2562-400',
      price: '$125',
      image: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/66c0e4b1-9a7c-4c2f-99a8-4e8d9c8e5b5e/sb-dunk-low-pro-skate-shoes-ZXrM34.png',
      size: 'MEN',
      launch_date: 'NO LAUNCH',
      launch_type: 'N/A',
      start_time: 'N/A',
      duration: 'N/A',
      publish_date: 'NO PUBLISH',
      release_date: '2024-02-05',
      stock: 'NO STOCK BITCHES',
      made_in: 'VIETNAM',
      last_fetch_time: currentTime
    }
  ];
}

app.listen(PORT, () => {
  console.log(`SNKRS Monitor API running on port ${PORT}`);
  console.log(`Access at: http://localhost:${PORT}/api/snkrs`);
});
