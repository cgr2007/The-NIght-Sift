const modules = [
  {
    id: "skin",
    icon: "◌",
    title: "Skin Integrity",
    subtitle: "Read the skin, not just the colour.",
    source: "Altered Skin Integrity",
    story: {
      place: "Dermatology bay · 19:10",
      scene: "Your first patient is Nora, who has recurring itchy patches at her wrists and in the creases of her elbows. She says the flare began after she changed soaps. The affected areas look darker and drier than her usual skin tone.",
      quote: "“It keeps me awake. I thought it was just dry skin, but it’s getting worse.”",
      patient: "N",
      question: "What is the best first response?",
      choices: [
        { text: "Ask about onset, itch, triggers, previous episodes and treatments; assess texture, distribution and impact on sleep.", correct: true, feedback: "You collect a person-centred skin history and assess changes from Nora’s baseline. Skin conditions can look different across skin tones, so include texture, warmth, swelling and symptoms." },
        { text: "Identify the condition from colour alone and recommend a treatment immediately.", correct: false, feedback: "Colour alone is not enough to assess a skin condition. Ask about symptoms, history, exposures and treatments, and assess the skin in context." },
        { text: "Tell Nora to stop all skin care products without asking what she uses.", correct: false, feedback: "A focused history helps identify possible irritants while avoiding unsupported assumptions. Ask what products she uses and what has helped or worsened symptoms." }
      ],
      followups: [
        {
          place: "Dermatology bay · 19:28",
          scene: "Nora tells you the itching is worse at night. On closer assessment, the patches are dry and scratched, but she has no fever and feels otherwise well.",
          quote: "“I’ve been using a scented cream. It stings when I put it on.”",
          question: "What should you explore before agreeing a care plan?",
          choices: [
            { text: "Ask about the cream and other exposures, assess the affected skin and check for broken areas or signs of infection.", correct: true, feedback: "You connect the symptom pattern to possible irritants while checking skin integrity and signs that would change the urgency of care." },
            { text: "Assume every itchy rash is infected and start an antibiotic.", correct: false, feedback: "Itch alone does not establish infection. Assess the skin and history, then involve the appropriate clinician." },
            { text: "Tell Nora to ignore the stinging because all creams do that.", correct: false, feedback: "A stinging product may be irritating. Ask what it is and how she uses it rather than dismissing the symptom." }
          ]
        },
        {
          place: "Dermatology bay · 19:46",
          scene: "The assessment is complete. Nora wants to know how she can sleep better and avoid another flare. You are preparing a plan with the supervising nurse.",
          quote: "“What should I look out for when I get home?”",
          question: "Which response best supports Nora’s next steps?",
          choices: [
            { text: "Agree a simple skin-care plan with the clinical team, review prescribed treatment use and explain when to seek help for worsening or infected skin.", correct: true, feedback: "A shared plan addresses symptoms, trigger reduction, correct treatment use and safety-netting without promising a diagnosis or outcome." },
            { text: "Promise the rash will clear by morning and no follow-up is needed.", correct: false, feedback: "Avoid guarantees. Explain the expected plan and arrange review if symptoms persist or worsen." },
            { text: "Give the same skin-care advice to every patient without checking Nora’s preferences.", correct: false, feedback: "Skin care should fit the person’s needs, products, preferences and prescribed plan." }
          ]
        }
      ],
      ending: "Nora leaves with a clearer plan, a way to monitor her skin and a follow-up route if symptoms worsen."
    },
    lessons: [
      { title: "Skin barrier and assessment", points: [
        "The epidermis and dermis protect the body. Inflammation, infection, moisture, irritants, pressure, friction, scratching, ageing and UV exposure can compromise skin integrity.",
        "Ask where and when a change started, how it has evolved, symptoms and severity, previous episodes, triggers, treatments, allergies, medicines and relevant health or work history.",
        "Assess distribution, texture, dryness, warmth, swelling, pain and itch alongside colour change from the person’s usual skin tone. Appearance varies across skin tones."
      ]},
      { title: "Dermatitis and psoriasis", points: [
        "Atopic dermatitis involves skin-barrier dysfunction and inflammation. Dryness and itch can drive an itch–scratch cycle, further damaging the barrier.",
        "Irritant contact dermatitis follows direct exposure to irritants such as repeated wet work, soaps or detergents. Incontinence-associated dermatitis is linked to prolonged urine or faeces exposure and moisture.",
        "Psoriasis is a chronic immune-mediated condition. Plaques may be scaly; it can affect nails and joints as well as skin. Stress and other triggers may contribute to flare-ups."
      ]},
      { title: "Shingles and skin cancer", points: [
        "Shingles is reactivation of varicella-zoster virus and commonly causes a painful, blistering rash. Cover lesions where possible and follow local infection-control advice, especially around people at higher risk.",
        "Use the ABCDE guide when noticing a changing pigmented lesion: Asymmetry, Border irregularity, Colour variation, Diameter or change in size, and Evolution. A concerning lesion needs clinical assessment.",
        "Widespread pustular or erythrodermic psoriasis and signs of serious infection require urgent clinical escalation."
      ]},
      { title: "Nursing support", points: [
        "Agree care goals, explain skin care in clear language, support prescribed treatment use and review response. Emollients can support dry skin; follow product and local fire-safety guidance.",
        "Persistent itch, pain, visible skin changes and sleep disruption can affect wellbeing. Listen without judgement and include the person in decisions."
      ]}
    ],
    quiz: {
      type: "multi",
      typeLabel: "Select all that apply",
      prompt: "Nora’s assessment is incomplete. Which details would help you build a holistic skin history?",
      options: ["When the change began and how it has progressed", "Itch, pain, burning and effect on sleep", "Recent products, work exposures and treatments tried", "The patient’s skin colour as the only diagnostic clue"],
      answer: [0, 1, 2],
      explanation: "A useful history combines the timeline, symptoms and impact, possible triggers, previous episodes, treatments and relevant medical context. Do not rely on skin colour alone."
    },
    cards: [
      ["What is the itch–scratch cycle?", "Itch leads to scratching; scratching damages the barrier and can worsen inflammation and itch."],
      ["What does ABCDE help you notice?", "Asymmetry, Border irregularity, Colour variation, Diameter or size change, and Evolution of a pigmented lesion."]
    ]
  },
  {
    id: "eye",
    icon: "◉",
    title: "Eye Care & Cataract",
    subtitle: "Make the unfamiliar feel safer.",
    source: "The Eye · Part 1",
    story: {
      place: "Day surgery · 20:05",
      scene: "Mr Byrne is waiting for cataract surgery. He has reduced vision, seems unsure where the call bell is and is worried about what he will feel during the procedure.",
      quote: "“I can’t see the signs properly. Will I feel everything they’re doing?”",
      patient: "B",
      question: "How do you make this moment safer and more person-centred?",
      choices: [
        { text: "Introduce yourself, explain the next steps, orient him to the room and call bell, and invite questions about the procedure.", correct: true, feedback: "Clear communication, orientation and reassurance support safety and reduce anxiety. Explain expected sensations using the care team’s approved information." },
        { text: "Move his belongings so the room looks tidy, without telling him.", correct: false, feedback: "A predictable environment matters. Tell a person with reduced vision before moving belongings and keep essentials and the call bell within reach." },
        { text: "Reassure him that cataract surgery never has complications.", correct: false, feedback: "Avoid absolute promises. Give balanced information within your role and invite questions for the clinical team." }
      ],
      followups: [
        {
          place: "Day surgery · 20:22",
          scene: "Mr Byrne says the explanation helped. He is ready to move to theatre, but the call bell and his glasses are no longer where he expects them.",
          quote: "“Could you tell me where my things are before I stand?”",
          question: "How do you help him move safely?",
          choices: [
            { text: "Explain the route, locate his belongings and call bell together, and offer the level of assistance he needs.", correct: true, feedback: "You make the environment predictable, check what support he wants and preserve his independence and safety." },
            { text: "Take his arm and start walking without warning him.", correct: false, feedback: "Unexpected touch or movement can be disorienting. Explain first and ask how he prefers to be guided." },
            { text: "Tell him to wait alone because staff are busy.", correct: false, feedback: "He has asked for help to orient himself. Respond to the safety concern and arrange appropriate assistance." }
          ]
        },
        {
          place: "Recovery · 21:18",
          scene: "After surgery, Mr Byrne reports a sudden increase in eye pain and says his vision is much worse than it was earlier.",
          quote: "“Something feels different. The pain is getting stronger.”",
          question: "What is the safest next action?",
          choices: [
            { text: "Assess him promptly and escalate the new pain and visual change to the eye-care team.", correct: true, feedback: "New or worsening pain and vision change after surgery need prompt clinical review. Do not dismiss them as routine recovery." },
            { text: "Tell him all pain and reduced vision are expected and leave him to rest.", correct: false, feedback: "Avoid reassuring without assessment. A change in symptoms should be reported and reviewed." },
            { text: "Give an unprescribed eye drop and reassess tomorrow.", correct: false, feedback: "Do not give unprescribed treatment. Assess and escalate within your role and local postoperative pathway." }
          ]
        }
      ],
      ending: "Mr Byrne is oriented, heard and safely reviewed when his symptoms change."
    },
    lessons: [
      { title: "Assessment and communication", points: [
        "Ask about current visual changes, eye history, glasses or contact lenses, family history and relevant health conditions. Observe appearance, discharge, swelling, redness and pupil response as appropriate.",
        "Visual screening may include distance or near charts and colour vision testing; eye examination tools and referral depend on the presentation.",
        "For a person with visual impairment, introduce yourself, explain before touching, orient them to the environment, keep the call bell accessible and promote independence."
      ]},
      { title: "Cataract", points: [
        "A cataract is clouding of the lens. It commonly causes gradual blurred vision, glare and reduced visual acuity; people may feel that glasses are dirty or no longer effective.",
        "Cataracts are treated with surgery when the impact on vision and daily life warrants it. Nursing care includes pre-operative assessment, clear explanations, support with anxiety and post-operative observation.",
        "Give discharge advice from the treating team, including how to use prescribed eye medicines and when to seek review."
      ]},
      { title: "Eye medicines and safety", points: [
        "Eye drops and ointments are medicines: check the relevant medication rights, prescription, patient identity, allergies and local administration procedure.",
        "Explain the steps, protect privacy, avoid touching the dropper tip to the eye or surrounding surfaces and document administration and response according to policy."
      ]}
    ],
    quiz: {
      type: "mcq",
      typeLabel: "Single best answer",
      prompt: "Which description best fits a cataract?",
      options: ["Clouding of the lens, often causing gradual blurred vision and glare", "Sudden severe eye pain with a red eye and nausea", "Gradual loss of peripheral vision due to optic nerve damage"],
      answer: 0,
      explanation: "A cataract is clouding of the lens and often causes gradual visual blurring and glare. Sudden severe pain and a red eye are urgent warning features, not typical cataract symptoms."
    },
    cards: [
      ["What should you do before moving a visually impaired patient’s belongings?", "Explain what you are doing, agree the new location and keep essential items and the call bell easy to find."],
      ["What is a cataract?", "Clouding of the eye’s lens, often causing gradual blurred vision, glare and reduced visual acuity."]
    ]
  },
  {
    id: "glaucoma",
    icon: "◉",
    title: "Glaucoma",
    subtitle: "Spot the quiet threat — and the emergency.",
    source: "The Eye · Part 2",
    story: {
      place: "Urgent assessment room · 21:15",
      scene: "Two people arrive with eye concerns. One describes slowly worsening side vision over months and no pain. The other has a suddenly painful red eye, blurred vision, nausea and vomiting.",
      quote: "“The pain came on quickly. I can see halos around the lights and feel sick.”",
      patient: "P",
      question: "Which presentation needs immediate emergency escalation?",
      choices: [
        { text: "The sudden painful red eye with blurred vision, halos and nausea.", correct: true, feedback: "This pattern is concerning for acute angle-closure glaucoma, a sight-threatening emergency. Escalate immediately according to local emergency pathways." },
        { text: "The painless, gradual change in peripheral vision only.", correct: false, feedback: "Gradual painless peripheral loss can occur with chronic open-angle glaucoma and still needs assessment, but sudden painful red eye with nausea is the emergency pattern." },
        { text: "Neither; both can wait for a routine appointment.", correct: false, feedback: "Acute angle-closure glaucoma is time-critical. Sudden eye pain, redness and visual change require immediate assessment." }
      ],
      followups: [
        {
          place: "Urgent assessment room · 21:22",
          scene: "The acute presentation has been escalated. The person with gradual peripheral vision loss asks whether they can stop their prescribed drops because they feel fine.",
          quote: "“If I can’t feel glaucoma, maybe the drops aren’t doing anything?”",
          question: "What is the most helpful explanation?",
          choices: [
            { text: "Explain that open-angle glaucoma can progress silently, reinforce the prescribed plan and offer to review technique or concerns with the clinician.", correct: true, feedback: "The condition can be painless and gradual. Supporting understanding, treatment technique and follow-up helps protect vision." },
            { text: "Tell them to stop the drops until they notice a change.", correct: false, feedback: "Waiting for symptoms can allow avoidable damage. They should discuss concerns with the prescribing clinician before changing treatment." },
            { text: "Say the drops restore vision already lost.", correct: false, feedback: "Treatment aims to reduce pressure and slow further damage; do not promise restored vision." }
          ]
        },
        {
          place: "Urgent assessment room · 21:36",
          scene: "The acute patient is being transferred for specialist care. Their partner is frightened and asks what will happen next.",
          quote: "“Will they lose their sight tonight?”",
          question: "How should you respond?",
          choices: [
            { text: "Acknowledge the fear, explain that urgent specialist treatment is being arranged and keep the patient and partner updated within your role.", correct: true, feedback: "You avoid false certainty while explaining the urgency, supporting the patient and keeping communication clear." },
            { text: "Guarantee that vision will be completely restored.", correct: false, feedback: "Do not promise an outcome. Be honest, compassionate and focused on timely care." },
            { text: "Avoid answering and leave without arranging an update.", correct: false, feedback: "Acknowledge the concern and explain who will provide the next update." }
          ]
        }
      ],
      ending: "The acute presentation reaches specialist care quickly, while the person with chronic glaucoma receives support to continue follow-up."
    },
    lessons: [
      { title: "Open-angle glaucoma", points: [
        "Chronic primary open-angle glaucoma is often painless and progresses slowly. Peripheral vision may be lost before the person notices a problem.",
        "Risk factors include increasing age and family history, among others. Diagnosis and monitoring require specialist eye assessment.",
        "Treatment aims to reduce intraocular pressure and slow further damage. Eye drops, laser treatment or surgery may be used; ongoing adherence and follow-up matter."
      ]},
      { title: "Acute angle-closure glaucoma", points: [
        "A sudden rise in intraocular pressure can cause severe eye pain, a red eye, blurred vision or halos, headache, nausea and vomiting.",
        "Treat this presentation as an emergency and escalate immediately through local pathways to help preserve sight.",
        "Do not delay urgent review while trying to distinguish it from a routine chronic eye complaint."
      ]},
      { title: "Nursing support", points: [
        "Explain the condition and plan in plain language, acknowledge fear about sight loss and support the person with treatment routines.",
        "Check prescribed eye medicines and administration technique. Encourage follow-up and discuss practical support for daily activities when vision is affected."
      ]}
    ],
    quiz: {
      type: "tf",
      typeLabel: "True or false",
      prompt: "Chronic open-angle glaucoma may progress without pain, and peripheral vision can be affected gradually.",
      options: ["True", "False"],
      answer: 0,
      explanation: "True. Chronic open-angle glaucoma can be painless and gradual, which is why specialist assessment, monitoring and adherence to the treatment plan are important."
    },
    cards: [
      ["What is the classic warning pattern for acute angle-closure glaucoma?", "Sudden severe eye pain, red eye, blurred vision or halos, often with headache, nausea or vomiting. It is an emergency."],
      ["Why can chronic open-angle glaucoma be hard to notice?", "It is often painless and gradual; peripheral vision may be affected before the person notices a change."]
    ]
  },
  {
    id: "retina",
    icon: "◎",
    title: "Retina & Vision",
    subtitle: "Central vision, diabetes and early detection.",
    source: "The Eye · Part 3",
    story: {
      place: "Community clinic · 22:00",
      scene: "A patient with diabetes says reading has become harder and reports new floaters. They are unsure whether to attend their next retinal screening because their vision was fine last year.",
      quote: "“It was checked last year. Do I really need another appointment?”",
      patient: "R",
      question: "What is the safest, most helpful response?",
      choices: [
        { text: "Encourage them to report the new visual symptoms promptly and explain that regular retinal screening remains important.", correct: true, feedback: "New floaters or visual changes need timely clinical assessment. Screening can detect diabetic retinal changes early, even before symptoms appear." },
        { text: "Tell them to wait for the next screening because the last one was normal.", correct: false, feedback: "A previous normal screen does not assess new symptoms. Encourage prompt assessment and continued scheduled screening." },
        { text: "Reassure them that floaters always mean age-related macular degeneration.", correct: false, feedback: "Floaters can have different causes. Avoid diagnosing from one symptom; arrange assessment and explain the importance of screening." }
      ],
      followups: [
        {
          place: "Community clinic · 22:16",
          scene: "You learn the floaters started today. The patient has not had pain, but says the change is new and distracting.",
          quote: "“It’s like little shadows moving when I look around.”",
          question: "What should you do with this new information?",
          choices: [
            { text: "Record the onset and associated symptoms, then arrange prompt clinical assessment rather than waiting for routine screening.", correct: true, feedback: "A new visual symptom needs assessment on its own merits. Screening does not replace review of an acute change." },
            { text: "Assume it is diabetic retinopathy and wait for the next screening date.", correct: false, feedback: "Do not diagnose from one symptom or defer a new change to routine screening." },
            { text: "Ask the patient to drive home and monitor it for several weeks.", correct: false, feedback: "Do not recommend unsafe activity or delay assessment of a new visual symptom." }
          ]
        },
        {
          place: "Community clinic · 22:34",
          scene: "The patient agrees to be assessed and asks what they can do to protect their vision long term.",
          quote: "“If this settles, how do I keep on top of it?”",
          question: "Which advice is most appropriate?",
          choices: [
            { text: "Keep scheduled retinal screening and diabetes follow-up, and report any new or sudden visual changes promptly.", correct: true, feedback: "Screening supports early detection, while new symptoms still need prompt assessment between appointments." },
            { text: "Skip future screens if your vision feels normal.", correct: false, feedback: "Some retinal changes are silent early. Follow the screening interval recommended by the local programme." },
            { text: "Only seek help if both eyes become painful.", correct: false, feedback: "Pain is not required for important retinal or macular changes. Report visual symptoms promptly." }
          ]
        }
      ],
      ending: "New floaters are assessed promptly, and the patient understands why screening still matters when vision seems normal."
    },
    lessons: [
      { title: "Age-related macular degeneration", points: [
        "Age-related macular degeneration (AMD) affects the macula and central vision. People may notice difficulty reading, central blur or distortion.",
        "Dry AMD is more common and often progresses gradually. Wet AMD involves abnormal new vessels that can leak or bleed and may cause more rapid central visual change.",
        "Risk factors include increasing age, smoking, cardiovascular risk factors and family history. Encourage appropriate eye assessment and support practical visual aids.",
        "Support people with investigations, follow-up, practical visual aids and discussion of fears. Sudden or marked changes need prompt clinical assessment."
      ]},
      { title: "Diabetic retinopathy", points: [
        "Diabetes can damage small retinal blood vessels. Early stages may have no symptoms; more advanced disease can affect vision.",
        "Risk is influenced by factors such as diabetes duration, glucose control and blood pressure. Encourage attendance at the retinal screening programme and ongoing diabetes care.",
        "New floaters, flashes, blurred vision or other sudden visual changes should be reported promptly rather than waiting for routine screening."
      ]},
      { title: "Living with visual change", points: [
        "Ask how vision affects reading, mobility and daily activities. Offer good lighting, visual aids and clear verbal orientation where appropriate.",
        "Explain investigations and treatment in accessible language. Support follow-up and the person’s independence."
      ]}
    ],
    quiz: {
      type: "multi",
      typeLabel: "Select all that apply",
      prompt: "Which statements about retinal health are accurate?",
      options: ["Diabetic retinopathy may be present before a person notices symptoms.", "New visual symptoms should be reported rather than deferred to a routine screen.", "AMD can affect central vision and make reading difficult.", "A normal screening result means a person never needs another screen."],
      answer: [0, 1, 2],
      explanation: "Diabetic retinopathy may be asymptomatic early, new symptoms need assessment, and AMD affects central vision. Continue screening at the interval recommended by the local programme."
    },
    cards: [
      ["Which part of vision is mainly affected by AMD?", "Central vision, because AMD affects the macula."],
      ["Why keep retinal screening appointments if vision feels normal?", "Some diabetic retinal changes cause no symptoms in early stages; screening can identify them before noticeable vision loss."]
    ]
  },
  {
    id: "nose",
    icon: "⌁",
    title: "Nose & Sinuses",
    subtitle: "First aid, focused assessment and self-care.",
    source: "Nose",
    story: {
      place: "Walk-in clinic · 22:40",
      scene: "Sam arrives with an active nosebleed and looks anxious. They feel a little light-headed and keep tilting their head backwards to stop the blood.",
      quote: "“I’m swallowing blood. Should I lie back?”",
      patient: "S",
      question: "What is the best immediate first-aid action while you assess and get help as needed?",
      choices: [
        { text: "Help Sam sit upright, lean forward and pinch the soft part of the nose continuously; assess for deterioration and escalate if needed.", correct: true, feedback: "Leaning forward reduces blood running into the throat. Firm continuous pressure over the soft part of the nose is standard first aid; light-headedness or ongoing heavy bleeding requires urgent assessment." },
        { text: "Ask Sam to tilt their head back and swallow any blood.", correct: false, feedback: "Tilting back can allow blood to run into the throat and be swallowed or aspirated. Support a forward-leaning position and assess airway, breathing and circulation." },
        { text: "Ask Sam to blow the nose hard to clear the blood before applying pressure.", correct: false, feedback: "Forceful blowing can disturb clotting. Use continuous pressure and follow local first-aid guidance." }
      ],
      followups: [
        {
          place: "Walk-in clinic · 22:47",
          scene: "Sam is leaning forward and you are applying pressure. They still feel light-headed and the bleeding has not settled.",
          quote: "“I’m feeling weaker. It’s still going.”",
          question: "What is your priority now?",
          choices: [
            { text: "Reassess airway, breathing, circulation and observations; call for urgent clinical help and monitor for deterioration.", correct: true, feedback: "Ongoing bleeding with light-headedness may signal significant blood loss. Escalate promptly and monitor the person." },
            { text: "Leave Sam alone to find more supplies.", correct: false, feedback: "Do not leave a potentially deteriorating patient without support. Call for help and maintain observation." },
            { text: "Ask Sam to lie flat and swallow the blood.", correct: false, feedback: "This can worsen blood running into the throat. Keep the person forward and assess the airway." }
          ]
        },
        {
          place: "Walk-in clinic · 23:02",
          scene: "The bleeding is controlled and Sam is stable after assessment. They ask how to reduce the chance of another minor nosebleed at home.",
          quote: "“What should I do if it starts again?”",
          question: "What teaching best supports safe self-care?",
          choices: [
            { text: "Explain forward positioning and continuous pressure, avoiding nasal trauma, and when persistent bleeding or illness needs urgent help.", correct: true, feedback: "You reinforce practical first aid, prevention and clear safety-netting." },
            { text: "Tell Sam to tilt their head back and blow hard until it clears.", correct: false, feedback: "Tilting back and forceful blowing are not appropriate first aid." },
            { text: "Advise Sam never to seek help for a nosebleed.", correct: false, feedback: "Persistent, heavy or concerning bleeding needs medical assessment." }
          ]
        }
      ],
      ending: "Sam is stabilised, the concern is handed over and they leave with first-aid advice and clear warning signs."
    },
    lessons: [
      { title: "Epistaxis: assessment and first aid", points: [
        "Assess airway, breathing and circulation; note duration, amount, recurrence, trauma, medicines such as anticoagulants and relevant history. Monitor observations and consciousness if indicated.",
        "For a minor nosebleed, sit the person upright, lean them forward and pinch the soft part of the nose continuously according to local first-aid guidance. Do not tilt the head back.",
        "Escalate persistent or heavy bleeding, light-headedness, signs of circulatory compromise, blood threatening the airway or deterioration. Document response and hand over concerns."
      ]},
      { title: "Polyps, rhinitis and sinusitis", points: [
        "Nasal polyps are usually benign mucosal growths and can cause persistent blockage, reduced sense of smell and mouth breathing. Ask about asthma, allergies and medication sensitivity.",
        "Rhinitis causes nasal symptoms and can be triggered by allergens or irritants. Trigger reduction and correct use of prescribed treatments may help.",
        "Sinusitis involves inflammation of the sinuses. Allergies, irritants and narrowed nasal passages can make drainage harder. Worsening illness or eye swelling/visual changes needs prompt assessment."
      ]},
      { title: "Rhinoplasty and nursing care", points: [
        "Rhinoplasty may be undertaken for appearance or function, such as addressing nasal obstruction or trauma; septoplasty specifically corrects a deviated septum.",
        "After nasal surgery, follow the treating team’s instructions, support comfort and oral care, and advise against forceful nose blowing during the instructed recovery period.",
        "For nasal drops or swabs, explain the procedure, obtain consent, use hand hygiene and follow the prescribed technique and local specimen-collection policy. Label and transport specimens as directed."
      ]}
    ],
    quiz: {
      type: "order",
      typeLabel: "Put in order",
      prompt: "Put these first-aid actions for a nosebleed in the best order.",
      options: ["Pinch the soft part of the nose continuously.", "Help the person sit upright and lean forward.", "Monitor the person and seek urgent help if bleeding persists or they deteriorate."],
      answer: [1, 0, 2],
      explanation: "Position the person forward, apply firm continuous pressure and monitor. Escalate if bleeding is persistent/heavy, the person is unwell or the airway is at risk."
    },
    cards: [
      ["Why should a person with a nosebleed lean forward?", "To reduce blood flowing into the throat, where it could be swallowed or enter the airway."],
      ["What should you assess in a patient with significant epistaxis?", "Airway, breathing, circulation, duration and amount of bleeding, medicines/history, observations and signs of deterioration."]
    ]
  },
  {
    id: "reproductive",
    icon: "✿",
    title: "Reproductive Health",
    subtitle: "Respect, privacy and early recognition.",
    source: "Female Reproductive Health · Part 2",
    story: {
      place: "Women’s health clinic · 23:20",
      scene: "Leah, 58, says she has noticed vaginal bleeding after more than a year without periods. She looks embarrassed and asks if this is “just part of getting older.”",
      quote: "“I don’t want to make a fuss. It’s probably normal, isn’t it?”",
      patient: "L",
      question: "What is the most appropriate response?",
      choices: [
        { text: "Respond sensitively, ask focused questions and arrange prompt clinical assessment; do not dismiss bleeding after menopause.", correct: true, feedback: "Bleeding after menopause needs clinical assessment. Use privacy, respectful language and explain the next steps without causing unnecessary alarm." },
        { text: "Reassure Leah that any bleeding after menopause is expected and needs no review.", correct: false, feedback: "Do not normalize postmenopausal bleeding. It should be assessed promptly by a clinician." },
        { text: "Ask about intimate details in the waiting room so the appointment is quicker.", correct: false, feedback: "Sensitive reproductive-health conversations require privacy, consent and a trauma-informed approach." }
      ],
      followups: [
        {
          place: "Women’s health clinic · 23:34",
          scene: "Leah agrees to talk in a private room. You ask permission before taking a focused history and explain why the symptom needs assessment.",
          quote: "“Thank you for explaining it without making me feel silly.”",
          question: "What is important to include in the next conversation?",
          choices: [
            { text: "Ask about timing, amount, associated symptoms and relevant history, then explain the referral plan and how Leah can ask questions.", correct: true, feedback: "A focused, respectful history supports assessment while clear explanations help Leah take part in the next steps." },
            { text: "Tell Leah the likely diagnosis before any assessment.", correct: false, feedback: "Avoid premature diagnosis. Gather relevant information and arrange appropriate clinical assessment." },
            { text: "End the conversation because she has already agreed to a referral.", correct: false, feedback: "Continue to support understanding, answer questions within your role and check the person knows what happens next." }
          ]
        },
        {
          place: "Women’s health clinic · 23:51",
          scene: "Leah worries that the next examination may feel uncomfortable and asks whether she can stop if she changes her mind.",
          quote: "“Will I still be in control once the appointment starts?”",
          question: "Which response best protects Leah’s autonomy?",
          choices: [
            { text: "Explain that consent is ongoing, discuss options and support, and remind her she can ask for a pause or stop.", correct: true, feedback: "Ongoing consent, choice and control are central to respectful, trauma-informed care." },
            { text: "Tell her she must agree to every examination once referred.", correct: false, feedback: "Referral does not remove a person’s right to ask questions, decline or pause an examination." },
            { text: "Avoid discussing the examination because it may make her anxious.", correct: false, feedback: "Clear, sensitive information can reduce uncertainty and help the person make informed choices." }
          ]
        }
      ],
      ending: "Leah understands why assessment matters, what will happen next and that she remains in control of her care."
    },
    lessons: [
      { title: "Hormones, PMS and menopause", points: [
        "Oestrogen helps rebuild the endometrium before ovulation. Progesterone after ovulation prepares the lining; if pregnancy does not occur, hormone levels fall and menstruation follows.",
        "When systemic hormone replacement therapy is prescribed for someone with a uterus, a progestogen is usually included to protect the endometrium. The regimen depends on the person’s history and prescriber’s plan.",
        "PMS involves recurring symptoms after ovulation that ease soon after menstruation begins. PMDD is a severe form with prominent mood symptoms and significant impact.",
        "Perimenopause is the transition around the final menstrual period. Natural menopause is identified after 12 months without a period when there is no other cause. Bleeding after menopause warrants clinical assessment."
      ]},
      { title: "PCOS and pelvic organ prolapse", points: [
        "PCOS can affect ovulation and androgen levels. In adults, after other causes are excluded, two of three features support diagnosis: ovulatory dysfunction, androgen excess, and polycystic ovarian morphology (or an accepted adult alternative).",
        "Pelvic organ prolapse is descent of pelvic structures due to reduced support. Ask about pressure/bulge, bladder and bowel function, daily activities and the person’s treatment goals.",
        "Treatment for prolapse is guided by symptom impact and preference; options can include pelvic floor support, pessary care or surgery."
      ]},
      { title: "HPV, cervical screening and cancer", points: [
        "HPV is common and often clears without symptoms. Persistent high-risk HPV can lead to cervical cell changes; vaccination helps prevent new infections but does not treat an existing infection.",
        "Screening is for eligible people without symptoms under the local programme. The supplied slides describe Ireland’s CervicalCheck for eligible people aged 25–65 with a cervix and no symptoms; check current programme criteria. Symptoms such as unusual bleeding need clinical assessment even if screening is up to date.",
        "Use the person’s anatomy and local screening eligibility rather than assumptions about gender or identity."
      ]},
      { title: "Hysterectomy, FGM and inclusive care", points: [
        "Hysterectomy may be subtotal or total; ovaries may or may not be removed. Removal of both ovaries before natural menopause can cause immediate surgical menopause.",
        "After abdominal hysterectomy, monitor observations, bleeding, pain, urine output, wound, bowel recovery, respiratory status and venous-thromboembolism risk. Escalate concerning bleeding, falling urine output or deterioration; sudden breathlessness or chest pain is an emergency.",
        "Provide private, non-judgemental and trauma-informed care. Ask permission before sensitive questions, explain confidentiality limits and safeguarding duties, and provide gender-affirming care. Do not make assumptions about a person’s history or anatomy."
      ]}
    ],
    quiz: {
      type: "mcq",
      typeLabel: "Single best answer",
      prompt: "A person reports vaginal bleeding after 12 months without periods. What is the best next step?",
      options: ["Arrange clinical assessment; do not dismiss it as a normal part of ageing.", "Reassure them that bleeding is expected after menopause.", "Wait until the next routine cervical screening appointment."],
      answer: 0,
      explanation: "Bleeding after menopause requires clinical assessment. Screening is not a substitute for assessing symptoms."
    },
    cards: [
      ["How is natural menopause identified?", "After 12 months without a period when there is no other cause and hormonal contraception is absent."],
      ["What does person-centred reproductive care include?", "Privacy, permission, non-judgemental communication, respect for identity and anatomy, informed choice and trauma-informed support."]
    ]
  },
  {
    id: "urinary",
    icon: "⌂",
    title: "Urinary Health",
    subtitle: "Use a catheter only when indicated. Prevent infection.",
    source: "Urinary Catheterisation · UTI",
    story: {
      place: "Medical ward · 00:10",
      scene: "Mrs A, 68, is uncomfortable and struggling to pass urine. A catheter is being considered. She is anxious and has not yet been asked about allergies or her preferences.",
      quote: "“I’ve never had a catheter. What will happen?”",
      patient: "A",
      question: "What is the best next step before proceeding?",
      choices: [
        { text: "Explain why it is being considered, assess the indication and relevant history/allergies, obtain consent, protect privacy and follow local aseptic procedure.", correct: true, feedback: "The decision starts with a valid indication and assessment. Explain, obtain consent, check allergies such as latex sensitivity, preserve dignity and follow local policy with appropriate competency." },
        { text: "Insert the catheter immediately because it is the fastest way to measure urine.", correct: false, feedback: "Catheterisation has risks, including infection and trauma. Use it only for a valid indication and follow an informed, aseptic process." },
        { text: "Ask Mrs A to sign a form without explaining the procedure.", correct: false, feedback: "Consent should be informed and voluntary. Explain the reason, what to expect, risks and alternatives within your role." }
      ],
      followups: [
        {
          place: "Medical ward · 00:28",
          scene: "Mrs A understands the proposed plan and gives consent. The team confirms the indication and prepares to proceed using the local aseptic procedure.",
          quote: "“Please tell me what you’re doing as you go.”",
          question: "What should guide your care during the procedure?",
          choices: [
            { text: "Maintain privacy, explain each step, use the required aseptic technique and stop if consent is withdrawn or concerns arise.", correct: true, feedback: "Ongoing communication, dignity, asepsis and respect for consent remain essential throughout care." },
            { text: "Continue without speaking so the procedure is faster.", correct: false, feedback: "The patient asked for explanations. Keep communication clear and respond to discomfort or a change in consent." },
            { text: "Reuse non-sterile equipment if it looks clean.", correct: false, feedback: "Follow the approved equipment and aseptic procedure; appearance alone does not make equipment safe." }
          ]
        },
        {
          place: "Medical ward · 01:12",
          scene: "The catheter is draining. Mrs A asks why the bag is kept below the bed and why staff check it so often.",
          quote: "“Does the position of the bag really matter?”",
          question: "Which explanation is best?",
          choices: [
            { text: "Explain that the bag stays below bladder level, the system should remain closed and the ongoing need is reviewed.", correct: true, feedback: "That supports drainage, reduces avoidable infection risk and keeps catheter use under regular review." },
            { text: "Say the bag can be placed anywhere as long as it is attached.", correct: false, feedback: "The drainage bag should remain below bladder level and the closed system should be maintained." },
            { text: "Tell her catheters always stay in until discharge.", correct: false, feedback: "Review the indication regularly and remove the catheter as soon as it is no longer needed." }
          ]
        }
      ],
      ending: "Mrs A’s dignity and consent are respected, her catheter is managed safely and its ongoing need is clear."
    },
    lessons: [
      { title: "Catheter choices and safer practice", points: [
        "Catheterisation may be intermittent, indwelling, suprapubic or external. Choose only for a clinical indication and consider alternatives, duration, patient factors and local policy.",
        "Before insertion, assess the person’s history, usual voiding, fluid intake, allergies/sensitivities, mobility, consent and preferences. Maintain privacy and use the required aseptic technique.",
        "Catheters can cause urinary infection and urethral or bladder trauma. Use an appropriately trained clinician and local procedure; remove the catheter as soon as it is no longer needed."
      ]},
      { title: "Indwelling catheter care", points: [
        "Maintain a closed drainage system, keep tubing unkinked and the drainage bag below bladder level and off the floor.",
        "Use hand hygiene before and after manipulation. Empty the bag using the approved method and avoid unnecessary disconnections.",
        "Collect a urine specimen only when clinically indicated and using the designated sampling port and local procedure, not from the drainage bag."
      ]},
      { title: "UTI: recognise and assess", points: [
        "Lower urinary symptoms can include dysuria, frequency, urgency and suprapubic discomfort. Ask about onset, voiding pattern, relevant history and associated symptoms.",
        "Fever, flank pain, vomiting, systemic illness or deterioration may suggest more serious infection and needs prompt escalation. Assess observations and overall condition.",
        "E. coli is a common cause. Urine testing and culture may guide treatment; antibiotics must be prescribed and selected by a qualified clinician according to local guidance."
      ]},
      { title: "Care, education and follow-up", points: [
        "Provide prescribed medicines, comfort measures and fluids when appropriate to the person’s clinical plan. Monitor symptoms, urine output and response.",
        "Discuss practical prevention such as wiping front to back, not delaying urination and seeking advice if symptoms worsen or do not improve.",
        "Do not rely on urine appearance or smell alone to diagnose a UTI; interpret findings alongside symptoms and assessment."
      ]}
    ],
    quiz: {
      type: "multi",
      typeLabel: "Select all that apply",
      prompt: "Which actions reduce avoidable risk for a person with an indwelling catheter?",
      options: ["Keep the drainage bag below bladder level.", "Maintain a closed drainage system and avoid unnecessary disconnections.", "Review the ongoing need and remove it when no longer indicated.", "Collect a specimen from the drainage bag for convenience."],
      answer: [0, 1, 2],
      explanation: "A dependent bag, closed system and regular review help reduce avoidable risk. Specimens should be collected from the sampling port using local procedure when clinically indicated."
    },
    cards: [
      ["Where should a urinary drainage bag sit?", "Below bladder level, off the floor, with tubing unobstructed."],
      ["What is the first principle when considering an indwelling catheter?", "Confirm a valid clinical indication, consider alternatives, and review the need regularly."]
    ]
  },
  {
    id: "nutrition",
    icon: "⌁",
    title: "Enteral Nutrition",
    subtitle: "The gut works. The route must be safe.",
    source: "Enteral Nutrition",
    story: {
      place: "Stroke unit · 01:05",
      scene: "Raj has a newly placed nasogastric tube after a stroke. He begins coughing during a feed, and his breathing looks different from earlier in the shift.",
      quote: "“I can’t stop coughing.”",
      patient: "R",
      question: "What should you do first?",
      choices: [
        { text: "Stop the feed, assess airway and breathing, summon clinical help and do not restart until the patient and tube position are reviewed under local policy.", correct: true, feedback: "Coughing and respiratory change during feeding raise concern for aspiration or tube displacement. Stop the feed, assess and escalate. Confirm placement using the current local protocol before any feed, medication or flush." },
        { text: "Continue the feed at a slower rate and check again in an hour.", correct: false, feedback: "Continuing could worsen aspiration if the tube is displaced or the patient is deteriorating. Stop the feed and assess immediately." },
        { text: "Flush the tube to check whether it is still in place.", correct: false, feedback: "Do not use a flush as a placement check. Follow the approved placement-confirmation method and escalate respiratory symptoms." }
      ],
      followups: [
        {
          place: "Stroke unit · 01:14",
          scene: "Raj’s breathing is assessed and the clinical team is at the bedside. The feed remains stopped while the tube and the cause of the coughing are reviewed.",
          quote: "“Can I have the feed again when I feel better?”",
          question: "What must be confirmed before feeding is considered again?",
          choices: [
            { text: "That Raj is clinically stable and tube position is confirmed using the current local protocol.", correct: true, feedback: "Both the patient’s condition and safe tube placement must be reviewed before any feed, medicine or flush is restarted." },
            { text: "That the tube still has tape on the nose.", correct: false, feedback: "External fixation alone does not confirm the tube’s position." },
            { text: "That Raj can speak, so the tube must be in the right place.", correct: false, feedback: "Speech does not confirm tube placement. Use the approved local confirmation method." }
          ]
        },
        {
          place: "Stroke unit · 02:05",
          scene: "Raj is stable and the team has confirmed a safe plan. Before the next feed, you review positioning and monitoring with your supervisor.",
          quote: "“I feel more comfortable sitting up. Is that okay?”",
          question: "Which ongoing care best reduces feeding-related risk?",
          choices: [
            { text: "Follow the prescribed plan, keep Raj appropriately upright during feeding and monitor respiratory and gastrointestinal tolerance.", correct: true, feedback: "Positioning, prescribed feeding care and close monitoring support safety. Follow the individual plan and local guidance." },
            { text: "Lay Raj flat during feeding so he can rest.", correct: false, feedback: "Flat positioning can increase aspiration risk. Follow the prescribed positioning plan." },
            { text: "Ignore nausea or coughing unless the pump alarms.", correct: false, feedback: "Symptoms and changes in tolerance need assessment even if the pump does not alarm." }
          ]
        }
      ],
      ending: "Raj’s respiratory change is taken seriously, the feeding route is checked and the next step follows a confirmed safe plan."
    },
    lessons: [
      { title: "When and which route?", points: [
        "Enteral nutrition delivers feed to the stomach or small intestine through a tube. It can support people with a functioning gut who cannot meet needs safely by mouth.",
        "NG/NJ tubes are generally short-term routes; PEG/PEJ tubes provide longer-term access. Choice depends on anticipated duration, gut function, aspiration risk and the person’s overall condition.",
        "Parenteral nutrition delivers nutrients intravenously when oral or enteral nutrition cannot meet needs. It requires specialist assessment and monitoring."
      ]},
      { title: "Placement and aspiration safety", points: [
        "Confirm nasogastric tube position before use, following current local policy. The lecture discusses aspirate pH testing and radiography; an auscultation/air-bolus check is not a reliable confirmation method.",
        "The supplied lecture describes a pH of 5.5 or below as an acceptable initial confirmation result, but local protocols determine the required method and escalation steps.",
        "During feeding, elevate the head of the bed as prescribed/local policy directs, monitor respiratory status and tolerance, and stop feeding if vomiting or possible aspiration occurs."
      ]},
      { title: "Assessment and complications", points: [
        "Assess tube position and fixation, skin and nasal mucosa, feeding tolerance, hydration, observations, intake/output and relevant laboratory results.",
        "Complications include aspiration, nausea/vomiting, diarrhoea, tube displacement or blockage, skin injury/infection and refeeding syndrome.",
        "Coughing, respiratory distress or suspected displacement requires immediate assessment and escalation. Do not resume until the patient and route are confirmed safe."
      ]},
      { title: "Medication and person-centred care", points: [
        "Not every medicine is suitable for a feeding tube. Check formulation, compatibility and the approved administration method with a pharmacist/prescriber and local guidance.",
        "Follow the prescribed flushing and feeding regimen. Maintain hygiene and equipment care according to manufacturer instructions and local policy.",
        "Acknowledge emotional and social effects of tube feeding. Involve the person and their supporters in decisions and build confidence with clear explanations."
      ]}
    ],
    quiz: {
      type: "tf",
      typeLabel: "True or false",
      prompt: "If a patient coughs and becomes breathless during nasogastric feeding, you should stop the feed and assess before considering restart.",
      options: ["True", "False"],
      answer: 0,
      explanation: "True. Stop the feed, assess airway and breathing, escalate concerns and confirm the feeding route is safe under local policy before restarting."
    },
    cards: [
      ["What must happen before an NG tube is used for feed, medicines or water?", "Confirm tube position using the current approved local protocol; never rely on an air-bolus auscultation check."],
      ["What is the first response to coughing and respiratory change during a feed?", "Stop the feed, assess airway and breathing, escalate and do not restart until the patient and tube are reviewed."]
    ]
  }
];

