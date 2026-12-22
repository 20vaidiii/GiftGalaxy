const BUDGET_META = {
  'under-1000': { label: 'Under ₹1,000', min: 349, max: 949 },
  '1000-2500': { label: '₹1,000 – ₹2,500', min: 1099, max: 2399 },
  '2500-5000': { label: '₹2,500 – ₹5,000', min: 2699, max: 4899 },
  'over-5000': { label: 'Luxury (₹5,000+)', min: 5299, max: 12999 },
  All: { label: 'Flexible budget', min: 899, max: 4499 },
}

const INTEREST_IDEAS = {
  Art: {
    'under-1000': [
      { title: 'Pastel Gouache Mini Paint Kit', category: 'Art & Creativity', where: 'Local stationery boutique or Amazon', tip: 'Add a blank postcard set so they can paint mini thank-you notes.' },
      { title: 'Custom Sketchbook with Name Foil', category: 'Personalized Art', where: 'Instagram art stores or Etsy', tip: 'Include a handwritten note on the first page.' },
      { title: 'DIY Polymer Clay Trinket Dish Kit', category: 'Handmade & Craft', where: 'HobbyCraft / craft marketplaces', tip: 'Pack pastel acrylic paint pens with it.' },
    ],
    '1000-2500': [
      { title: 'Framed Watercolor Birth-Flower Print', category: 'Wall Art', where: 'Independent artists on Etsy/Instagram', tip: 'Match the frame wood tone to their bedroom.' },
      { title: 'Alcohol Marker Illustration Set (36 Shades)', category: 'Art Supplies', where: 'Art supply stores / Nykaa Craft', tip: 'Pair with a 200gsm marker pad.' },
      { title: 'Paint-by-Numbers Custom Photo Canvas', category: 'Personalized Art', where: 'Online custom gift shops', tip: 'Use a favorite shared vacation photo.' },
    ],
    '2500-5000': [
      { title: 'Beginner Pottery Wheel & Air-Dry Kit', category: 'Creative Experience', where: 'Specialty hobby stores', tip: 'Attach a card inviting them for a cozy DIY weekend.' },
      { title: 'Commissioned Digital Couple/Friend Portrait', category: 'Custom Art', where: 'Freelance illustrators on Instagram', tip: 'Print and frame it in matte oak.' },
      { title: 'Tabletop Easel + Oil Pastel Studio Box', category: 'Studio Kit', where: 'Fine art supply retailers', tip: 'Wrap with a linen bow and color wheel guide.' },
    ],
    'over-5000': [
      { title: 'Drawing Tablet with Pressure Stylus', category: 'Digital Art', where: 'Croma / Amazon / Official brand store', tip: 'Pre-list 3 great beginner brushes inside the card.' },
      { title: 'Private Weekend Ceramic Workshop Voucher', category: 'Experience Gift', where: 'Local pottery studios', tip: 'Book a slot for two if you want to join them.' },
      { title: 'Gallery-Framed Limited Edition Art Print', category: 'Collector Art', where: 'Independent art galleries online', tip: 'Include the artist story card.' },
    ],
  },
  Tech: {
    'under-1000': [
      { title: 'Magnetic Silicone Cable Organizer Desk Set', category: 'Desk Tech', where: 'Amazon / DailyObjects', tip: 'Pick soft pastel colors matching their laptop.' },
      { title: 'Foldable Phone & Tablet Stand (Matte Finish)', category: 'Everyday Tech', where: 'Tech accessory shops', tip: 'Great for video calls, recipes, and study sessions.' },
      { title: 'Clip-On Warm Selfie Ring Light', category: 'Creator Gear', where: 'Electronics marketplaces', tip: 'Add a fun caption card for their next reel.' },
    ],
    '1000-2500': [
      { title: 'Minimalist Wireless Charging Valet Tray', category: 'Smart Desk', where: 'DailyObjects / Amazon', tip: 'Pairs beautifully with watches, rings, and keys.' },
      { title: 'RGB Sunset Projection Lamp', category: 'Ambience Tech', where: 'Online decor & gadget stores', tip: 'Perfect for dreamy golden-hour room photos.' },
      { title: 'Smart Bluetooth Tracker Tag + Pastel Case', category: 'Everyday Tech', where: 'Brand store / Amazon', tip: 'Engrave their initials on the holder.' },
    ],
    '2500-5000': [
      { title: 'Compact Mechanical Keyboard (Pastel Keycaps)', category: 'Workspace Tech', where: 'Keychron / Cosmic Byte / Amazon', tip: 'Choose quieter tactile switches for office/study use.' },
      { title: 'Portable Mini Photo Printer', category: 'Memories & Tech', where: 'HP / Canon / Fujifilm stores', tip: 'Tuck in an extra pack of sticky photo paper.' },
      { title: 'Retro Bluetooth Speaker with Brass Dials', category: 'Audio Tech', where: 'Audio boutiques / Amazon', tip: 'Create a custom QR playlist card to go with it.' },
    ],
    'over-5000': [
      { title: 'Active Noise-Cancelling Wireless Headphones', category: 'Premium Audio', where: 'Sony / Bose / JBL / Croma', tip: 'Add a matching hard travel pouch.' },
      { title: 'E-Ink Paper Tablet or Smart Reader', category: 'Smart Reading', where: 'Amazon / Official retailers', tip: 'Pre-save a reading list inside the gift note.' },
      { title: 'Instant Hybrid Camera with Film Bundle', category: 'Photography Tech', where: 'Fujifilm / Polaroid stores', tip: 'Include a mini pastel photo album.' },
    ],
  },
  Coffee: {
    'under-1000': [
      { title: 'Single-Origin Pour-Over Drip Bag Sampler', category: 'Specialty Coffee', where: 'Blue Tokai / Third Wave / Subko', tip: 'Add cinnamon sticks and a handwritten tasting card.' },
      { title: 'Handheld Milk Frother + Vanilla Syrup Duo', category: 'Home Café', where: 'Amazon / Specialty grocers', tip: 'Include your favorite iced-latte recipe.' },
      { title: 'Double-Wall Glass Aesthetic Latte Mug', category: 'Drinkware', where: 'Home Centre / Amazon', tip: 'Tie a sachet of artisanal cocoa to the handle.' },
    ],
    '1000-2500': [
      { title: 'Speckled Ceramic Mug + Roaster Discovery Box', category: 'Coffee Ritual', where: 'Independent potters / Indian roasters', tip: 'Choose medium roast for crowd-pleasing smoothness.' },
      { title: 'Glass French Press & Measuring Scoop Set', category: 'Brewing Gear', where: 'Blue Tokai / Amazon', tip: 'Add a tin of coarse-ground roasted beans.' },
      { title: 'Cold Brew Carafe with Fine Mesh Infuser', category: 'Summer Coffee', where: 'Kitchen & café stores', tip: 'Share a cold-brew orange tonic recipe card.' },
    ],
    '2500-5000': [
      { title: 'Pour-Over Gooseneck Kettle & Ceramic Dripper', category: 'Barista Kit', where: 'Coffee equipment boutiques', tip: 'Perfect for slow mindful morning rituals.' },
      { title: '3-Month Specialty Coffee Bean Subscription', category: 'Subscription Gift', where: 'Local artisan roasters', tip: 'Print a cute custom "Coffee Pass" voucher card.' },
      { title: 'Electric Burr Grinder for Fresh Beans', category: 'Brewing Gear', where: 'Amazon / Specialty café stores', tip: 'Pair with a small bag of Ethiopian or Coorg beans.' },
    ],
    'over-5000': [
      { title: 'Compact Capsule or Espresso Home Machine', category: 'Luxury Café', where: 'Nespresso / DeLonghi / Amazon', tip: 'Bundle with a ceramic espresso cup duo.' },
      { title: 'Private Barista & Latte Art Workshop for Two', category: 'Experience Gift', where: 'Local specialty cafés', tip: 'Schedule a relaxed Sunday morning session.' },
      { title: 'Premium Travel Espresso Maker Kit', category: 'Coffee & Travel', where: 'Wacaco / Specialty retailers', tip: 'Great for road trips and outdoor adventures.' },
    ],
  },
  Travel: {
    'under-1000': [
      { title: 'Monogrammed Luggage Tag & Passport Sleeve', category: 'Travel Essentials', where: 'The Messy Corner / Etsy', tip: 'Pick a bold color so bags are easy to spot.' },
      { title: 'Scratch-Off World or India Travel Map', category: 'Travel Decor', where: 'Amazon / Gift boutiques', tip: 'Scratch off one place you visited together first.' },
      { title: 'Compact Cable & Toiletry Roll Organizer', category: 'Packing Gear', where: 'Decathlon / Miniso / Amazon', tip: 'Slip a mini hand cream inside.' },
    ],
    '1000-2500': [
      { title: 'Canvas Weekender Tote with Initials', category: 'Travel Bag', where: 'Handmade brands / Etsy', tip: 'Fill it with favorite road-trip snacks.' },
      { title: 'Insulated Pastel Travel Tumbler (750ml)', category: 'On-the-Go', where: 'Stanley / Hydro Flask / Borosil', tip: 'Choose a leak-proof straw lid.' },
      { title: 'Hardcover Travel Memory Journal & Pen', category: 'Keepsake', where: 'Stationery boutiques', tip: 'Add prompt stickers like "Best meal of the trip".' },
    ],
    '2500-5000': [
      { title: 'Minimalist Cabin Backpack (Laptop Sleeve)', category: 'Travel Gear', where: 'Mokobara / Assembly / DailyObjects', tip: 'Tuck in a tiny handwritten "Next adventure?" note.' },
      { title: 'Compact Packing Cube 6-Piece Luxe Set', category: 'Smart Packing', where: 'Travel lifestyle brands', tip: 'Coordinate with their suitcase color.' },
      { title: 'Portable Espresso / Picnic Blanket Kit', category: 'Outdoor Travel', where: 'Outdoor lifestyle stores', tip: 'Ideal for sunset hill-station drives.' },
    ],
    'over-5000': [
      { title: 'Hard-Shell Pastel Carry-On Spinner Suitcase', category: 'Luxury Travel', where: 'Mokobara / Samsonite / Assembly', tip: 'Tie a personalized ribbon tag on the handle.' },
      { title: 'Boutique Weekend Staycation Voucher', category: 'Experience Gift', where: 'Airbnb / MakeMyTrip Gift Card', tip: 'Present it inside a globe-themed envelope.' },
      { title: 'Travel Photography Instant Camera Kit', category: 'Memories', where: 'Fujifilm / Croma', tip: 'Add two film packs for their next getaway.' },
    ],
  },
  Cozy: {
    'under-1000': [
      { title: 'Knit Cloud Reading Socks & Chamomile Tea', category: 'Cozy Comfort', where: 'Miniso / Home boutiques', tip: 'Bundle in a kraft sleeve with twine ribbon.' },
      { title: 'Vanilla-Amber Hand-Poured Soy Candle', category: 'Home Ambience', where: 'Local candle makers', tip: 'Include long aesthetic wooden matches.' },
      { title: 'Pastel Ceramic Hug Mug + Hot Cocoa Mix', category: 'Warm Rituals', where: 'Independent shops / Amazon', tip: 'Add mini marshmallows in a glass jar.' },
    ],
    '1000-2500': [
      { title: '3D Moon / Galaxy Night Lamp', category: 'Dreamy Decor', where: 'GiftGalaxy / Amazon', tip: 'Warm amber mode feels super relaxing at night.' },
      { title: 'Chunky Waffle-Weave Throw Blanket', category: 'Cozy Living', where: 'Home Centre / H&M Home / Westside', tip: 'Choose blush peach, cream, or sage green.' },
      { title: 'Plush Linen Cushion Pair with Tassels', category: 'Bedroom Cozy', where: 'Nicobar / Fabindia / Amazon', tip: 'Great for reading nooks and sofa corners.' },
    ],
    '2500-5000': [
      { title: 'Cotton-Cashmere Blend Knit Throw', category: 'Luxury Cozy', where: 'Zara Home / Nicobar / Westside', tip: 'Fold neatly with a lavender sachet.' },
      { title: 'Weighted Calm Blanket (Breathable Cotton)', category: 'Rest & Comfort', where: 'SleepyCat / Amazon', tip: 'Ideal for peaceful, deep sleep.' },
      { title: 'Stoneware Tea Ritual Set + Bamboo Tray', category: 'Slow Living', where: 'Artisan ceramic studios', tip: 'Pair with rose or jasmine loose-leaf tea.' },
    ],
    'over-5000': [
      { title: '22-Momme Mulberry Silk Sleep Set', category: 'Ultimate Comfort', where: 'Luxury sleepwear brands', tip: 'Gift-box with a soft pillow mist.' },
      { title: 'Designer Cordless Rechargeable Table Lamp', category: 'Warm Lighting', where: 'Home design boutiques', tip: 'Adds café warmth to any corner.' },
      { title: 'Cozy Linen Robe & Slipper Spa Bundle', category: 'Lounge Luxury', where: 'Marks & Spencer / Nicobar', tip: 'Add monogram embroidery on the pocket.' },
    ],
  },
  Wellness: {
    'under-1000': [
      { title: 'Himalayan Rose Bath Salts & Gua Sha Duo', category: 'Self-Care', where: 'Nykaa / Forest Essentials', tip: 'Include a tiny face massage routine card.' },
      { title: 'Herbal Sleep Tea Tin & Honey Dipper', category: 'Calm Ritual', where: 'Vahdam / Teabox', tip: 'Perfect for winding down after long days.' },
      { title: 'Aromatherapy Roll-On Essential Oil Set', category: 'Mindfulness', where: 'The Body Shop / Juicy Chemistry', tip: 'Lavender for sleep, peppermint for focus.' },
    ],
    '1000-2500': [
      { title: 'Rose & Vanilla Spa Hamper Gift Box', category: 'Spa Ritual', where: 'Kimirica / Nykaa / Boutique hampers', tip: 'Tie with a satin blush ribbon and note.' },
      { title: 'Guided 90-Day Gratitude & Mindfulness Journal', category: 'Mental Wellness', where: 'Amazon / Bookstore', tip: 'Add a smooth pastel gel pen.' },
      { title: 'Fluted Glass Ultrasonic Aroma Diffuser', category: 'Home Spa', where: 'Home decor & wellness stores', tip: 'Include a bottle of French lavender oil.' },
    ],
    '2500-5000': [
      { title: 'Cork Non-Slip Yoga Mat & Cotton Strap', category: 'Movement & Calm', where: 'Decathlon / Kosha Yoga', tip: 'Natural cork looks aesthetic and grips better.' },
      { title: 'Luxury Botanical Skincare Discovery Kit', category: 'Clean Beauty', where: 'Forest Essentials / Laneige / Kama', tip: 'Check skin type subtly before choosing.' },
      { title: 'Heated Shiatsu Neck & Shoulder Massager', category: 'Recovery', where: 'Agaro / Amazon', tip: 'A lifesaver after long laptop hours.' },
    ],
    'over-5000': [
      { title: 'Full-Day Luxury Spa & Massage Voucher', category: 'Experience Gift', where: 'Taj / JW / Tattva Spa', tip: 'Wrap the card with an eucalyptus sprig.' },
      { title: 'Sunrise Wake-Up Alarm & Ambient Lamp', category: 'Sleep Wellness', where: 'Philips / Amazon', tip: 'Replaces harsh phone alarms gently.' },
      { title: 'Complete Silk Beauty & Aromatherapy Trunk', category: 'Wellness Luxe', where: 'Boutique wellness brands', tip: 'Personalize the box lid with their name.' },
    ],
  },
  Books: {
    'under-1000': [
      { title: 'Engraved Brass Celestial Bookmark + Paperback', category: 'Reading Gift', where: 'Local bookstores / Etsy', tip: 'Annotate your favorite quote inside the cover.' },
      { title: 'Pastel Sticky Tabs & Book Annotation Kit', category: 'Reader Tools', where: 'Stationery boutiques', tip: 'Include highlighters that do not bleed.' },
      { title: 'Blind Date With a Mystery Book Bundle', category: 'Surprise Read', where: 'Indie bookshops / Instagram', tip: 'Wrap in brown paper with 3 teasing clues.' },
    ],
    '1000-2500': [
      { title: 'Cozy Book Lover Reading Crate', category: 'Curated Kit', where: 'Bookish gift boxes / Etsy', tip: 'Combine tea, bookmark, candle, and socks.' },
      { title: 'Hardcover Special Collector Edition Novel', category: 'Collector Book', where: 'Crossword / Bahrisons / Amazon', tip: 'Add an embossed "From the Library of..." stamp.' },
      { title: 'Clip-On Warm Amber Rechargeable Book Light', category: 'Night Reading', where: 'Amazon / Bookstores', tip: 'Great for late-night reading without harsh glare.' },
    ],
    '2500-5000': [
      { title: 'Curated 3-Month Indie Book Box Subscription', category: 'Book Subscription', where: 'Online book clubs', tip: 'Let them pick their favorite genre on the card.' },
      { title: 'Walnut Lap Desk & Mug Holder for Reading', category: 'Reading Comfort', where: 'Home lifestyle stores', tip: 'Turns any bed into a cozy library nook.' },
      { title: 'Leather-Bound Classic Trilogy Collector Set', category: 'Heirloom Books', where: 'Penguin Clothbound / Barnes & Noble', tip: 'Beautiful spine display on a bookshelf.' },
    ],
    'over-5000': [
      { title: 'Kindle E-Reader with Pastel Fabric Cover', category: 'Digital Library', where: 'Amazon / Croma', tip: 'Include a small gift card for their first 3 ebooks.' },
      { title: 'Architectural Bookshelf Accent Lamp + 5 Classics', category: 'Library Upgrade', where: 'Design stores + Bookstore', tip: 'Stack with ribbon and brass bookends.' },
      { title: 'Premium Fountain Pen & Fine Stationery Vault', category: 'Writer Luxe', where: 'Lamy / William Penn', tip: 'Engrave their initials on the barrel.' },
    ],
  },
  Music: {
    'under-1000': [
      { title: 'Custom Spotify Glass Plaque (Your Song)', category: 'Sentimental Music', where: 'Instagram custom shops / Etsy', tip: 'Pick the song that instantly reminds you of them.' },
      { title: 'Laser-Engraved Wooden Crank Music Box', category: 'Nostalgic Keepsake', where: 'Gift boutiques / Amazon', tip: 'Add a short engraved line inside the lid.' },
      { title: 'Retro Cassette-Style Keychain & Playlist QR', category: 'Fun Music Gift', where: 'Indie creators / Etsy', tip: 'Link the QR to a custom playlist you made.' },
    ],
    '1000-2500': [
      { title: 'Framed Vinyl-Style Custom Lyric Poster', category: 'Music Art', where: 'Custom art shops', tip: 'Highlight one meaningful lyric line.' },
      { title: '17-Key Kalimba Thumb Piano (Pastel Wood)', category: 'Musical Instrument', where: 'Amazon / Music stores', tip: 'Super relaxing and easy to learn in 10 minutes.' },
      { title: 'Minimalist Acrylic Song Display + Night Light', category: 'Decor & Music', where: 'Online custom stores', tip: 'Include a date from a favorite concert or trip.' },
    ],
    '2500-5000': [
      { title: 'Vintage Pastel Bluetooth Radio Speaker', category: 'Audio Tech', where: 'Audio boutiques / Amazon', tip: 'Doubles as adorable aesthetic shelf decor.' },
      { title: 'Concert-Grade Earplugs + Merch Tote Bundle', category: 'Live Music', where: 'Loop / Music stores', tip: 'Must-have for anyone who loves live gigs.' },
      { title: 'Ukulele Starter Kit with Canvas Gig Bag', category: 'Instrument', where: 'Furtados / Bajaao / Amazon', tip: 'Add a beginner chord chart card.' },
    ],
    'over-5000': [
      { title: 'Suitcase Vinyl Record Player + Starter LP', category: 'Collector Music', where: 'Crosley / Audio stores', tip: 'Pair with a classic album they adore.' },
      { title: 'Studio Noise-Cancelling Over-Ear Headphones', category: 'Audiophile', where: 'Sony / JBL / Croma', tip: 'Deep warm sound for long listening sessions.' },
      { title: 'Live Concert / Music Festival Tickets for Two', category: 'Experience Gift', where: 'BookMyShow / Zomato Live', tip: 'Print custom golden-ticket cards to surprise them.' },
    ],
  },
  Decor: {
    'under-1000': [
      { title: 'Minimalist Fluted Ceramic Bud Vase', category: 'Room Decor', where: 'Chumbak / Home Centre / Etsy', tip: 'Pop in a single stem of eucalyptus or rose.' },
      { title: 'Pastel Arch Acrylic Mirror Tray', category: 'Vanity Decor', where: 'Decor boutiques / Amazon', tip: 'Styles perfumes, rings, and candles beautifully.' },
      { title: 'Fairy-Light Glass Jar with Dried Flowers', category: 'Warm Decor', where: 'Local gift shops / DIY', tip: 'Super dreamy on a study desk or bookshelf.' },
    ],
    '1000-2500': [
      { title: 'Everlasting Preserved Dried Flower Bouquet', category: 'Botanical Decor', where: 'Boutique florists / Interflora', tip: 'Zero watering needed — stays pretty for years.' },
      { title: '3D Glow Moon Lamp on Wooden Stand', category: 'Lighting Decor', where: 'Gift stores / Amazon', tip: '16 soft pastel glow modes for cozy nights.' },
      { title: 'Hand-Painted Ceramic Bookends Pair', category: 'Shelf Decor', where: 'Independent ceramic artists', tip: 'Great for desks, shelves, and living rooms.' },
    ],
    '2500-5000': [
      { title: 'Tufted Pastel Accent Rug or Wall Tapestry', category: 'Statement Decor', where: 'H&M Home / Westside / Etsy', tip: 'Instantly warms up minimal bedrooms.' },
      { title: 'Custom Neon Script Name Wall Sign (Warm Glow)', category: 'Personalized Decor', where: 'Custom neon studios', tip: 'Use a nickname or cozy word like "Dream".' },
      { title: 'Artisan Terracotta Table Lamp with Linen Shade', category: 'Lighting', where: 'Fabindia / Nicobar / Home Centre', tip: 'Add a warm 2700K LED bulb in the box.' },
    ],
    'over-5000': [
      { title: 'Framed Oversized Abstract Pastel Canvas', category: 'Gallery Decor', where: 'Online art studios', tip: 'Match soft blush, cream, or coastal teal palettes.' },
      { title: 'Indoor Tabletop Water Fountain (Zen Stone)', category: 'Serene Decor', where: 'Home design stores', tip: 'Brings calming sound to workspaces.' },
      { title: 'Curated Home Styling Box (Throw + Lamp + Vase)', category: 'Luxe Decor', where: 'Nicobar / Pottery Barn', tip: 'Coordinates into an effortless room refresh.' },
    ],
  },
  Personalized: {
    'under-1000': [
      { title: 'Custom Illustrated Polaroid Magnet Set (6 pcs)', category: 'Memory Keepsake', where: 'Printo / Zoomin / Etsy', tip: 'Add short dates and captions below each photo.' },
      { title: 'Name-Engraved Brass Keychain & Charm', category: 'Daily Keepsake', where: 'Custom gift studios', tip: 'Include their lucky number or birthstone charm.' },
      { title: 'Personalized "Open When..." Letter Envelope Set', category: 'Heartfelt DIY', where: 'Handmade / Stationery store', tip: 'Write 6 mini notes for happy, stressed, and sleepy days.' },
    ],
    '1000-2500': [
      { title: 'Custom Night Sky Star Map (Exact Date)', category: 'Celestial Keepsake', where: 'Online star-map creators', tip: 'Choose the exact night you met, birthday, or wedding.' },
      { title: 'Linen Hardcover Custom Photo Memory Book', category: 'Heirloom Album', where: 'Zoomin / VistaPrint / Etsy', tip: 'Leave 10 blank pages at the end for future memories.' },
      { title: 'Embroidered Initial Weekender Canvas Tote', category: 'Custom Fashion', where: 'Independent boutiques', tip: 'Pick their favorite thread color for the lettering.' },
    ],
    '2500-5000': [
      { title: 'Custom Coordinates Gold Bar Bracelet', category: 'Personal Jewelry', where: 'Giva / Etsy / Custom jewelers', tip: 'Engrave the coordinates of a special place.' },
      { title: 'Bespoke Bobblehead or Mini Couple Figurine', category: 'Fun Keepsake', where: 'Online custom studios', tip: 'Use a photo wearing their signature outfit.' },
      { title: 'Monogrammed Leather Travel Organizer Set', category: 'Travel Luxury', where: 'The Messy Corner / DailyObjects', tip: 'Gold-foil initials make it feel truly bespoke.' },
    ],
    'over-5000': [
      { title: 'Fine Custom Engraved Gold-Vermeil Locket', category: 'Heirloom Jewelry', where: 'CaratLane / Tanishq / Etsy', tip: 'Slip two miniature printed photos inside.' },
      { title: 'Custom Framed Family / Couple Oil Portrait', category: 'Fine Art Keepsake', where: 'Commissioned artists', tip: 'Timeless centerpiece for any living room.' },
      { title: 'Personalized Luxury Watch with Back Engraving', category: 'Milestone Gift', where: 'Titan / Daniel Wellington / Fossil', tip: 'Engrave a date or short 4-word motto.' },
    ],
  },
  Gourmet: {
    'under-1000': [
      { title: 'Small-Batch Rose & Pistachio Chocolate Bar Trio', category: 'Artisan Treats', where: 'Paul And Mike / Mason & Co', tip: 'Wrap in parchment with dried rose petals.' },
      { title: 'Gourmet Flavored Popcorn & Hot Cocoa Kit', category: 'Movie Night', where: 'Specialty grocers / Amazon', tip: 'Attach a handwritten movie-night voucher.' },
      { title: 'Artisanal Honey & Masala Chai Sampler Jar', category: 'Pantry Treat', where: 'Vahdam / Organic boutiques', tip: 'Pairs beautifully with a brass spoon.' },
    ],
    '1000-2500': [
      { title: 'Belgian Pastel Chocolate Truffle Box (16 pcs)', category: 'Luxury Sweets', where: 'Smoor / Fantasie / Local chocolatier', tip: 'Order chilled packaging during warm weather.' },
      { title: 'Fresh Parisian Macaron Celebration Box (12 pcs)', category: 'Bakery Gift', where: 'Boutique patisseries / Le15', tip: 'Ideal for bright, Instagram-worthy celebrations.' },
      { title: 'Cheese & Crackers Grazing Starter Board', category: 'Savory Gourmet', where: 'Foodhall / Nature’s Basket', tip: 'Add fig jam and wooden spreaders.' },
    ],
    '2500-5000': [
      { title: 'Grand Artisanal Tasting Hamper (Sweet + Savory)', category: 'Gourmet Basket', where: 'Smoor / Foodhall / Interflora', tip: 'Curate mixes of nuts, truffles, tea, and cookies.' },
      { title: 'Boutique Baking Class & Dessert Tasting Voucher', category: 'Food Experience', where: 'Local culinary studios', tip: 'Fun and memorable to experience together.' },
      { title: 'Luxury Matcha Ceremonial Whisk & Bowl Kit', category: 'Specialty Drinks', where: 'Teabox / Specialty cafés', tip: 'Includes bamboo whisk and silky ceramic bowl.' },
    ],
    'over-5000': [
      { title: 'Chef’s Tasting Dinner Experience for Two', category: 'Fine Dining', where: 'Zomato Gold / Fine dining restaurants', tip: 'Present inside a sealed wax-stamped envelope.' },
      { title: 'Luxury European Chocolate & Tea Trunk', category: 'Collector Gourmet', where: 'Smoor / Royce / Harrods-style', tip: 'A show-stopping gift for big family celebrations.' },
      { title: 'Smart Countertop Herb Garden Kit', category: 'Grow & Cook', where: 'AllThatGrows / Amazon', tip: 'Grow fresh basil and mint indoors year-round.' },
    ],
  },
  Jewelry: {
    'under-1000': [
      { title: 'Dainty Pearl Hair Pins & Mini Studs Duo', category: 'Everyday Jewelry', where: 'Accessorize / Miraggio / Etsy', tip: 'Pack in a blush velvet mini pouch.' },
      { title: 'Minimalist Stacking Rings Set (Gold Tone)', category: 'Fashion Jewelry', where: 'Zara / Nykaa Fashion / Palmonas', tip: 'Adjustable sizing makes gifting stress-free.' },
      { title: 'Pastel Ceramic Ring Dish with Gold Rim', category: 'Jewelry Care', where: 'Home boutiques / Etsy', tip: 'A sweet place to rest daily rings.' },
    ],
    '1000-2500': [
      { title: 'Birthstone Minimalist Pendant Necklace', category: 'Personal Jewelry', where: 'Giva / Palmonas / Etsy', tip: 'Include a tiny card explaining the stone’s meaning.' },
      { title: 'Waterproof Gold-Plated Huggie Hoop Trio', category: 'Timeless Jewelry', where: 'Palmonas / Elinor Jewels', tip: 'Tarnish-free for daily wear.' },
      { title: 'Velvet Travel Jewelry Organizer Case', category: 'Jewelry Storage', where: 'The Messy Corner / Amazon', tip: 'Emboss their initials on the cover.' },
    ],
    '2500-5000': [
      { title: 'Crescent Moon & Star 18k Gold-Vermeil Pendant', category: 'Celestial Jewelry', where: 'Giva / CaratLane / Etsy', tip: 'Subtle dreamy sparkle for everyday outfits.' },
      { title: 'Freshwater Pearl Drop Bracelet in Gift Box', category: 'Classic Jewelry', where: 'Kushals / CaratLane / Pearls boutiques', tip: 'Looks effortless for festive and office wear.' },
      { title: 'Sterling Silver Engraved Charm Bracelet', category: 'Keepsake Jewelry', where: 'Giva / Swarovski / Pandora-style', tip: 'Start with 1 meaningful charm they can add to.' },
    ],
    'over-5000': [
      { title: 'Mother-of-Pearl Minimalist Mesh Dial Watch', category: 'Luxury Timepiece', where: 'Titan Raga / Fossil / Daniel Wellington', tip: 'Timeless milestone piece for special occasions.' },
      { title: '14k Gold Delicate Solitaire Pendant', category: 'Fine Jewelry', where: 'CaratLane / BlueStone / Tanishq', tip: 'Comes with certified authenticity box.' },
      { title: 'Heirloom Glass-Top Multi-Tier Jewelry Box', category: 'Luxury Organizer', where: 'Boutique home & jewelry stores', tip: 'Include a sparkling starter piece inside.' },
    ],
  },
  Footwear: {
    'under-1000': [
      { title: 'Sneaker Cleaning & Protection Care Kit', category: 'Sneaker Care', where: 'Sneakare / Helios / Amazon', tip: 'Pack microfiber cloth + soft brush for their favorite pair.' },
      { title: 'Custom Pastel Flat & Rope Shoelace Pack', category: 'Shoe Styling', where: 'Sneaker boutiques / Amazon', tip: 'Instant glow-up for white sneakers.' },
      { title: 'Memory-Foam Cedarwood Shoe Trees & Deodorizer', category: 'Footwear Care', where: 'Helios / Amazon', tip: 'Keeps leather and canvas shoes crisp and fresh.' },
    ],
    '1000-2500': [
      { title: 'Cloud-Cushion Minimalist Pastel Slides', category: 'Casual Footwear', where: 'Nike / Puma / Crocs / Myntra', tip: 'Pick a soothing cream, sage, or lilac colorway.' },
      { title: 'Clear Stackable Sneaker Display Crate (Set of 2)', category: 'Sneakerhead Gear', where: 'Sneakare / Amazon / Pepperfry', tip: 'Perfect for displaying prized kicks dust-free.' },
      { title: 'Embroidered Canvas Slip-On Loafers', category: 'Everyday Footwear', where: 'Westside / Zara / Myntra', tip: 'Comfortable for college, brunch, and travel.' },
    ],
    '2500-5000': [
      { title: 'Retro Suede Lifestyle Sneakers', category: 'Sneakers', where: 'Puma / Adidas / New Balance / Ajio', tip: 'Check their UK/EU size subtly before ordering.' },
      { title: 'Handcrafted Leather Kolhapuri or Mules', category: 'Artisan Footwear', where: 'Fizzy Goblet / Needledust / Fabindia', tip: 'Pairs beautifully with both ethnic and denim outfits.' },
      { title: 'Lightweight Daily Running Shoes', category: 'Athletic Footwear', where: 'Nike / Asics / Puma / Decathlon', tip: 'Include moisture-wicking ankle socks inside the box.' },
    ],
    'over-5000': [
      { title: 'Limited-Edition Court Sneakers (Neutral Palette)', category: 'Collector Sneakers', where: 'Nike / New Balance / VegNonVeg / Superkicks', tip: 'Pair with a premium sneaker shield protector.' },
      { title: 'Classic Leather Chelsea Boots', category: 'Luxury Footwear', where: 'Clarks / Aldo / Marks & Spencer', tip: 'Timeless staple for winter and evening styling.' },
      { title: 'Custom Hand-Painted Air Force Style Kicks', category: 'Bespoke Footwear', where: 'Independent sneaker artists on Instagram', tip: 'Add their initials or favorite pastel motif on the heel.' },
    ],
  },
  Fashion: {
    'under-1000': [
      { title: 'Silk-Blend Printed Neck Scarf & Hair Ribbon', category: 'Style Accessory', where: 'H&M / Mango / Nykaa Fashion', tip: 'Can be worn in hair, on bags, or around the neck.' },
      { title: 'Minimalist Tortoiseshell Sunglasses', category: 'Eyewear', where: 'Lenskart / H&M / Zara', tip: 'Slip a microfiber pouch with a sweet note.' },
      { title: 'Pastel Corduroy Scrunchie & Claw Clip Box', category: 'Hair Accessories', where: 'Accessorize / Miniso', tip: 'Tie together in a neat organza gift bag.' },
    ],
    '1000-2500': [
      { title: 'Structured Pastel Crossbody Mini Bag', category: 'Handbags', where: 'Miraggio / Charles & Keith / Zara', tip: 'Choose neutral blush, taupe, or ivory.' },
      { title: 'Oversized Knit Cardigan or Waffle Shrug', category: 'Apparel', where: 'Uniqlo / H&M / Westside', tip: 'Easy relaxed sizing makes gifting effortless.' },
      { title: 'Monogrammed Vegan Leather Cardholder', category: 'Everyday Style', where: 'DailyObjects / The Messy Corner', tip: 'Stamp their initials in subtle gold foil.' },
    ],
    '2500-5000': [
      { title: 'Classic Trench or Denim Jacket', category: 'Outerwear', where: 'Zara / Mango / Levi’s', tip: 'An elevated wardrobe piece they’ll wear all year.' },
      { title: 'Signature Designer Eau de Parfum (30–50ml)', category: 'Fragrance', where: 'Zara / Nykaa Luxe / Sephora', tip: 'Opt for soft floral-vanilla or fresh citrus notes.' },
      { title: 'Boutique Woven Tote Bag', category: 'Luxury Bag', where: 'Miraggio / Mango / Guess', tip: 'Tuck a mini lip balm or charm inside.' },
    ],
    'over-5000': [
      { title: 'Cashmere Blend Scarf & Gloves Winter Set', category: 'Luxury Fashion', where: 'Marks & Spencer / Tommy Hilfiger', tip: 'Classic gift box presentation with satin bow.' },
      { title: 'Designer Structured Leather Handbag', category: 'Statement Bag', where: 'Charles & Keith / Coach / Da Milano', tip: 'Pick a versatile everyday silhouette.' },
      { title: 'Personal Wardrobe Styling Session Voucher', category: 'Experience Gift', where: 'Independent fashion stylists', tip: 'Fun, confidence-boosting surprise.' },
    ],
  },
  Fitness: {
    'under-1000': [
      { title: 'Pastel Fabric Resistance Band Trio + Pouch', category: 'Home Fitness', where: 'Decathlon / Boldfit / Amazon', tip: 'Include a tiny card with 5 quick stretch ideas.' },
      { title: 'Insulated Matte Gym Shaker Bottle', category: 'Workout Gear', where: 'Decathlon / MyProtein / Amazon', tip: 'Choose muted sage, lavender, or blush.' },
      { title: 'Silicone Grip Water Bottle with Time Markers', category: 'Hydration', where: 'Amazon / Miniso', tip: 'Motivates hitting daily water goals.' },
    ],
    '1000-2500': [
      { title: 'Double-Wall Stainless Insulated Sports Flask', category: 'Hydration Gear', where: 'Borosil / Milton / Stanley-style', tip: 'Add custom vinyl name lettering.' },
      { title: 'Suede-Top Travel Yoga Mat (6mm)', category: 'Yoga & Pilates', where: 'Decathlon / Boldfit', tip: 'Pair with a cotton carry strap.' },
      { title: 'Foam Roller & Massage Ball Recovery Kit', category: 'Recovery Gear', where: 'Decathlon / Amazon', tip: 'Saves sore muscles after workouts.' },
    ],
    '2500-5000': [
      { title: 'Deep-Tissue Mini Percussion Massage Gun', category: 'Recovery Tech', where: 'Agaro / Cult.fit / Amazon', tip: 'Compact enough for gym bags and travel.' },
      { title: 'Minimalist Smartwatch / Fitness Band', category: 'Fitness Tech', where: 'Amazfit / Fitbit / Noise', tip: 'Choose a soft silicone or fabric band.' },
      { title: 'Premium Gym Duffel Bag with Shoe Compartment', category: 'Sport Bag', where: 'Nike / Puma / Under Armour', tip: 'Separates sneakers cleanly from clothes.' },
    ],
    'over-5000': [
      { title: '3-Month Boutique Pilates / Gym Studio Pass', category: 'Experience Gift', where: 'Cult.fit / Local wellness studios', tip: 'Present as a cute custom wellness voucher.' },
      { title: 'GPS Running Smartwatch', category: 'Pro Fitness Tech', where: 'Garmin / Amazfit / Apple', tip: 'Tracks runs, sleep, and heart rate effortlessly.' },
      { title: 'Adjustable Dumbbell Pair for Home Studio', category: 'Home Gym', where: 'Decathlon / Cult.fit', tip: 'Great space-saving upgrade for daily workouts.' },
    ],
  },
}

