// Built-in copy. Used when Sanity isn't configured yet, or when a field is
// left empty in the studio. Also the source for `studio: npm run seed`.
export const defaults = {
  settings: {
    businessName: 'Root Rise Move',
    phone: '077144 59384',
    email: 'info@rootrisemove.co.uk',
    bookingUrl: 'https://clientportal.uk.zandahealth.com/clientportal/rootrisesportsmassage',
    instagramUrl: 'https://www.instagram.com/rootrise.move/#',
    facebookUrl: 'https://facebook.com/rootrisemove',
  },

  home: {
    introHeading: 'Sports Massage in Darwen',
    introText:
      'Ease tension, recover faster and move better. Book a session with Lauren, a qualified Sports Massage Therapist.',
    therapistHeading: 'Meet Your Therapist',
    therapistBio: [
      "Hi, I'm Lauren, a Sports Massage Therapist in Darwen, Lancashire.",
      "I'm passionate about all things fitness and wellbeing, and I love helping people to feel their best - free from tension and pain, and balanced in both body and mind.",
      "Alongside my work as a Sports Massage Therapist, I'm a certified Aerial Hoop Instructor, Gym Instructor, and I'm currently working towards my Level 3 Personal Trainer qualification. I combine massage techniques, personalised guidance, and tailored sessions to meet your body's unique needs - whether that's recovering from the gym, training for an event, preventing or managing an injury, or simply just to wind down after a busy week.",
    ].join('\n\n'),
    whyHeading: 'Why Sports Massage?',
    whyIntro:
      "Sports massage isn't just for athletes. In fact, it's for anyone who wants to move more freely, feel less tension, and support their overall wellbeing. You might be training hard, recovering from an injury, sitting at a desk for hours each day, or just juggling the demands of everyday life. All of these things can cause aches, tightness, or discomfort. A sports massage helps to ease those areas, improve mobility, and leave your body feeling lighter, more balanced, and ready to take on whatever comes your way.",
    benefits: [
      'Reduce muscle tension & stiffness',
      'Improve recovery & performance',
      'Prevent or manage injuries',
      'Relieve stress & boost wellbeing',
      'Improve mobility & flexibility',
    ],
    whoIntro:
      'Pretty much everyone! Sports massage can help anyone who wants to feel looser, move better, and reduce tension. Some examples include:',
    whoBenefits: [
      { title: 'Athletes & gym-goers', description: "whether you're training for an event, lifting weights, or building endurance" },
      { title: 'Aerialists, pole dancers & other movement artists', description: 'to improve mobility, prevent injuries, and recover faster' },
      { title: 'Musicians & performers', description: 'to ease repetitive strain, tension, and posture-related discomfort' },
      { title: 'Office workers & desk-bound folks', description: 'easing back, neck, and shoulder stiffness' },
      { title: 'Manual workers & tradespeople', description: 'to relieve tight muscles and prevent overuse injuries' },
      { title: 'Busy parents or anyone juggling life', description: 'finding time to relax and recharge' },
      { title: 'Anyone experiencing aches, pains, or stress', description: 'everyday life can affect us all, and massage helps' },
    ],
    whatToExpect: [
      'Every session begins with a consultation to discuss your specific needs, goals, and health history.',
      "This is followed by a physical assessment to understand your body's unique requirements, including posture, range of movement, and any relevant special tests.",
      "I then provide a tailored massage, checking in as needed to ensure your comfort.",
      "You'll also receive aftercare advice to help maintain your results and keep your body moving well.",
    ].join('\n\n'),
    careTipsIntro: 'To get the most out of your sports massage in Darwen.',
    careBefore: 'Hydrate well, have a light meal or snack (but avoid anything heavy), and wear comfortable clothing.',
    careAfter:
      'Drink plenty of water, take it easy on strenuous exercise for the rest of the day, and continue with any stretches, mobility drills, or strengthening exercises recommended during your session to maintain your results.',
    reviewsHeading: 'What Our Clients Say',
    reviewsSubheading: 'Kind words from clients in Darwen and beyond',
  },

  contact: {
    heading: 'Location & Booking',
    location: 'Siren Pole & Aerial, Borough Rd, Darwen, BB3 1PW',
    email: 'lauren.rootrise@outlook.com',
    payment: 'Cash and online payments accepted.',
    cancellationPolicy:
      "Please provide at least 48 hours' notice for cancellations or rescheduling. A 50% deposit is required at the time of booking to secure your appointment. Deposits are non-refundable, but if you need to reschedule, your deposit can be transferred to another appointment within the 48-hour cancellation period.",
    accessibility: [
      'Please note - the treatment room is located down a flight of stairs.',
      'If you have mobility needs or cannot manage stairs, mobile sessions can be arranged. Please contact me to discuss options.',
    ].join('\n\n'),
  },

  faqs: [
    { _id: 'faq-1', question: 'Do I need to be an athlete to book a sports massage?', answer: 'Not at all! Despite its name, Sports Massage is for anyone who wants to reduce pain, improve mobility, or just feel better in their body.' },
    { _id: 'faq-2', question: 'What should I wear for my session?', answer: 'Loose, comfortable clothing is best, and you can always bring a pair of shorts with you. You might need to adjust or remove layers depending on the area being treated, but towels and blankets are used to ensure comfort and privacy.' },
    { _id: 'faq-3', question: 'Is sports massage painful?', answer: 'Some pressure or mild discomfort is completely normal during a sports massage treatment, but it should never be unbearable. I will always check-in with you and work within your pain threshold and comfort level.' },
    { _id: 'faq-4', question: 'How long should I book - 60 or 90 minutes?', answer: "A 60 minute session is ideal for general maintenance, recovery, or focusing on one main area of tension.\n\nA 90 minute session covers multiple areas or allows a full body approach, ideal if you're training intensely or just want that extra bit of relaxation.\n\nContact me if you're undecided about which appointment you should book." },
    { _id: 'faq-5', question: 'How often should I get a sports massage?', answer: 'This all depends on your goals! Some people benefit from monthly maintenance, while others book weekly sessions for recovery and performance. We will always discuss this in your appointment.' },
    { _id: 'faq-6', question: 'What happens in my first appointment?', answer: "We'll start with an initial consultation to discuss your needs and health history. This is then followed by specific assessments, including posture, range of movement, and any other relevant tests, to understand your body's unique requirements. From there, I'll create a tailored massage plan targeting your areas of tension, supporting recovery, and improving mobility. Throughout the session, I'll check in with you to ensure pressure and techniques are comfortable, and I'll provide aftercare advice and programmes to help you maintain the benefits." },
    { _id: 'faq-7', question: 'Do you offer packages and memberships?', answer: 'Yes! I offer flexible packages (3–5 sessions) and memberships (monthly massages at a discounted rate). Please see the Packages & Memberships section of the website.' },
    { _id: 'faq-8', question: 'How do I get a membership?', answer: 'Sign up directly with me. Memberships renew monthly, giving you a massage each month at a reduced rate. You can upgrade or cancel anytime.' },
    { _id: 'faq-9', question: 'Do you offer gift vouchers?', answer: 'Yes! Perfect for birthdays, Christmas, or treating someone special.' },
  ],

  reviews: [
    {
      _id: 'review-1',
      name: 'Ryan Corbett',
      subtitle: '',
      rating: 5,
      text: "I’ve been seeing Lauren for sports massage and I can’t recommend her enough. I came in with a bad shoulder, plus ongoing pain in my feet and calves, and the difference she’s made is incredible. She has a real understanding of how the body works, quickly found the root of the problems, and tailored each session to target the areas I needed most. Not only has she helped relieve the pain, but she’s also given me advice on how to prevent it coming back. Lauren is professional, friendly, and clearly passionate about what she does — exactly what you want in a therapist. If you’re dealing with aches, pains, or sports-related issues, go and see her!",
    },
  ],

  // Images come from the bundled assets until you upload replacements in Sanity.
  gallery: [],
}

export const GALLERY_CATEGORIES = ['Custom Bags', 'Corner Pads', 'Ring Covers', 'Rope Spacers', 'Rope Covers']