const mixedQuestions = [
  { module: 0, type: "multi", typeLabel: "Select all that apply", prompt: "Which details belong in a holistic skin assessment?", options: ["Timeline and progression", "Symptoms and impact on sleep", "Triggers and previous treatments", "Colour alone"], answer: [0, 1, 2], explanation: "Combine timeline, symptoms, impact, triggers and treatment history; assess the whole person and skin." },
  { module: 1, type: "mcq", typeLabel: "Single best answer", prompt: "A cataract most directly involves clouding of which eye structure?", options: ["The lens", "The optic nerve", "The macula"], answer: 0, explanation: "A cataract is clouding of the lens." },
  { module: 2, type: "tf", typeLabel: "True or false", prompt: "Sudden severe eye pain, redness, blurred vision and nausea can indicate an emergency.", options: ["True", "False"], answer: 0, explanation: "True. This can fit acute angle-closure glaucoma and needs immediate escalation." },
  { module: 3, type: "mcq", typeLabel: "Single best answer", prompt: "Which visual function is commonly affected by age-related macular degeneration?", options: ["Central vision", "Hearing", "Peripheral sensation in the hands"], answer: 0, explanation: "AMD affects the macula and therefore central vision." },
  { module: 4, type: "mcq", typeLabel: "Single best answer", prompt: "Which position is appropriate during first aid for a nosebleed?", options: ["Upright and leaning forward", "Flat with the head tilted backwards", "Prone with the face down"], answer: 0, explanation: "An upright, forward-leaning position helps reduce blood running into the throat." },
  { module: 5, type: "tf", typeLabel: "True or false", prompt: "Bleeding after menopause should be dismissed if the person is up to date with cervical screening.", options: ["True", "False"], answer: 1, explanation: "False. Symptoms need clinical assessment; screening is not a substitute for symptom review." },
  { module: 6, type: "order", typeLabel: "Put in order", prompt: "Order these core catheter-care priorities.", options: ["Maintain a closed system and keep the bag below bladder level.", "Confirm an ongoing clinical indication.", "Review regularly and remove when no longer needed."], answer: [1, 0, 2], explanation: "Start with an indication, provide safe ongoing care and review the need for removal." },
  { module: 7, type: "mcq", typeLabel: "Single best answer", prompt: "A patient coughs and becomes breathless during an NG feed. What comes first?", options: ["Stop feeding and assess airway and breathing.", "Flush the tube to test its position.", "Increase the feed rate to finish sooner."], answer: 0, explanation: "Stop the feed, assess and escalate. Confirm placement by the approved protocol before considering restart." },
  { module: 5, type: "multi", typeLabel: "Select all that apply", prompt: "Which symptoms can occur with a lower urinary tract infection?", options: ["Pain or burning when passing urine", "Frequency or urgency", "Suprapubic discomfort", "Sudden severe eye pain"], answer: [0, 1, 2], explanation: "Dysuria, frequency, urgency and suprapubic discomfort can occur with lower UTI. Severe eye pain is unrelated." },
  { module: 0, type: "mcq", typeLabel: "Single best answer", prompt: "What does the ABCDE guide help identify?", options: ["Features of a changing pigmented skin lesion", "The steps for eye-drop administration", "The type of urinary catheter"], answer: 0, explanation: "ABCDE helps notice features of a potentially concerning pigmented lesion; it does not diagnose cancer." },
  { module: 3, type: "tf", typeLabel: "True or false", prompt: "Diabetic retinopathy can be present before noticeable vision symptoms.", options: ["True", "False"], answer: 0, explanation: "True. Screening matters because early retinal changes may not cause symptoms." },
  { module: 6, type: "mcq", typeLabel: "Single best answer", prompt: "Where should a urine specimen be collected from a catheter when clinically indicated?", options: ["The designated sampling port, using local procedure", "The drainage bag", "The floor of the bathroom"], answer: 0, explanation: "Use the designated sampling port and local procedure. Do not collect from the drainage bag." }
];