const INTEREST_IMAGES = {
  Art: [
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&q=85',
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=900&q=85',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&q=85',
  ],
  Tech: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85',
    'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900&q=85',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=85',
  ],
  Coffee: [
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85',
    'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=900&q=85',
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85',
  ],
  Travel: [
    'https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=85',
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900&q=85',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&q=85',
  ],
  Cozy: [
    'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=900&q=85',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&q=85',
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85',
  ],
  Wellness: [
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900&q=85',
    'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=900&q=85',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&q=85',
  ],
  Books: [
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&q=85',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=900&q=85',
    'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900&q=85',
  ],
  Music: [
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&q=85',
    'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900&q=85',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85',
  ],
  Decor: [
    'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=900&q=85',
    'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=85',
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&q=85',
  ],
  Personalized: [
    'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=900&q=85',
    'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=85',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&q=85',
  ],
  Gourmet: [
    'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=900&q=85',
    'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=900&q=85',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=85',
  ],
  Jewelry: [
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=85',
    'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&q=85',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&q=85',
  ],
  Footwear: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=900&q=85',
  ],
  Fashion: [
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=85',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85',
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&q=85',
  ],
  Fitness: [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=85',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=85',
  ],
}

const getGiftImage = (interest, index = 0) => {
  const bucket = INTEREST_IMAGES[interest] || INTEREST_IMAGES.Personalized
  return bucket[index % bucket.length]
}

