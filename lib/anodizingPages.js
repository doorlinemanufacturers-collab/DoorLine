// Three anodizing pages, each with a different search intent and different content. Facts come from the DoorLine website and the owner. No prices or turnaround days are invented.
const WA = '0345 4880180';
const T = (head, rows) => ({ head, rows });

export const ANOD = {
  lahore: {
    path: '/anodizing-in-lahore', showMap: true,
    title: 'Anodizing in Lahore, Pakistan | Aluminium Plant & Quote',
    description: 'Anodizing in Lahore, Pakistan: bring aluminium parts to our plant for gold, bronze, brown, silver or black anodizing. Message ' + WA + ' for a quote.',
    crumb: 'Anodizing in Lahore, Pakistan',
    h1: 'Where Can You Get Anodizing in Lahore, Pakistan?',
    answer: 'You can get anodizing in Lahore, Pakistan at the DoorLine Manufacturers plant on Main China Scheme Road, Qureshi Street, near Allah Ho Hotel. Bring aluminium parts, tell us the colour you want, and we anodize them in gold, bronze, brown, silver or black. Message ' + WA + ' on WhatsApp first for the price, and visit Monday to Saturday between 9 am and 7 pm.',
    fact: 'Only at DoorLine: the plant anodizes its own aluminium handles in-house, including the DL-104, DL-106 and DL-401, and opens the same plant to outside job work from Lahore, Pakistan.',
    sections: [
      { level: 2, q: 'Where Exactly Is the Anodizing Plant in Lahore, Pakistan?', a: 'The plant is on Main China Scheme Road, Qureshi Street, near Allah Ho Hotel, Lahore, Pakistan. It is open Monday to Saturday, 9 am to 7 pm, and closed on Sunday.', bullets: ['Address: Main China Scheme Rd, Qureshi Street, Near Allah Ho Hotel, Lahore, Punjab, Pakistan', 'Hours: Monday to Saturday, 9 am to 7 pm', 'WhatsApp: ' + WA, 'Phone: 0302 4888180'] },
      { level: 2, q: 'Do I Need an Appointment to Bring Parts for Anodizing?', a: 'No formal appointment is needed, but a WhatsApp message before you come helps. We can then check the part, the colour and the quantity and give you a price at the door.', body: ['A photo of the part is enough for a first quote. Bring the real parts when you visit so we can confirm the finish together.'] },
      { level: 2, q: 'What Should I Bring for Anodizing in Lahore, Pakistan?', a: 'Bring the aluminium parts, a sample of the colour you want and the quantity. Parts must be bare aluminium, because anodizing does not work on steel or on parts that are still painted.', bullets: ['The parts to anodize, cleaned of tape, stickers and paint.', 'A colour sample, such as an old handle or frame piece.', 'The quantity, and which side of each part will be visible.', 'The finish you want: gold, bronze, brown, silver or black.'] },
      { level: 2, q: 'Who Uses Anodizing in Lahore, Pakistan?', a: 'Aluminium and glass fabricators, hardware shops, furniture and kitchen makers and small factories use the plant for handles, profiles, fittings and panels.', body: ['If you make or sell aluminium products in the city, you can anodize them to a single colour so every piece matches.'] },
      { level: 2, q: 'How Does Anodizing in Lahore, Pakistan Compare With Sending Parts From Another City?', a: 'Lahore, Pakistan customers can visit the plant and approve the colour in person. Customers in other cities send a photo first, then ship the parts by transport or cargo.', table: T(['', 'Customer in Lahore, Pakistan', 'Customer in another city'], [
        ['First step', 'Message us, then visit', 'Send a photo on WhatsApp'],
        ['Colour approval', 'In person at the plant', 'From a photo or a test piece'],
        ['Getting the parts to us', 'Drop them at the plant', 'Transport or cargo'],
        ['Getting the parts back', 'Collect at the plant', 'Transport or cargo to your city'],
      ]) },
      { level: 2, q: 'How Do I Get an Anodizing Price in Lahore, Pakistan?', a: 'Send a photo, the colour and the quantity on WhatsApp and we reply with the price. The price depends on part size, quantity and colour.', body: ['We do not publish a fixed list, because a handle and a large profile cost differently to anodize.'] },
      { level: 2, q: 'What Do Anodizing Customers Often Miss?', a: 'They often forget to remove paint and tape, to say which face is visible, and to bring a colour sample. These tips come from how parts are racked and anodized.', bullets: ['Remove paint, tape and stickers first. Anodizing needs bare aluminium.', 'Tell us the visible face. Parts hang on racks, and the contact points leave tiny marks that should sit on a hidden side.', 'Bring a real colour sample and look at it in daylight. Colours look different under shop lights.'] },
    ],
  },

  pakistan: {
    path: '/anodizing-in-pakistan',
    title: 'Anodizing in Pakistan | Send Aluminium Parts From Any City',
    description: 'Anodizing in Pakistan from any city: send aluminium parts to our plant in Lahore, Pakistan by transport or cargo. Quote on WhatsApp ' + WA + '.',
    crumb: 'Anodizing in Pakistan',
    h1: 'How Can You Get Anodizing in Pakistan From Any City?',
    answer: 'You can get anodizing in Pakistan from any city by sending your aluminium parts to the DoorLine Manufacturers plant in Lahore, Pakistan. Send a photo and the colour you want on WhatsApp, ' + WA + ', to get the price first. Then ship the parts by transport or cargo, and we return them anodized to your city in gold, bronze, brown, silver or black.',
    fact: 'Only at DoorLine: customers in Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad, Peshawar, Quetta, Sialkot and Gujranwala send aluminium parts to one plant in Lahore, Pakistan, and receive them back in gold, bronze, brown, silver or black.',
    sections: [
      { level: 2, q: 'How Does Anodizing Job Work From Another City Work?', a: 'You send a photo, agree the price on WhatsApp, ship the parts, and we return them anodized. Nothing is shipped before the price and colour are agreed.', table: T(['Step', 'What you do', 'What we do'], [
        ['1', 'Send a photo, size, colour and quantity on WhatsApp', 'Reply with the price'],
        ['2', 'Confirm the colour and the order', 'Confirm the plan'],
        ['3', 'Pack and ship the parts by transport or cargo', 'Receive and check the parts'],
        ['4', 'Wait for the return shipment', 'Anodize, colour, seal and send back'],
      ]) },
      { level: 2, q: 'How Should I Pack Aluminium Parts for Anodizing Transport?', a: 'Wrap each part separately so parts do not rub together, and keep any protective film on until you ship. Scratches made in transport show on the finished surface.', bullets: ['Wrap every part, or separate them with paper or foam.', 'Use a strong box and fill the gaps so parts cannot move.', 'Write your name, phone number and city on the box.', 'Send all parts for one colour together.'] },
      { level: 2, q: 'Which Cities Can Send Parts for Anodizing?', a: 'Every city in Pakistan can send parts. We already serve Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Hyderabad, Peshawar, Quetta, Sialkot and Gujranwala.', body: ['If your city is not listed, send the delivery address on WhatsApp and we will confirm the transport route.'] },
      { level: 2, q: 'What Does Anodizing Cost in Pakistan?', a: 'The cost depends on the size of the parts, the quantity and the colour. We quote the price on WhatsApp after seeing a photo.', bullets: ['Part size and shape', 'Quantity', 'Colour', 'Transport both ways'] },
      { level: 2, q: 'How Long Does Anodizing Take?', a: 'The time depends on the quantity and the colour, so we confirm it when we quote. Ask for the time on WhatsApp before you ship.', body: ['We do not promise a fixed number of days, because a small batch and a large order need different times.'] },
      { level: 2, q: 'Who Sends Parts for Anodizing From Other Cities?', a: 'Aluminium and glass fabricators, hardware dealers, furniture makers and factories send handles, profiles, fittings and panels for anodizing.', body: ['Many of them order a test piece first, approve the colour, and then send the full quantity.'] },
      { level: 2, q: 'What Do Out-of-City Customers Often Miss?', a: 'They often skip the test piece, forget the type of aluminium and mix colours in one box. These tips come from how anodizing batches are run.', bullets: ['Send one test piece first and approve the colour before the full order.', 'Tell us where the aluminium came from. Different aluminium alloys can take the colour slightly differently.', 'Send all parts for one colour in the same shipment, so they are anodized in the same batch.'] },
    ],
  },

  process: {
    path: '/aluminium-anodizing-process-and-colours',
    title: 'Aluminium Anodizing: Process, Colours and Uses Explained',
    description: 'What aluminium anodizing is, how the process works step by step, which colours are possible and how it compares with powder coating.',
    crumb: 'Aluminium Anodizing Explained',
    h1: 'What Is Aluminium Anodizing and Which Colours Are Possible?',
    answer: 'Aluminium anodizing is a process that turns the surface of aluminium into a hard oxide layer that does not peel and can be coloured. Common anodizing colours are gold, bronze, brown, silver and black, and white is usually done by powder coating. Only aluminium can be anodized, so steel parts need a different finish. DoorLine Manufacturers anodizes aluminium in Lahore, Pakistan.',
    fact: 'Only at DoorLine: the same plant colours aluminium in gold, bronze, brown, silver and black, and also offers electrocolouring for bronze and black shades.',
    sections: [
      { level: 2, q: 'What Is Aluminium Anodizing?', a: 'Anodizing uses electric current in an acid bath to grow a hard oxide layer on aluminium. The layer is part of the metal, so it cannot peel like paint.', body: ['Because the layer is porous before it is sealed, it can take colour. After colouring, the pores are sealed to lock the colour in.'] },
      { level: 2, q: 'How Does the Anodizing Process Work Step by Step?', a: 'The parts are cleaned, anodized in the tank, coloured and then sealed. Each step prepares the surface for the next one.', table: T(['Step', 'What happens', 'Why it matters'], [
        ['1. Cleaning', 'Oil and dirt are removed from the aluminium', 'A clean surface gives an even finish'],
        ['2. Anodizing', 'Current builds the oxide layer in the tank', 'Creates the hard surface'],
        ['3. Colouring', 'The porous layer takes dye or metal', 'Gives the colour'],
        ['4. Sealing', 'The pores are closed', 'Locks in the colour and protects the surface'],
      ]) },
      { level: 2, q: 'Which Colours Can Anodized Aluminium Have?', a: 'Gold, bronze, brown, silver and black are the common colours. Bright colours come from dye, and bronze and black can come from electrocolouring.', table: T(['Method', 'Colours', 'Typical use'], [
        ['Dye colouring', 'Gold, brown, silver, black and more', 'Handles, hardware, indoor parts'],
        ['Electrocolouring', 'Bronze and black shades', 'Door and window profiles'],
        ['Natural (clear)', 'Silver metal look', 'Plain modern finish'],
      ]) },
      { level: 2, q: 'What Are the Standard Anodised Aluminium Colours?', a: 'The standard anodised aluminium colours are natural silver, gold, bronze, brown and black. Anodised and anodized are two spellings of the same finish.', table: T(['Colour', 'How it looks', 'Common use'], [
        ['Natural silver', 'Clear, metal look', 'Plain modern profiles and handles'],
        ['Gold', 'Warm gold tone', 'Door handles, decorative hardware'],
        ['Bronze', 'Dark golden brown', 'Door and window profiles'],
        ['Brown', 'Deep brown', 'Profiles and frames'],
        ['Black', 'Matt or satin black', 'Handles, frames, modern interiors'],
      ]) },
      { level: 2, q: 'Is Anodizing Better Than Powder Coating or Electroplating?', a: 'For aluminium parts that must not peel, anodizing is usually the better finish. Powder coating gives more colours, and electroplating coats a part with another metal.', table: T(['', 'Anodizing', 'Powder coating', 'Electroplating'], [
        ['Peels', 'No', 'Can chip at edges', 'Depends on the base metal'],
        ['Colour range', 'Smaller', 'Very wide', 'Metal finishes'],
        ['Works on', 'Aluminium only', 'Most metals', 'Plateable metals'],
      ]) },
      { level: 2, q: 'How Do You Care for Anodized Aluminium?', a: 'Wipe it with a soft damp cloth and mild soap, then dry it. Avoid acid, strong alkaline cleaners and abrasive pads, which can dull the surface.' },
      { level: 2, q: 'What Can and Cannot Be Anodized?', a: 'Aluminium and most aluminium alloys can be anodized. Steel, stainless steel and plastic cannot.', bullets: ['Can: handles, profiles, fittings, panels, trims.', 'Cannot: steel, stainless steel, plastic.', 'Cast aluminium with a lot of silicon can look dull or grey after anodizing.'] },
      { level: 2, q: 'What Problems Can Happen in Anodizing and How Do You Avoid Them?', a: 'The common problems are colour differences between batches, dull cast parts and rack marks. Planning the order avoids most of them.', table: T(['Problem', 'Cause', 'How to avoid it'], [
        ['Colour differs between orders', 'Different batches or alloys', 'Order one colour in one batch'],
        ['Dull or grey surface', 'Cast alloy with high silicon', 'Use extruded aluminium where the look matters'],
        ['Small contact marks', 'Parts hang on racks', 'Tell us the visible face'],
      ]) },
      { level: 2, q: 'What Do Buyers Often Miss About Anodizing?', a: 'They often forget that colour depends on the alloy, that scratches before anodizing show after it, and that anodized parts should be fitted last.', bullets: ['Handle parts carefully before anodizing. Scratches do not disappear and often show more.', 'Match parts from the same supplier, because different aluminium can colour differently.', 'Keep the wrapping on anodized parts until fitting is finished.'] },
    ],
  },
};