const storageKey = "nightShiftAppliedHealth";
const defaultState = { xp: 0, completed: [], reviewed: [], storyCompleted: [], theme: "light" };
let savedState = {};
try {
  savedState = JSON.parse(localStorage.getItem(storageKey) || "{}");
} catch (error) {
  console.warn("Saved study progress could not be read.", error);
}
let state = {
  ...defaultState,
  ...savedState,
  completed: Array.isArray(savedState.completed) ? savedState.completed : [],
  reviewed: Array.isArray(savedState.reviewed) ? savedState.reviewed : [],
  storyCompleted: Array.isArray(savedState.storyCompleted) ? savedState.storyCompleted : []
};
let view = "home";
let activeModule = 0;
let tab = "story";
let storyChoice = null;
let storyStep = 0;
let storyCorrectCount = 0;
let storyComplete = false;
let storyConsequence = null;
let storyConsequenceSafe = false;
let quizMode = "module";
let quizItems = [];
let quizIndex = 0;
let quizSelection = [];
let quizAnswerRevealed = false;
let quizScore = 0;
let cardIndex = 0;
let cardFlipped = false;
let orderChoices = [];

const app = document.querySelector("#app");
const xpCount = document.querySelector("#xp-count");

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.warn("Study progress could not be saved.", error);
  }
  updateHeader();
}