const hashString = (str) => {
  let hash = 0
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 100000
  }
  return hash
}

const pickDeterministic = (list, count, seed) => {
  const copy = [...list]
  const start = hashString(seed) % Math.max(1, copy.length)
  const rotated = [...copy.slice(start), ...copy.slice(0, start)]
  return rotated.slice(0, count)
}

const estimatePrice = (budget, index, seed) => {
  const range = BUDGET_META[budget] || BUDGET_META.All
  const span = range.max - range.min
  const offset = ((hashString(`${seed}:${index}`) % 100) / 100) * span
  return Math.round((range.min + offset) / 50) * 50 - 1
}

const matchesWord = (text, keyword) => {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text)
}

const parsePromptHints = (query = '') => {
  const q = query.toLowerCase()
  const detectedInterests = []
  const interestKeywords = {
    Art: ['art', 'arts', 'paint', 'painting', 'sketch', 'draw', 'drawing', 'craft', 'diy', 'creative', 'artist', 'clay'],
    Tech: ['tech', 'gadget', 'gadgets', 'laptop', 'phone', 'desk', 'gaming', 'headphone', 'headphones', 'speaker', 'camera', 'smart'],
    Coffee: ['coffee', 'tea', 'espresso', 'mug', 'cafe', 'chai', 'latte', 'brew'],
    Travel: ['travel', 'trip', 'vacation', 'luggage', 'bag', 'adventure', 'road', 'wanderlust'],
    Cozy: ['cozy', 'warm', 'blanket', 'candle', 'candles', 'winter', 'home', 'soft', 'relax', 'comfort'],
    Wellness: ['wellness', 'spa', 'skincare', 'self-care', 'self care', 'yoga', 'calm', 'bath', 'perfume', 'scent'],
    Books: ['book', 'books', 'read', 'reading', 'novel', 'journal', 'write', 'writing', 'diary', 'stationery', 'pen'],
    Music: ['music', 'song', 'guitar', 'vinyl', 'headphone', 'headphones', 'concert', 'spotify', 'playlist'],
    Decor: ['decor', 'room', 'lamp', 'vase', 'flower', 'flowers', 'aesthetic', 'wall', 'mirror', 'plant'],
    Personalized: ['personal', 'personalized', 'custom', 'name', 'photo', 'memory', 'engrave', 'engraved', 'unique', 'handmade'],
    Gourmet: ['chocolate', 'chocolates', 'food', 'sweet', 'sweets', 'cake', 'macaron', 'snack', 'gourmet', 'bakery', 'treat'],
    Jewelry: ['jewelry', 'jewellery', 'necklace', 'ring', 'bracelet', 'watch', 'pearl', 'earring', 'earrings', 'pendant'],
    Footwear: ['footwear', 'footwears', 'shoe', 'shoes', 'sneaker', 'sneakers', 'boot', 'boots', 'heels', 'sandal', 'sandals', 'kicks', 'loafers', 'slides', 'slippers', 'joggers'],
    Fashion: ['fashion', 'clothes', 'clothing', 'outfit', 'dress', 'jacket', 'bag', 'handbag', 'scarf', 'perfume', 'fragrance', 'style', 'stylish', 'wardrobe', 'sunglasses'],
    Fitness: ['fitness', 'gym', 'workout', 'yoga', 'pilates', 'run', 'running', 'sports', 'sport', 'athlete', 'health', 'exercise'],
  }

  for (const [interest, keywords] of Object.entries(interestKeywords)) {
    if (keywords.some((kw) => matchesWord(q, kw))) {
      detectedInterests.push(interest)
    }
  }

  let detectedBudget = null
  if (/under\s*₹?\s*(500|800|999|1000|1k)|cheap|budget|affordable|low\s*price/.test(q)) {
    detectedBudget = 'under-1000'
  } else if (/(over|above|more\s*than)\s*₹?\s*5000|luxury|premium|expensive/.test(q)) {
    detectedBudget = 'over-5000'
  } else if (/1000|1500|2000|2500/.test(q)) {
    detectedBudget = '1000-2500'
  } else if (/3000|4000|5000|mid/.test(q)) {
    detectedBudget = '2500-5000'
  }

  let detectedRecipient = null
  const recipientMap = {
    Partner: ['partner', 'girlfriend', 'boyfriend', 'wife', 'husband', 'bf', 'gf', 'lover'],
    Friend: ['friend', 'bestie', 'bff', 'buddy', 'roommate'],
    Parents: ['mom', 'mother', 'dad', 'father', 'parent', 'parents', 'papa', 'mummy'],
    Sibling: ['sister', 'brother', 'sibling', 'didi', 'bhai'],
    Colleague: ['colleague', 'coworker', 'boss', 'office', 'manager', 'team'],
    Family: ['family', 'aunt', 'uncle', 'cousin', 'grandma', 'grandpa'],
  }
  for (const [rec, words] of Object.entries(recipientMap)) {
    if (words.some((w) => matchesWord(q, w))) {
      detectedRecipient = rec
      break
    }
  }

  let detectedOccasion = null
  const occasionMap = {
    Birthday: ['birthday', 'bday'],
    Anniversary: ['anniversary'],
    Wedding: ['wedding', 'marriage', 'shaadi', 'bride', 'groom'],
    Graduation: ['graduation', 'grad', 'job', 'promotion', 'farewell'],
    Housewarming: ['housewarming', 'new home', 'flat'],
    Festival: ['diwali', 'christmas', 'holi', 'rakhi', 'eid', 'festival', 'festive'],
    "Valentine's Day": ['valentine', 'valentines', 'romantic'],
    'Just Because': ['surprise', 'just because', 'sorry', 'thank you'],
  }
  for (const [occ, words] of Object.entries(occasionMap)) {
    if (words.some((w) => matchesWord(q, w))) {
      detectedOccasion = occ
      break
    }
  }

  return { detectedInterests, detectedBudget, detectedRecipient, detectedOccasion }
}

