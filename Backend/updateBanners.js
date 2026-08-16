const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const bannerSchema = new mongoose.Schema({
  title: String,
  image: String,
  link: String,
  isActive: Boolean,
}, { timestamps: true });

const Banner = mongoose.model('Banner', bannerSchema);

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Banner.deleteMany({});
    
    const banners = await Banner.create([
      { title: 'Ethnic Ease - Festive Collection', image: '/Images/poster.png', link: '/shop/all-products', isActive: true },
      { title: 'The New Whimsical Collection', image: '/Images/poster6.png', link: '/shop/all-products', isActive: true },
      { title: 'Unique Style | Reimagined Patterns', image: '/Images/postre5.png', link: '/shop/all-products', isActive: true },
    ]);

    console.log('Successfully set 3 active banners in DB:');
    console.log(JSON.stringify(banners, null, 2));
  } catch (err) {
    console.error('Error updating banners:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();