function updateHeader() {
  xpCount.textContent = String(state.xp);
  document.body.classList.toggle("dark", state.theme === "dark");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function addXP(amount) {
  state.xp += amount;
  saveState();
}

function completeModule(moduleId) {
  if (!state.completed.includes(moduleId)) {
    state.completed.push(moduleId);
    addXP(30);
  }
  saveState();
}

function renderHome() {
  view = "home";
  const completedCount = state.completed.length;
  const firstIncomplete = modules.findIndex(module => !state.completed.includes(module.id));
  const nextIndex = firstIncomplete === -1 ? modules.length - 1 : firstIncomplete;
  const percent = Math.round(completedCount / modules.length * 100);
  app.innerHTML = `
    <section class="hero">
      <div class="hero-scene-art" aria-hidden="true">
        <div class="hero-art-caption"><span class="pulse-dot"></span> SIMULATION IN PROGRESS <span>·</span> 23:40</div>
        <svg viewBox="0 0 560 360" role="presentation">
          <defs>
            <linearGradient id="wardSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#285b69"/><stop offset="1" stop-color="#102c3d"/>
            </linearGradient>
            <linearGradient id="wardFloor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#244856"/><stop offset="1" stop-color="#102734"/>
            </linearGradient>
            <linearGradient id="windowGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#f7cf8b" stop-opacity=".85"/><stop offset="1" stop-color="#f3a47b" stop-opacity=".15"/>
            </linearGradient>
            <filter id="softGlow"><feGaussianBlur stdDeviation="11"/></filter>
          </defs>
          <rect x="22" y="24" width="516" height="312" rx="26" fill="url(#wardSky)" stroke="#ffffff" stroke-opacity=".16"/>
          <circle cx="430" cy="92" r="44" fill="#f3bf79" opacity=".12" filter="url(#softGlow)"/>
          <circle cx="430" cy="92" r="27" fill="#f4d59e"/>
          <path d="M47 227h465v82H47z" fill="url(#wardFloor)"/>
          <path d="M57 224 155 139l94 85v-73l89-70 156 129v15H57z" fill="#142f3e" opacity=".82"/>
          <path d="M88 197v-51h37v51m49-17v-42h35v42m150 15v-45h34v45m48 0v-58h41v58" fill="url(#windowGlow)" opacity=".8"/>
          <path d="M67 225h433" stroke="#88bbc0" stroke-opacity=".34"/>
          <rect x="74" y="59" width="144" height="92" rx="9" fill="#0b202e" stroke="#80bbc0" stroke-opacity=".55"/>
          <path d="M91 108h22l10-25 16 48 14-35 12 20h40" fill="none" stroke="#78e0c3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="94" cy="77" r="3" fill="#e78367"/>
          <text x="107" y="80" fill="#b7cfd0" font-size="8" font-family="sans-serif" letter-spacing="1.5">PATIENT MONITOR</text>
          <path d="M91 174h151v23H91z" fill="#e3eeeb" opacity=".92"/>
          <path d="M113 197v23m105-23v23" stroke="#d8e7e2" stroke-width="5"/>
          <path d="M115 169c6-22 28-28 41-15 13-13 36-7 41 15-6 15-41 36-41 36s-35-21-41-36z" fill="#e78367"/>
          <path d="M258 197h218" stroke="#7ab5b7" stroke-width="2" stroke-dasharray="4 8" opacity=".72"/>
          <circle cx="270" cy="197" r="5" fill="#f4cf90"/>
          <circle cx="362" cy="197" r="5" fill="#82d8c0"/>
          <circle cx="467" cy="197" r="5" fill="#e78367"/>
          <text x="257" y="221" fill="#a8c8c8" font-size="8" font-family="sans-serif" letter-spacing="1.3">ASSESS</text>
          <text x="346" y="221" fill="#a8c8c8" font-size="8" font-family="sans-serif" letter-spacing="1.3">ACT</text>
          <text x="447" y="221" fill="#a8c8c8" font-size="8" font-family="sans-serif" letter-spacing="1.3">REVIEW</text>
          <path d="M247 267h205" stroke="#9bc5c6" stroke-opacity=".2"/>
          <text x="247" y="291" fill="#d0dfda" font-size="11" font-family="sans-serif" letter-spacing="2">NOTICE · THINK · RESPOND</text>
          <path d="M506 246h12v63h-12" fill="#0d2735"/>
        </svg>
        <div class="hero-float-card"><span class="hero-float-icon">✚</span><span><strong>On the ward</strong><small>Every choice has a consequence</small></span></div>
      </div>
      <div class="hero-content">
        <span class="eyebrow">APPLIED HEALTH · INTERACTIVE SIMULATION</span>
        <h1>The ward is quiet.<br><span>The decisions aren’t.</span></h1>
        <p class="hero-copy">Take the handover. Listen to the patient. Follow the clues across the shift, and see how your decisions shape what happens next.</p>
        <button class="button button-primary" type="button" data-action="open-module" data-index="${nextIndex}">
          ${completedCount ? "Continue your shift" : "Enter the ward"} <span aria-hidden="true">→</span>
        </button>
        <div class="hero-meta">
          <span>◷ &nbsp;8 patient stories</span><span>✦ &nbsp;24+ clinical decisions</span><span>⌁ &nbsp;Your progress is saved</span>
        </div>
      </div>
    </section>

    <div class="home-topline">
      <div>
        <span class="eyebrow">TONIGHT’S ROUTE</span>
        <h2 class="section-title">The patients are waiting</h2>
      </div>
      <div class="progress-wrap">
        <div class="progress-copy"><span>Shift progress</span><strong>${completedCount} / ${modules.length}</strong></div>
        <div class="progress-track" role="progressbar" aria-label="Shift progress" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${percent}%"></div></div>
      </div>
    </div>
    <section class="station-grid" aria-label="Study stations">
      ${modules.map((module, index) => `
        <button class="station-card ${state.completed.includes(module.id) ? "is-done" : ""} ${index === nextIndex ? "is-active" : ""}" type="button" data-action="open-module" data-index="${index}">
          <span class="station-number">CASE 0${index + 1}</span>
          <span class="station-icon" aria-hidden="true">${module.icon}</span>
          <strong>${escapeHTML(module.title)}</strong>
          <small>${escapeHTML(module.subtitle)}</small>
          <span class="station-status">${state.completed.includes(module.id) ? "✓ Case complete" : "Open case →"}</span>
        </button>
      `).join("")}
    </section>
    <section class="mode-strip" aria-label="Study modes">
      <button class="mode-card" type="button" data-action="mixed-quiz">
        <span class="mode-icon" aria-hidden="true">✧</span><span><strong>Mixed quiz lab</strong><small>Single choice · select all · true or false · sequencing</small></span>
      </button>
      <button class="mode-card" type="button" data-action="flashcards">
        <span class="mode-icon" aria-hidden="true">▤</span><span><strong>Flashcard rounds</strong><small>Flip through high-yield recall prompts</small></span>
      </button>
      <button class="mode-card" type="button" data-action="finale">
        <span class="mode-icon" aria-hidden="true">✦</span><span><strong>Handover challenge</strong><small>Connect the cases in a final mixed review</small></span>
      </button>
    </section>
    <p class="source-note"><strong>Simulation note:</strong> Case characters are fictional. The learning stations condense your Applied Health pack for revision; real care must follow current clinical guidance, local policy and supervision.</p>
  `;
}

function renderSidebar() {
  return `
    <aside class="sidebar" aria-label="Study navigation">
      <div class="sidebar-label">Your route</div>
      ${modules.map((module, index) => `
        <button class="sidebar-link ${index === activeModule ? "active" : ""}" type="button" data-action="open-module" data-index="${index}">
          <span class="side-number">0${index + 1}</span><span>${escapeHTML(module.title)}</span>
          ${state.completed.includes(module.id) ? '<span class="side-check" aria-label="Complete">✓</span>' : ""}
        </button>
      `).join("")}
      <div class="sidebar-divider"></div>
      <button class="sidebar-link utility" type="button" data-action="mixed-quiz"><span class="side-number">✧</span><span>Mixed quiz lab</span></button>
      <button class="sidebar-link utility" type="button" data-action="flashcards"><span class="side-number">▤</span><span>Flashcards</span></button>
      <button class="sidebar-link utility" type="button" data-action="finale"><span class="side-number">✦</span><span>Handover challenge</span></button>
      <button class="sidebar-link" type="button" data-action="home"><span class="side-number">⌂</span><span>Ward map</span></button>
    </aside>
  `;
}

function renderModule() {
  view = "module";
  const module = modules[activeModule];
  app.innerHTML = `
    <div class="workspace">
      ${renderSidebar()}
      <section class="module-main">
        <div class="module-heading">
          <div><span class="eyebrow">${escapeHTML(module.source)}</span><h1>${escapeHTML(module.title)}</h1><p class="module-subtitle">${escapeHTML(module.subtitle)}</p></div>
          <span class="module-index">STATION 0${activeModule + 1} / 0${modules.length}</span>
        </div>
        <div class="tab-row" role="tablist" aria-label="Study activity">
          <button class="tab-button ${tab === "story" ? "active" : ""}" type="button" role="tab" aria-selected="${tab === "story"}" data-action="set-tab" data-tab="story">01 &nbsp; Follow the story</button>
          <button class="tab-button ${tab === "briefing" ? "active" : ""}" type="button" role="tab" aria-selected="${tab === "briefing"}" data-action="set-tab" data-tab="briefing">02 &nbsp; Case file</button>
          <button class="tab-button ${tab === "quiz" ? "active" : ""}" type="button" role="tab" aria-selected="${tab === "quiz"}" data-action="set-tab" data-tab="quiz">03 &nbsp; Recall check</button>
        </div>
        <div id="module-panel">${tab === "story" ? renderStory(module) : tab === "briefing" ? renderBriefing(module) : renderQuizPanel()}</div>
      </section>
    </div>
  `;
}

function renderStory(module) {
  const story = module.story;
  if (storyComplete) return renderStoryEnding(module);
  const totalScenes = story.followups.length + 1;
  const beat = storyStep === 0 ? story : story.followups[storyStep - 1];
  const selectedChoice = storyChoice === null ? null : beat.choices[storyChoice];
  const progress = Array.from({ length: totalScenes }, (_, index) =>
    `<span class="story-progress-segment ${index < storyStep ? "complete" : ""} ${index === storyStep ? "current" : ""}"></span>`
  ).join("");
  return `
    <section class="story-panel" aria-live="polite">
      <div class="story-topline">
        <span class="story-kicker"><span class="pulse-dot"></span> LIVE CASE · SCENE 0${storyStep + 1}</span>
        <span class="story-clock">${escapeHTML(beat.place)}</span>
      </div>
      <div class="story-progress" aria-label="Story progress">${progress}<span class="story-progress-label">0${storyStep + 1} / 0${totalScenes}</span></div>
      <div class="story-scene-label">${storyStep === 0 ? "THE HANDOVER" : storyStep === 1 ? "A NEW CLUE" : "THE NEXT TURN"}</div>
      ${storyStep > 0 && storyConsequence ? `
        <div class="story-bridge ${storyConsequenceSafe ? "safe" : "coach"}">
          <span>AFTER YOUR LAST DECISION</span>
          <p>${escapeHTML(storyConsequence)}</p>
        </div>
      ` : ""}
      <p class="story-scene">${escapeHTML(beat.scene)}</p>
      <div class="patient-line"><span class="avatar" aria-hidden="true">${escapeHTML(story.patient)}</span><div class="patient-quote">${escapeHTML(beat.quote)}</div></div>
      <p class="choice-label">${escapeHTML(beat.question)}</p>
      <div class="choice-list">
        ${beat.choices.map((choice, index) => `
          <button class="choice-button ${storyChoice === index ? (choice.correct ? "correct" : "incorrect") : ""}" type="button" data-action="story-choice" data-choice="${index}" ${storyChoice !== null ? "disabled" : ""}>
            <span class="choice-letter">${String.fromCharCode(65 + index)}</span><span>${escapeHTML(choice.text)}</span>
          </button>
        `).join("")}
      </div>
      ${selectedChoice ? `
        <div class="story-feedback ${selectedChoice.correct ? "safe" : "coach"}" role="status">
          <span class="feedback-label">${selectedChoice.correct ? "YOUR DECISION · SAFE PRACTICE" : "PAUSE · CONSIDER THE CONSEQUENCE"}</span>
          <p>${escapeHTML(selectedChoice.feedback)}</p>
        </div>
        <div class="story-next">
          ${!selectedChoice.correct ? '<button class="button button-secondary" type="button" data-action="retry-story">Reconsider your choice</button>' : ""}
          <button class="button button-primary" type="button" data-action="next-story">
            ${storyStep < story.followups.length - 1 ? "Follow the next clue" : storyStep === story.followups.length - 1 ? "See how the shift unfolds" : "Prepare the handover"}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      ` : ""}
    </section>
    <div class="story-footnote"><span>YOUR ROLE</span> Observe · Ask · Act · Reassess <span class="footnote-divider">/</span> Clinical decisions should follow local guidance and supervision.</div>
  `;
}

function renderStoryEnding(module) {
  const totalScenes = module.story.followups.length + 1;
  const performance = storyCorrectCount === totalScenes
    ? "Every decision moved the patient toward safer care."
    : storyCorrectCount >= 2
      ? "You caught the key signals. Use the debrief to sharpen the moments that felt uncertain."
      : "This case was designed to make you pause. Revisit the clues, then try the story again.";
  return `
    <section class="story-ending" aria-live="polite">
      <div class="ending-art" aria-hidden="true"><span>✦</span><span>✚</span><span>✓</span></div>
      <span class="eyebrow">END OF SHIFT · CASE CLOSED</span>
      <h2>The handover is yours.</h2>
      <p class="ending-summary">${escapeHTML(module.story.ending)}</p>
      <div class="ending-score">
        <div class="ending-score-number">${storyCorrectCount}<span>/${totalScenes}</span></div>
        <div><strong>${storyCorrectCount === totalScenes ? "A clear clinical picture." : "A case worth revisiting."}</strong><p>${performance}</p></div>
      </div>
      <div class="handover-card">
        <span>REFLECTION PROMPT</span>
        <p>Which new detail changed what you did next — and what would you tell the next nurse taking over?</p>
      </div>
      <button class="button button-primary" type="button" data-action="set-tab" data-tab="briefing">Open the case file <span aria-hidden="true">→</span></button>
    </section>
  `;
}

function renderBriefing(module) {
  return `
    <p class="briefing-intro">Take a short guided tour through the key ideas. Open each card, then test yourself with the quick check.</p>
    <div class="lesson-list">
      ${module.lessons.map((lesson, index) => `
        <details class="lesson-card" ${index === 0 ? "open" : ""}>
          <summary><span class="lesson-number">0${index + 1}</span><span>${escapeHTML(lesson.title)}</span></summary>
          <div class="lesson-body"><ul>${lesson.points.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul></div>
        </details>
      `).join("")}
    </div>
    <div class="callout"><strong>Think like a clinician:</strong> notice the pattern, ask what matters to this person, check for red flags and know when to escalate.</div>
    <div class="briefing-actions">
      <button class="button button-primary" type="button" data-action="mark-reviewed">I’ve reviewed this <span aria-hidden="true">✓</span></button>
      <button class="button button-secondary" type="button" data-action="set-tab" data-tab="quiz">Try the quick check <span aria-hidden="true">→</span></button>
    </div>
  `;
}

function renderQuizPanel() {
  return renderQuestion(quizItems[0], 1, 1, false);
}

function renderQuestion(question, current, total, isMixed) {
  const isMulti = question.type === "multi";
  const isOrder = question.type === "order";
  const selected = quizSelection;
  const answered = quizAnswerRevealed;
  let response = "";
  if (answered) {
    const correct = isCorrect(question);
    response = `<div class="quiz-feedback ${correct ? "" : "wrong"}" role="status"><strong>${correct ? "That’s right." : "Not quite — review the reasoning."}</strong>${escapeHTML(question.explanation)}</div>`;
  }
  let optionsMarkup = "";
  if (isOrder) {
    optionsMarkup = `<div class="order-list">${orderChoices.map((optionIndex, position) => `
      <div class="order-row"><span class="order-index">${position + 1}</span><span class="order-text">${escapeHTML(question.options[optionIndex])}</span>
      <button class="move-button" type="button" aria-label="Move item up" data-action="move-order" data-index="${position}" data-direction="-1" ${position === 0 || answered ? "disabled" : ""}>↑</button>
      <button class="move-button" type="button" aria-label="Move item down" data-action="move-order" data-index="${position}" data-direction="1" ${position === orderChoices.length - 1 || answered ? "disabled" : ""}>↓</button></div>
    `).join("")}</div>`;
  } else {
    optionsMarkup = `<div class="quiz-options ${isMulti ? "multi" : ""}">
      ${question.options.map((option, index) => {
        const selectedNow = selected.includes(index);
        const correctOption = answered && (isMulti ? question.answer.includes(index) : question.answer === index);
        const wrongOption = answered && selectedNow && !correctOption;
        return `<button class="quiz-option ${selectedNow ? "selected" : ""} ${correctOption ? "correct" : ""} ${wrongOption ? "incorrect" : ""}" type="button" data-action="quiz-option" data-option="${index}" ${answered ? "disabled" : ""}>
          <span class="option-marker">${isMulti ? (selectedNow ? "✓" : "") : (selectedNow ? "•" : "")}</span><span>${escapeHTML(option)}</span>
        </button>`;
      }).join("")}
    </div>`;
  }
  const questionCount = isMixed ? `${current} / ${total}` : "One quick check";
  return `
    <section class="quiz-panel">
      <div class="quiz-header"><span class="question-type">${escapeHTML(question.typeLabel)}</span><span class="question-count">${questionCount}</span></div>
      <h2 class="question-text">${escapeHTML(question.prompt)}</h2>
      ${optionsMarkup}
      ${!answered ? `<div class="quiz-actions"><button class="button button-primary" type="button" data-action="submit-answer" ${!isOrder && selected.length === 0 ? "disabled" : ""}>${isMulti ? "Check answers" : isOrder ? "Check sequence" : "Lock in answer"} <span aria-hidden="true">→</span></button>${isMulti ? '<span class="score-line">Choose every answer you think is correct.</span>' : ""}</div>` : ""}
      ${response}
      ${answered ? `<div class="quiz-actions"><button class="button button-primary" type="button" data-action="${isMixed ? "next-mixed" : "finish-module-quiz"}">${isMixed && quizIndex < quizItems.length - 1 ? "Next question" : isMixed ? "See your result" : "Finish this case"} <span aria-hidden="true">→</span></button></div>` : ""}
    </section>
  `;
}

function isCorrect(question) {
  if (question.type === "multi") {
    return quizSelection.length === question.answer.length && question.answer.every(answer => quizSelection.includes(answer));
  }
  if (question.type === "order") {
    return orderChoices.every((choice, index) => choice === question.answer[index]);
  }
  return quizSelection[0] === question.answer;
}

function openModule(index) {
  activeModule = Number(index);
  if (!Number.isInteger(activeModule) || activeModule < 0 || activeModule >= modules.length) activeModule = 0;
  tab = "story";
  storyChoice = null;
  storyStep = 0;
  storyCorrectCount = 0;
  storyComplete = false;
  storyConsequence = null;
  storyConsequenceSafe = false;
  renderModule();
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startMixedQuiz() {
  view = "mixed";
  quizMode = "mixed";
  quizItems = mixedQuestions;
  quizIndex = 0;
  quizSelection = [];
  quizAnswerRevealed = false;
  quizScore = 0;
  orderChoices = [];
  renderMixedQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMixedQuiz() {
  if (quizIndex >= quizItems.length) {
    const percent = Math.round(quizScore / quizItems.length * 100);
    app.innerHTML = `
      <div class="workspace">${renderSidebar()}<section class="module-main">
        <div class="module-heading"><div><span class="eyebrow">MIXED QUIZ LAB</span><h1>Shift report</h1><p class="module-subtitle">A little retrieval practice goes a long way.</p></div></div>
        <section class="quiz-panel result-panel"><div class="result-icon">${percent >= 75 ? "✦" : "↻"}</div><h2>${percent >= 75 ? "Strong clinical recall." : "Good work showing up."}</h2><p>You answered <strong>${quizScore} of ${quizItems.length}</strong> correctly (${percent}%).${percent < 100 ? " Revisit any tricky stations and give it another round." : " Your thinking is in great shape."}</p>
        <div class="result-actions"><button class="button button-primary" type="button" data-action="mixed-quiz">Try another round</button><button class="button button-secondary" type="button" data-action="home">Back to the ward map</button></div></section>
      </section></div>`;
    return;
  }
  const question = quizItems[quizIndex];
  if (question.type === "order" && orderChoices.length === 0) orderChoices = question.options.map((_, index) => index);
  app.innerHTML = `
    <div class="workspace">${renderSidebar()}<section class="module-main">
      <div class="module-heading"><div><span class="eyebrow">MIXED QUIZ LAB · ${escapeHTML(modules[question.module].title)}</span><h1>Think it through.</h1><p class="module-subtitle">Different question styles keep your recall flexible.</p></div></div>
      ${renderQuestion(question, quizIndex + 1, quizItems.length, true)}
      <p class="score-line">Current round score: ${quizScore} correct</p>
    </section></div>`;
}

function openFlashcards() {
  view = "cards";
  cardIndex = 0;
  cardFlipped = false;
  renderFlashcards();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getAllCards() {
  return modules.flatMap((module, moduleIndex) => module.cards.map(card => ({
    module: moduleIndex,
    front: card[0],
    back: card[1]
  })));
}

function renderFlashcards() {
  const cards = getAllCards();
  const current = cards[cardIndex];
  const face = cardFlipped ? current.back : current.front;
  app.innerHTML = `
    <div class="workspace">${renderSidebar()}<section class="module-main">
      <div class="module-heading"><div><span class="eyebrow">FLASHCARD ROUNDS</span><h1>Remember, then reveal.</h1><p class="module-subtitle">Try to answer out loud before you flip the card.</p></div></div>
      <div class="cards-panel">
        <button class="flashcard" type="button" data-action="flip-card" aria-label="${cardFlipped ? "Show prompt" : "Reveal answer"}">
          <span class="flashcard-top"><span>${escapeHTML(modules[current.module].title)}</span><span>${cardFlipped ? "REVEAL" : "RECALL"}</span></span>
          <span class="flashcard-copy">${escapeHTML(face)}</span>
          <span class="flashcard-bottom"><span>${cardFlipped ? "Tap to see the question" : "Pause, recall, then tap to reveal"}</span><span>↻ FLIP</span></span>
        </button>
        <div class="card-controls"><span class="card-progress">CARD ${cardIndex + 1} OF ${cards.length}</span><div class="card-buttons">
          <button class="button button-secondary" type="button" data-action="previous-card" ${cardIndex === 0 ? "disabled" : ""}>← Previous</button>
          <button class="button button-primary" type="button" data-action="next-card">${cardIndex === cards.length - 1 ? "Start again" : "Next card"} →</button>
        </div></div>
      </div>
    </section></div>`;
}

const finaleSteps = [
  { prompt: "A person has a sudden painful red eye, blurred vision and nausea. What is your priority?", options: ["Escalate immediately as a possible sight-threatening emergency.", "Schedule a routine review in a few months.", "Cover the eye and continue the assessment later."], answer: 0, explanation: "The pattern may indicate acute angle-closure glaucoma; urgent escalation is needed." },
  { prompt: "A patient coughs during a new NG feed and becomes breathless. What do you do?", options: ["Stop feeding, assess airway and breathing, and escalate.", "Flush the tube and continue.", "Lay the patient flat."], answer: 0, explanation: "Stop the feed and assess for aspiration or tube displacement. Confirm safety before restarting." },
  { prompt: "A person has heavy bleeding after menopause. Which approach is right?", options: ["Arrange clinical assessment and communicate sensitively.", "Dismiss it because screening was normal.", "Wait until another episode occurs."], answer: 0, explanation: "Postmenopausal bleeding warrants clinical assessment; screening does not replace symptom assessment." },
  { prompt: "A patient with a catheter has a fever and flank pain. What should shape your next action?", options: ["Prompt assessment, observations and escalation for possible more serious infection.", "Assume the catheter bag is full and do nothing else.", "Remove the catheter without an assessment or plan."], answer: 0, explanation: "Fever and flank pain can signal more serious infection. Assess the whole person and escalate under local guidance." },
  { prompt: "What ties good nursing decisions together across these cases?", options: ["Focused assessment, person-centred communication, red-flag recognition and timely escalation.", "Choosing a diagnosis before asking questions.", "Avoiding documentation to save time."], answer: 0, explanation: "Sound clinical thinking combines assessment, respect, safety-netting, documentation and escalation." }
];
let finaleIndex = 0;
let finaleSelection = null;
let finaleScore = 0;
let finaleRevealed = false;

function renderFinale() {
  view = "finale";
  if (finaleIndex >= finaleSteps.length) {
    app.innerHTML = `
      <div class="workspace">${renderSidebar()}<section class="module-main">
        <div class="module-heading"><div><span class="eyebrow">HANDOVER CHALLENGE</span><h1>That’s a wrap.</h1><p class="module-subtitle">You made it through the shift.</p></div></div>
        <section class="quiz-panel result-panel"><div class="result-icon">✦</div><h2>${finaleScore === finaleSteps.length ? "Excellent handover." : "Nice work, team."}</h2><p>You made <strong>${finaleScore} of ${finaleSteps.length}</strong> safe calls. Keep practising the ones that took more thought.</p>
        <div class="result-actions"><button class="button button-primary" type="button" data-action="restart-finale">Run the challenge again</button><button class="button button-secondary" type="button" data-action="home">Back to the ward map</button></div></section>
      </section></div>`;
    return;
  }
  const item = finaleSteps[finaleIndex];
  app.innerHTML = `
    <div class="workspace">${renderSidebar()}<section class="module-main">
      <div class="module-heading"><div><span class="eyebrow">THE FINAL HANDOVER</span><h1>One shift. Many signals.</h1><p class="module-subtitle">Connect the patterns, act on the risks and explain your thinking.</p></div></div>
      <div class="final-hero"><span class="eyebrow">CASE ${finaleIndex + 1} / ${finaleSteps.length}</span><h2>Before you hand over…</h2><p>A colleague asks for your help deciding what matters most in the next patient update.</p></div>
      <section class="quiz-panel">
        <div class="quiz-header"><span class="question-type">Handover decision</span><span class="question-count">${finaleIndex + 1} / ${finaleSteps.length}</span></div>
        <h2 class="question-text">${escapeHTML(item.prompt)}</h2>
        <div class="quiz-options">${item.options.map((option, index) => `<button class="quiz-option ${finaleSelection === index ? "selected" : ""} ${finaleRevealed && index === item.answer ? "correct" : ""} ${finaleRevealed && finaleSelection === index && index !== item.answer ? "incorrect" : ""}" type="button" data-action="finale-option" data-option="${index}" ${finaleRevealed ? "disabled" : ""}><span class="option-marker">${finaleSelection === index ? "•" : ""}</span><span>${escapeHTML(option)}</span></button>`).join("")}</div>
        ${finaleRevealed ? `<div class="quiz-feedback ${finaleSelection === item.answer ? "" : "wrong"}"><strong>${finaleSelection === item.answer ? "A safe call." : "Review the priority."}</strong>${escapeHTML(item.explanation)}</div>` : ""}
        <div class="quiz-actions">${finaleRevealed ? `<button class="button button-primary" type="button" data-action="next-finale">${finaleIndex === finaleSteps.length - 1 ? "Finish handover" : "Next handover note"} →</button>` : `<button class="button button-primary" type="button" data-action="submit-finale" ${finaleSelection === null ? "disabled" : ""}>Confirm decision →</button>`}</div>
      </section>
    </section></div>`;
}

function submitQuizAnswer() {
  const question = quizItems[quizIndex];
  if (!question || quizAnswerRevealed) return;
  if (question.type !== "order" && quizSelection.length === 0) return;
  quizAnswerRevealed = true;
  const correct = isCorrect(question);
  if (correct) {
    quizScore += 1;
    addXP(5);
  }
  if (quizMode === "module") completeModule(modules[activeModule].id);
  if (quizMode === "mixed") renderMixedQuiz();
  else renderModule();
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "home") { renderHome(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  if (action === "toggle-theme") {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    return;
  }
  if (action === "open-module") { openModule(button.dataset.index); return; }
  if (action === "set-tab") {
    tab = button.dataset.tab;
    if (tab === "quiz") {
      quizMode = "module";
      quizItems = [modules[activeModule].quiz];
      quizIndex = 0;
      quizSelection = [];
      quizAnswerRevealed = false;
      quizScore = 0;
      orderChoices = quizItems[0].type === "order" ? quizItems[0].options.map((_, index) => index) : [];
    }
    if (tab === "briefing" && storyComplete && !state.reviewed.includes(modules[activeModule].id)) {
      state.reviewed.push(modules[activeModule].id);
      addXP(10);
    }
    renderModule();
    return;
  }
  if (action === "story-choice") {
    if (storyChoice !== null || storyComplete) return;
    storyChoice = Number(button.dataset.choice);
    const story = modules[activeModule].story;
    const beat = storyStep === 0 ? story : story.followups[storyStep - 1];
    if (beat.choices[storyChoice]?.correct) storyCorrectCount += 1;
    renderModule();
    return;
  }
  if (action === "retry-story") {
    const story = modules[activeModule].story;
    const beat = storyStep === 0 ? story : story.followups[storyStep - 1];
    if (storyChoice === null || beat.choices[storyChoice]?.correct) return;
    storyChoice = null;
    renderModule();
    return;
  }
  if (action === "next-story") {
    if (storyChoice === null || storyComplete) return;
    const story = modules[activeModule].story;
    const beat = storyStep === 0 ? story : story.followups[storyStep - 1];
    storyConsequence = beat.choices[storyChoice].feedback;
    storyConsequenceSafe = beat.choices[storyChoice].correct;
    if (storyStep < story.followups.length) {
      storyStep += 1;
      storyChoice = null;
    } else {
      storyComplete = true;
      const moduleId = modules[activeModule].id;
      if (!state.storyCompleted.includes(moduleId)) {
        state.storyCompleted.push(moduleId);
        state.xp += 10 + storyCorrectCount * 5;
        saveState();
      }
    }
    renderModule();
    return;
  }
  if (action === "mark-reviewed") {
    const id = modules[activeModule].id;
    if (!state.reviewed.includes(id)) {
      state.reviewed.push(id);
      addXP(10);
    }
    tab = "quiz";
    renderModule();
    return;
  }
  if (action === "mixed-quiz") { startMixedQuiz(); return; }
  if (action === "flashcards") { openFlashcards(); return; }
  if (action === "finale") {
    finaleIndex = 0;
    finaleSelection = null;
    finaleScore = 0;
    finaleRevealed = false;
    renderFinale();
    return;
  }
  if (action === "quiz-option") {
    if (quizAnswerRevealed) return;
    const option = Number(button.dataset.option);
    const question = quizItems[quizIndex];
    if (question.type === "multi") {
      quizSelection = quizSelection.includes(option) ? quizSelection.filter(item => item !== option) : [...quizSelection, option];
    } else {
      quizSelection = [option];
    }
    if (quizMode === "mixed") renderMixedQuiz();
    else renderModule();
    return;
  }
  if (action === "move-order") {
    if (quizAnswerRevealed) return;
    const index = Number(button.dataset.index);
    const destination = index + Number(button.dataset.direction);
    if (destination < 0 || destination >= orderChoices.length) return;
    [orderChoices[index], orderChoices[destination]] = [orderChoices[destination], orderChoices[index]];
    if (quizMode === "mixed") renderMixedQuiz();
    else renderModule();
    return;
  }
  if (action === "submit-answer") { submitQuizAnswer(); return; }
  if (action === "next-mixed") {
    if (quizIndex === quizItems.length - 1) quizIndex += 1;
    else quizIndex += 1;
    quizSelection = [];
    quizAnswerRevealed = false;
    orderChoices = quizItems[quizIndex]?.type === "order" ? quizItems[quizIndex].options.map((_, index) => index) : [];
    renderMixedQuiz();
    return;
  }
  if (action === "finish-module-quiz") { tab = "briefing"; renderModule(); return; }
  if (action === "flip-card") { cardFlipped = !cardFlipped; renderFlashcards(); return; }
  if (action === "previous-card") {
    cardIndex = Math.max(0, cardIndex - 1);
    cardFlipped = false;
    renderFlashcards();
    return;
  }
  if (action === "next-card") {
    cardIndex = (cardIndex + 1) % getAllCards().length;
    cardFlipped = false;
    renderFlashcards();
    return;
  }
  if (action === "finale-option") {
    if (finaleRevealed) return;
    finaleSelection = Number(button.dataset.option);
    renderFinale();
    return;
  }
  if (action === "submit-finale") {
    if (finaleSelection === null || finaleRevealed) return;
    finaleRevealed = true;
    if (finaleSelection === finaleSteps[finaleIndex].answer) finaleScore += 1;
    renderFinale();
    return;
  }
  if (action === "next-finale") {
    finaleIndex += 1;
    finaleSelection = null;
    finaleRevealed = false;
    renderFinale();
    return;
  }
  if (action === "restart-finale") {
    finaleIndex = 0;
    finaleSelection = null;
    finaleScore = 0;
    finaleRevealed = false;
    renderFinale();
  }
});

document.querySelector(".topbar").addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "home") renderHome();
  if (action === "toggle-theme") {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
  }
});

updateHeader();
renderHome();