export function buildDynamicAdvice({
  occasion = '',
  recipient = '',
  interests = [],
  budget = 'All',
  customNote = '',
  searchQuery = '',
  variation = 0,
}) {
  const combinedText = `${searchQuery} ${customNote}`.trim()
  const hints = parsePromptHints(combinedText)

  const finalOccasion = occasion && occasion !== 'All' ? occasion : hints.detectedOccasion || 'Special Occasion'
  const finalRecipient = recipient && recipient !== 'All' ? recipient : hints.detectedRecipient || 'Someone Special'
  const finalBudget = budget && budget !== 'All' ? budget : hints.detectedBudget || 'All'
  const effectiveBudget = BUDGET_META[finalBudget] ? finalBudget : 'All'
  const budgetKey = effectiveBudget === 'All' ? '1000-2500' : effectiveBudget

  const mergedInterests = Array.from(
    new Set([
      ...(Array.isArray(interests) ? interests : []),
      ...hints.detectedInterests,
    ])
  )

  const activeInterests =
    mergedInterests.length > 0
      ? mergedInterests
      : ['Personalized', 'Cozy', 'Decor', 'Gourmet']

  const seed = `${finalOccasion}|${finalRecipient}|${activeInterests.join(',')}|${effectiveBudget}|${combinedText}|${variation}`

  // Pull varied ideas across the user's selected interests
  const pool = []
  const seenTitles = new Set()

  activeInterests.forEach((interest, idx) => {
    const bucket = INTEREST_IDEAS[interest] || INTEREST_IDEAS.Personalized
    const tierIdeas = bucket[budgetKey] || bucket['1000-2500']
    const picked = pickDeterministic(tierIdeas, 3, `${seed}:${interest}:${idx}`)
    picked.forEach((idea) => {
      if (!seenTitles.has(idea.title)) {
        seenTitles.add(idea.title)
        pool.push({ ...idea, interest })
      }
    })
  })

  // If user selected only 1 interest, blend 3 complementary ideas from Personalized/Occasion flavor
  if (pool.length < 6) {
    const bonusInterests = ['Personalized', 'Gourmet', 'Cozy', 'Decor', 'Wellness'].filter(
      (i) => !activeInterests.includes(i)
    )
    bonusInterests.forEach((interest) => {
      if (pool.length >= 6) return
      const tierIdeas = INTEREST_IDEAS[interest][budgetKey] || INTEREST_IDEAS[interest]['1000-2500']
      const [idea] = pickDeterministic(tierIdeas, 1, `${seed}:bonus:${interest}`)
      if (idea && !seenTitles.has(idea.title)) {
        seenTitles.add(idea.title)
        pool.push({ ...idea, interest })
      }
    })
  }

  // Rotate slightly when variation changes so "Regenerate Fresh Ideas" feels genuinely new
  const rotated =
    variation > 0
      ? [...pool.slice(variation % pool.length), ...pool.slice(0, variation % pool.length)]
      : pool

  const suggestions = rotated.slice(0, 6).map((item, idx) => {
    const price = estimatePrice(effectiveBudget, idx, `${seed}:${item.title}`)
    const noteMention = combinedText
      ? ` Tailored to "${combinedText}".`
      : ''

    return {
      title: item.title,
      category: item.category,
      image: getGiftImage(item.interest, idx),
      estimatedPrice: Math.max(299, price),
      reason: `Picked for your ${finalRecipient.toLowerCase()}’s ${finalOccasion.toLowerCase()} because they love ${item.interest.toLowerCase()}.${noteMention}`,
      personalizationTip: item.tip,
      whereToFind: item.where,
      matchScore: Math.max(82, 98 - idx * 2),
      matchedInterest: item.interest,
    }
  })

  const budgetText = BUDGET_META[effectiveBudget].label
  const interestText =
    activeInterests.length === 1
      ? activeInterests[0]
      : `${activeInterests.slice(0, -1).join(', ')} & ${activeInterests[activeInterests.length - 1]}`

  const advisorSummary = combinedText
    ? `Based on "${combinedText}", I picked ${suggestions.length} fresh ${interestText} gift ideas for your ${finalRecipient.toLowerCase()} (${finalOccasion}, ${budgetText}).`
    : `For your ${finalRecipient.toLowerCase()}’s ${finalOccasion}, here are ${suggestions.length} unique ${interestText} gift ideas tailored to ${budgetText}. Each one comes with a personalization tip and where to find it.`

  return {
    advisorSummary,
    suggestions,
    mode: 'smart-advisor',
  }
}

