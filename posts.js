/* =====================================================
   ALL BLOG + NEWS POSTS  (newest first)
   To add a post: copy one block, paste it at the TOP, and change the details.
   type  : "blog" or "news"
   image : file name inside the images folder
   body  : each line is one paragraph (you can use <strong>bold</strong>)
   ===================================================== */
var POSTS = [
  {
    id: "health-checkups", type: "blog", image: "check-up.png", alt: "General health check-up",
    title: "Why Regular Health Check-ups Matter", date: "December 5, 2026", author: "Jamii Hospital",
    excerpt: "Many health problems are easier to manage when they are found early. Regular check-ups help you stay on top of your health.",
    body: [
      "A routine check-up is one of the simplest things you can do for your health. It gives a doctor the chance to look at your overall wellbeing, review any worries you may have, and spot problems early, often before you notice any symptoms.",
      "During a check-up you can ask about your diet, exercise, sleep and stress, and find out which vaccinations and screening tests are right for your age. Keeping a note of your blood pressure, weight and any medicines you take helps your doctor give you better advice.",
      "At Jamii Hospital, our <strong>General Medical Services</strong> team provides comprehensive care, including general medicine, specialised care and preventive health programmes. If you have not had a check-up recently, we invite you to book one with us."
    ]
  },
  {
    id: "online-appointments", type: "news", image: "appointment-page.png", alt: "Appointment page",
    title: "Book Your Appointment Online", date: "December 3, 2026", author: "Jamii Hospital",
    excerpt: "You can now request an appointment with Jamii Hospital straight from our website.",
    body: [
      "We are pleased to share that you can now request an appointment with Jamii Hospital straight from our website. There is no need to make a special trip just to book.",
      "Visit our <strong>Appointments</strong> page, choose your preferred date and the service you need, and tell us a little about your visit. Our team will then contact you by phone or email to confirm your appointment.",
      "If you have a medical emergency, please do not wait for an appointment. Call us or come straight to our emergency department, which is ready to respond promptly."
    ]
  },
  {
    id: "family-teeth", type: "blog", image: "dental-care.png", alt: "Dental care",
    title: "Caring for Your Family's Teeth: Healthy Habits", date: "November 25, 2026", author: "Jamii Hospital",
    excerpt: "Healthy teeth start with simple daily habits and regular visits to the dentist.",
    body: [
      "Healthy teeth start with simple daily habits. Brush twice a day with fluoride toothpaste, clean between your teeth, and try to limit sugary snacks and drinks, especially between meals.",
      "Children should see a dentist regularly so that any problems are caught early. Teaching children to brush properly from a young age builds habits that last a lifetime.",
      "Our <strong>Dental Unit</strong> provides routine check-ups, cleaning and specialised treatments in a friendly, comfortable setting. Book a visit for the whole family today."
    ]
  },
  {
    id: "lab-tests", type: "blog", image: "laboratory-services.png", alt: "Laboratory",
    title: "Understanding Common Laboratory Tests", date: "November 10, 2026", author: "Jamii Hospital",
    excerpt: "Blood work and other diagnostic tests help doctors understand what is happening in your body.",
    body: [
      "Laboratory tests help doctors diagnose conditions, monitor treatment and check your general health. They are often the first step in finding out what is happening inside the body.",
      "Always follow your doctor's instructions before a test. For some tests, for example, you may be asked not to eat or drink for several hours beforehand.",
      "Our <strong>Laboratory Services</strong> offer a wide range of diagnostic tests, blood work and pathology services. Ask your doctor which tests are right for you."
    ]
  },
  {
    id: "childhood-vaccinations", type: "blog", image: "child-hospital.png", alt: "Paediatrics",
    title: "Why Childhood Vaccinations Matter", date: "November 2, 2026", author: "Jamii Hospital",
    excerpt: "Vaccines protect children from serious illnesses and help keep the whole community healthy.",
    body: [
      "Routine vaccinations are one of the safest ways to protect your child from serious illnesses. They also help protect other children and the wider community.",
      "Keep your child's clinic card up to date, and speak to a health worker if you are unsure which vaccines are due. If your child has missed a vaccine, it is usually possible to catch up.",
      "Our <strong>Paediatric Services</strong> team provides routine check-ups, vaccinations and treatment for common childhood illnesses, with compassionate care for children and their parents."
    ]
  },
  {
    id: "accepted-insurance", type: "news", image: "equity-afya.png", alt: "Insurance",
    title: "Accepted Insurance Plans", date: "October 25, 2026", author: "Jamii Hospital",
    excerpt: "We accept a wide range of insurance plans to make healthcare more accessible for our patients.",
    body: [
      "We are pleased to inform you that we accept a wide range of insurance plans, making healthcare more accessible for our patients.",
      "Our billing department works closely with various insurance providers to ensure that you receive the maximum benefits available under your plan.",
      "Our accepted insurance plans include: <span class=\"insurance-list\"><strong>APA Insurance, Britam Assurance, Equity Afia, SHA, Jubilee Insurance, M-TIBA, CIC Insurance, Kenbright Insurance and Madison Insurance</strong></span>. Please check with our billing team to confirm whether your specific insurance provider is accepted.",
      "If you have any questions about your coverage or billing, please don't hesitate to contact our billing team for assistance."
    ]
  }  
];