export async function generateGiftAdviceWithAI(preferences) {
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey) {
    return buildDynamicAdvice(preferences)
  }

  const {
    occasion = 'Special Occasion',
    recipient = 'Someone Special',
    interests = [],
    budget = 'All',
    customNote = '',
    searchQuery = '',
    variation = 0,
  } = preferences

  const budgetLabel = BUDGET_META[budget]?.label || 'Flexible (₹800 – ₹4,500)'

  const prompt = `You are GiftGalaxy AI, a warm, creative, expert gift advisor.
Suggest 6 UNIQUE, specific, creative gift ideas (NOT generic clichés) for this request:
- User prompt / search: ${searchQuery || 'None provided'}
- Occasion: ${occasion}
- Recipient: ${recipient}
- Interests: ${interests.length ? interests.join(', ') : 'Thoughtful surprises'}
- Budget: ${budgetLabel}
- Extra personal note/vibe: ${customNote || 'None provided'}
- Variation seed (give fresh ideas different from previous): ${variation}

Respond ONLY with valid JSON in this exact format:
{
  "advisorSummary": "2 friendly sentences directly explaining your picks for this exact recipient and occasion.",
  "suggestions": [
    {
      "title": "Specific creative gift name",
      "category": "Short category",
      "estimatedPrice": 1499,
      "reason": "1-2 sentences explaining why this specific gift fits their choices.",
      "personalizationTip": "1 practical tip to make it feel extra special when gifting.",
      "whereToFind": "Where to buy or make it (India-friendly)",
      "matchScore": 96,
      "matchedInterest": "Primary interest"
    }
  ]
}`

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.95,
          },
        }),
      }
    )

    if (!response.ok) {
      throw new Error(`Gemini API error ${response.status}`)
    }

    const data = await response.json()
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text
    const parsed = JSON.parse(rawText)

    if (!parsed?.advisorSummary || !Array.isArray(parsed?.suggestions) || !parsed.suggestions.length) {
      throw new Error('Invalid AI JSON response')
    }

    return {
      advisorSummary: parsed.advisorSummary,
      suggestions: parsed.suggestions.slice(0, 6).map((sug, idx) => ({
        ...sug,
        image: sug.image || getGiftImage(sug.matchedInterest || interests[0], idx),
      })),
      mode: 'gemini-ai',
    }
  } catch (err) {
    console.warn('AI API fallback to smart-advisor:', err.message)
    return buildDynamicAdvice(preferences)
  }
}
