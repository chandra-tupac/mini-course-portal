// Game content: the board steps (HUBS), the scenario questions (QUESTIONS) and the surprise ramp checks (RAMP_EVENTS).
// "correct" is the index of the right option. The game shuffles the options each time they are shown.
var GAME_HUBS = [
  { id: 'reg', label: 'ANR47', step: 'Phase 1 (Prerequisite)', title: 'Aircraft Registration & Marks (ANR 47 / AS-12)', color: '#2563eb',
    desc: 'Establish State of Registry (9V-XXX) via eSOMS, deregistration proof, fireproof plate & AS-12 markings BEFORE any maintenance or mods.', requires: [] },
  { id: 'sar21', label: 'SAR-21', step: 'Phase 2 (Requires Phase 1)', title: 'SAR-21: Design, Production & Post-Mods', color: '#0284c7',
    desc: 'Certify aircraft design conformity, post-registration modifications/STCs, CoA (ANO Para 7) & Noise Cert (ICAO Annex 16 Vol. 1).', requires: ['reg'] },
  { id: 'sar39', label: 'SAR-39', step: 'Phase 3 (Requires Phase 1 & 2)', title: 'SAR-39: Airworthiness Directives & Publications', color: '#059669',
    desc: 'Address unsafe conditions via mandatory ADs and distinguish AN Parts A/B/C, Advisory Circulars (Para 88B) & non-regulatory notices.', requires: ['reg', 'sar21'] },
  { id: 'sar147_66', label: 'SAR-147/66', step: 'Phase 4 (Requires Phase 1)', title: 'SAR-147 & SAR-66: Training & AML Licensing', color: '#7c3aed',
    desc: 'Establish approved maintenance training (SAR-147) and individual Aircraft Maintenance Licences (SAR-66) prior to signing off work.', requires: ['reg'] },
  { id: 'sar145', label: 'SAR-145', step: 'Phase 5 (Requires Phase 1, 3 & 4)', title: 'SAR-145: Approved Maintenance Org & CRS', color: '#ea580c',
    desc: 'Perform line/base maintenance within AMO ratings, maintain ANO 7th Schedule logbooks & issue valid CRS (ANO Para 10).', requires: ['reg', 'sar39', 'sar147_66'] },
  { id: 'aoc', label: 'AOC', step: 'Final Gate (All 5 Seals Required)', title: 'FINAL CAAS RAMP AUDIT & AOC LAUNCH', color: '#d97706',
    desc: 'Survive a comprehensive cross-domain Chief Engineer audit to unlock your Air Operator Certificate.', requires: ['reg', 'sar21', 'sar39', 'sar147_66', 'sar145'] }
];

var GAME_QUESTIONS = {
  reg: {
    1: {
      scenario: "Your start-up is importing a pre-owned Boeing 737-800 from an overseas lessor. Before scheduling any Singapore-approved maintenance or post-delivery cabin modifications, your Airworthiness Coordinator prepares the registration application under the Air Navigation (47 — Aircraft Registration) Regulations 2026.",
      question: "Under Regulation 8 of ANR 47 (2026), which submission channel and primary eligibility condition must be satisfied before CAAS grants a Certificate of Registration (CoR)?",
      options: [
        "Submit paper Form AW39 by post with a letter from IATA confirming commercial route rights.",
        "Apply electronically via eSOMS and provide proof that the aircraft is not registered in any foreign country/Contracting State (or that foreign registration ceases by law upon Singapore registration).",
        "Apply via eSOMS after completing all SAR-145 base maintenance and obtaining a Certificate of Airworthiness first.",
        "Submit an Information Circular to the Ministry of Transport requesting dual-state registration for 12 months."
      ],
      correct: 1,
      explanation: "Under ANR 47 Reg 8, applications are submitted electronically via eSOMS with fees per the 2nd Schedule, and CAAS must be satisfied the aircraft is not registered elsewhere (preventing dual nationality under the Chicago Convention) and displays marks per AS-12."
    },
    2: {
      scenario: "Your aircraft has been allocated registration mark 9V-MRL. During exterior livery painting, the paint shop asks for the exact statutory placement and dimension specifications under ANR 47 Regulation 13 and Aviation Specifications 12 (AS-12), as well as where the permanent registration details must be mounted.",
      question: "Which specification strictly complies with Singapore's nationality/registration marking and identification rules?",
      options: [
        "Paint 9V-MRL on the lower surface of the port (left) wing (min. 50 cm height, tops toward leading edge), on both sides of the fuselage OR vertical tail, and mount a fire-proof identification plate on the fuselage.",
        "Paint 9V-MRL on the upper surface of the starboard (right) wing (min. 40 cm height) and on the nose landing gear doors.",
        "Paint 9V-MRL on both lower wings (min. 30 cm height) and store the fire-proof plate inside the cockpit flight bag.",
        "Paint 9V-MRL only on the vertical stabilizer (min. 60 cm height); wing markings are optional for commercial jets over 5,700 kg."
      ],
      correct: 0,
      explanation: "Per ANR 47 Reg 13 & AS-12, fixed-wing aircraft must display 9V-XXX on the lower surface of the port (left) wing (min. 50 cm high, tops toward leading edge), on both fuselage sides or vertical tail, plus a fireproof plate mounted on the fuselage."
    },
    3: {
      scenario: "Six months into operations, Merlion Air restructures its aircraft financing, changing the legal owner on the Certificate of Registration while keeping the aircraft on lease. Meanwhile, a second older turboprop in your fleet is permanently withdrawn from service for parts reclamation.",
      question: "Applying ANR 47 Regulations 10 and 12 (2026), what are the exact statutory timelines and physical removal obligations for these two aircraft?",
      options: [
        "Notify CAAS within 30 days after the ownership change; for the withdrawn aircraft, retain the 9V-XXX marks until scrapped.",
        "Apply to vary the CoR at least 1 week BEFORE implementing the ownership/particulars change (Reg 10); for cancellation upon permanent withdrawal (Reg 12), document removal of the 9V-XXX marks, owner nameplate, and 24-bit aircraft address.",
        "Ownership changes do not affect the CoR as long as the operator remains Merlion Air; cancellation only requires returning the paper CoR.",
        "Submit a Notice of Amendment under ANO Para 88B for both aircraft within 14 days."
      ],
      correct: 1,
      explanation: "ANR 47 Reg 10(2)(c) requires applying to vary a CoR at least ONE WEEK before the intended change (with proof of accurate owner nameplate). Reg 12(2)(b) requires proof that the nationality/registration marks, owner nameplate, and 24-bit aircraft address are removed upon deregistration."
    }
  },
  sar21: {
    1: {
      scenario: "Now that your aircraft is officially registered on the Singapore Register (9V-MRL), a junior engineer questions why Singapore Airworthiness Requirements (SAR) are legally mandatory even though they are issued by CAAS rather than debated in Parliament.",
      question: "Trace the exact statutory chain of authority from primary legislation down to SAR-21 compliance.",
      options: [
        "Chicago Convention -> IATA Resolution -> Advisory Circular under ANO Para 88B.",
        "Air Navigation Act (ANA) 1966 (Parliament) -> Air Navigation Order (ANO) (Minister of Transport) -> SAR issued by CEO/DGCA under ANO Paragraph 17A(1).",
        "Ministry of Transport Act -> Airworthiness Notice Part A -> SAR Section 1.",
        "ICAO Annex 8 -> Civil Aviation Authority Act -> Information Circular."
      ],
      correct: 1,
      explanation: "The ANA 1966 is primary legislation empowering the MOT to issue the subsidiary Air Navigation Order (ANO). Under ANO Paragraph 17A(1), the Chief Executive of CAAS issues mandatory SARs binding applicants/holders of CoRs, CoAs, AMOs, AMLs, and training approvals."
    },
    2: {
      scenario: "After registering 9V-MRL in Singapore, Merlion Air wants to embody a post-delivery Supplemental Type Certificate (STC) to install an upgraded satellite connectivity radome and non-standard galley monuments, and also needs to classify an amphibious feeder aircraft on its fleet application.",
      question: "Under which ANO Schedule are aircraft categories defined, and why must SAR-21 certification occur before a Certificate of Airworthiness (ANO Para 7) is issued?",
      options: [
        "ANO Seventh Schedule; SAR-21 only regulates hangar tool calibration.",
        "ANO Third Schedule (Categories of Aircraft); SAR-21 governs certification of products, articles, and design/production organisations, ensuring any post-registration modification has approved design data before CoA issuance.",
        "ANO Twelfth Schedule; SAR-21 is optional if the OEM already holds a foreign production certificate.",
        "ANO Thirteenth Schedule; SAR-21 applies only to unmanned aircraft under AC Section 9."
      ],
      correct: 1,
      explanation: "The ANO Third Schedule defines Categories of Aircraft (further detailed in AS-11 Part A). SAR-21 (Section 6, Part 21) ensures all product designs, production organisations, and post-registration modifications have approved design data prior to CoA grant under ANO Para 7."
    },
    3: {
      scenario: "Merlion Air imports a used Airbus A330-300 onto the Singapore register (9V-MRB). The aircraft has an existing foreign Noise Certificate and a third-party cargo-hold modification. Your team assumes the foreign Noise Certificate automatically transfers with the bill of sale without CAAS review.",
      question: "As Chief Engineer, evaluate the relationship between CoR transfer, SAR-21 modification review, and Noise Certification (ICAO Annex 16 Vol. 1 / Form CAAS(AW)143).",
      options: [
        "Because noise compliance is tied to aircraft type design (TCDS/AFM) rather than ownership, a Noise Certificate is unaffected by ownership change alone—HOWEVER, any physical modification affecting acoustic/configuration status requires SAR-21 verification and CAAS Noise Certificate validation alongside CoR and CoA.",
        "Noise Certificates expire immediately whenever an aircraft changes legal owner, even if no modifications were made, and are governed under SAR-145.",
        "An airworthy aircraft with a valid CoA under ANO Para 7 is automatically exempt from holding a separate Noise Certificate in Singapore.",
        "Noise certification is a non-regulatory recommendation published via an Information Circular."
      ],
      correct: 0,
      explanation: "Airworthiness (CoA) proves structural/mechanical safety, whereas Noise Certification (ICAO Annex 16 Vol. 1, applied via CAAS(AW)143) proves environmental acoustic compliance tied to type design. Ownership change alone doesn't alter acoustic design, but unapproved SAR-21 mods can invalidate configuration conformity."
    }
  },
  sar39: {
    1: {
      scenario: "With 9V-MRL registered and certified, your Technical Library receives three documents from CAAS: (1) a SAR-39 Airworthiness Directive, (2) an Airworthiness Notice (AN) under Part C, and (3) a Notice of Amendment.",
      question: "Which statement accurately differentiates the legal status and structure of these three CAAS publications?",
      options: [
        "All three are non-regulatory guidance documents issued under ANO Paragraph 88B.",
        "SAR-39 ADs mandate action on unsafe conditions; AN Part C covers matters directly involving airworthiness (alongside Part A General Admin & Part B Procedures); Notice of Amendment is a non-regulatory update notice.",
        "AN Part C covers general administration, while Notice of Amendment overrides the Air Navigation Order.",
        "SAR-39 ADs are optional recommendations until incorporated into an Advisory Circular."
      ],
      correct: 1,
      explanation: "SAR-39 governs mandatory Airworthiness Directives. Airworthiness Notices (AN) are divided into Part A (General Admin), Part B (Procedures), and Part C (Matters directly involving airworthiness). Notices of Amendment and Information Circulars are non-regulatory."
    },
    2: {
      scenario: "An emergency AD under SAR-39 requires an ultrasonic inspection of the horizontal stabilizer attach fittings on 9V-MRL within 25 flight hours. The aircraft has 24 flight hours remaining, is at an overseas outstation without NDT equipment, and needs a 3-hour flight back to Singapore.",
      question: "Can 9V-MRL operate a commercial revenue flight back to Singapore, and which CAAS Division/Sections oversee special flight conditions and AD compliance?",
      options: [
        "Yes, commercial flights are allowed up to 10% beyond any AD threshold at the Captain's discretion.",
        "No—operating past 25 hours breaches mandatory SAR-39 compliance; the operator must apply for a Special Flight Permit / Permit to Fly (non-revenue ferry) overseen by the Airworthiness/Flight Operations Division (Continuing Airworthiness & Airworthiness Engineering sections).",
        "Yes, provided the airline issues an internal Advisory Circular under ANO Para 88B.",
        "No—the aircraft must be deregistered under ANR 47 Reg 12 before ferrying."
      ],
      correct: 1,
      explanation: "Flying past an AD compliance limit without authorization violates SAR-39 and ANO Para 17A. Unless the AD contains explicit ferry provisions, a Special Flight Permit/Permit to Fly (with zero passengers) is required under CAAS Airworthiness/Flight Operations Division oversight."
    },
    3: {
      scenario: "During a CAAS surveillance audit, inspectors discover that your Continuing Airworthiness team cited an Information Circular to defer a repetitive SAR-39 AD inspection by 100 flight hours, and failed to record a completed engine AD in the engine logbook.",
      question: "Identify the exact regulatory breaches committed across CAAS document hierarchy and the ANO Schedules.",
      options: [
        "Misuse of a non-regulatory Information Circular to alter mandatory SAR-39 / ANO Para 17A AD compliance, plus failure to maintain mandatory records under the ANO Seventh Schedule (Aircraft, Engine & Propeller Log Books), risking penalties under the ANO Thirteenth Schedule.",
        "Breach of ANO Eighth Schedule (Flight Crew Licences) and ANR 47 Reg 10.",
        "Only a minor administrative observation because Information Circulars carry equal weight to Advisory Circulars.",
        "Breach of SAR-147 training syllabus rules only."
      ],
      correct: 0,
      explanation: "Information Circulars are strictly non-regulatory administrative communications and cannot modify mandatory SAR-39 AD limits. Failing to record AD compliance in the Engine Log Book also violates the ANO Seventh Schedule, exposing the holder to ANO Thirteenth Schedule penalties."
    }
  },
  sar147_66: {
    1: {
      scenario: "A newly hired instructor at your maintenance training facility asks where CAAS derives its statutory power to regulate both individual Aircraft Maintenance Licence (AML) holders and approved maintenance training schools.",
      question: "Which specific sub-paragraphs of ANO Paragraph 17A(1) bind AML holders/applicants and approved training/examination organisations?",
      options: [
        "ANO Paragraph 17A(1)(a) and (b)",
        "ANO Paragraph 17A(1)(e) (aircraft maintenance licence under Para 11) and Paragraph 17A(1)(f) (examinations/tests and approved training/instruction under Para 11)",
        "ANO Paragraph 88B(1) and (2)",
        "ANO Paragraph 4(3) and 4(5)"
      ],
      correct: 1,
      explanation: "ANO Para 17A(1)(e) binds any applicant for or holder of an aircraft maintenance licence referred to in Para 11 (SAR-66), while Para 17A(1)(f) binds authorised examiners and approved training organisations under Para 11 (SAR-147)."
    },
    2: {
      scenario: "An engineer at Merlion Air holds a valid SAR-66 Category B1 AML endorsed for the Boeing 737, and has just passed an approved SAR-147 Airbus A350 theoretical type-training course. Tomorrow, an A350 arrives at Changi with a hydraulic leak.",
      question: "Can this engineer legally troubleshoot, rectify, and sign the Certificate of Release to Service (CRS) for the A350?",
      options: [
        "Yes, because passing a SAR-147 type course automatically grants certifying privileges on all aircraft in that category.",
        "No—a SAR-147 Certificate of Recognition is only a prerequisite; signing a CRS requires (1) holding the SAR-66 AML, (2) having the A350 type rating endorsed on the AML by CAAS (plus OJT/practical assessment), and (3) holding a valid SAR-145 Company Certification Authorisation.",
        "Yes, provided a SAR-147 instructor countersigns the technical log.",
        "Yes, if the flight is domestic within Singapore airspace."
      ],
      correct: 1,
      explanation: "SAR-147 provides approved training, while SAR-66 governs individual licensing. An engineer cannot certify work on a new aircraft type until CAAS endorses the type rating on their SAR-66 AML AND the SAR-145 AMO grants specific company certification authorisation."
    },
    3: {
      scenario: "During peak holiday operations, a SAR-66 LAE signs a CRS for an engine change on 9V-MRL. Post-flight audit reveals: (1) the LAE's SAR-145 company authorisation expired 3 days prior, and (2) the LAE's SAR-66 AML had been suspended for failing to comply with a CAAS directive.",
      question: "What is the legal validity of the CRS issued under ANO Paragraph 10, and what statutory enforcement exposure does the LAE face?",
      options: [
        "The CRS is valid for 24 hours under grace-period rules in Advisory Circular Section 6.",
        "The CRS is legally invalid under ANO Para 10 & SAR-145 (invalidating the aircraft's airworthiness release for flight), and the individual faces enforcement action/penalties under ANO Thirteenth Schedule and SAR-66.",
        "Only the airline is liable; a licensed engineer cannot be penalized individually under the ANO.",
        "The CRS remains valid as long as the engineer completed a SAR-147 refresher course within the last 2 years."
      ],
      correct: 1,
      explanation: "Under ANO Para 10 and SAR-145, a valid CRS can only be issued by appropriately licensed (SAR-66) AND company-authorised certifying staff. Flying without a valid CRS breaches airworthiness law and triggers ANO Thirteenth Schedule penalties."
    }
  },
  sar145: {
    1: {
      scenario: "Your Quality Assurance trainee is mapping out your Maintenance Organisation Exposition (MOE) against the 6 Sections of the Singapore Airworthiness Requirements (SAR).",
      question: "How are the 6 Sections of the SAR structured, and why must a SAR-145 AMO (Section 6) also comply with Sections 3 and 4?",
      options: [
        "Section 6 approves organisations/persons (Part 145), while Section 3 governs Component & Equipment Airworthiness and Section 4 governs Engineering & Maintenance Administration—organisational approval does not exempt an AMO from technical standards.",
        "Section 6 replaces all other SAR sections once an AMO certificate is granted.",
        "Section 1 covers Maintenance Organisations, while Section 6 covers Aircraft Performance.",
        "SAR has 8 Sections identical to the Advisory Circular sections."
      ],
      correct: 0,
      explanation: "SAR comprises 6 Sections: Sec 1 General, Sec 2 Aircraft Airworthiness, Sec 3 Component & Equipment Airworthiness, Sec 4 Engineering & Maintenance Administration, Sec 5 Aircraft Performance, and Sec 6 Approval of Persons & Organisation (Parts 21, 39, 66, 145, 147)."
    },
    2: {
      scenario: "Your SAR-145 hangar does not hold capability ratings for composite radome structural repairs. Management proposes sending 9V-MRL's damaged radome to an unapproved local marine-composite shop, visually inspecting it on return, and issuing a CRS under ANO Paragraph 10.",
      question: "Why does this violate SAR-145 and ANO Paragraph 10, and what is the compliant regulatory pathway?",
      options: [
        "Visual inspection by a SAR-66 B1 engineer is sufficient to certify any composite repair.",
        "A SAR-145 AMO cannot issue a CRS for work outside its approved capability performed by an unapproved vendor; it must either contract an approved SAR-145 organisation holding the rating or bring the subcontractor under its approved SAR-145 quality system control per MOE procedures.",
        "Radomes are non-structural fairings and do not require a CRS under ANO Para 10.",
        "The airline can self-approve the workshop by filing an Information Circular."
      ],
      correct: 1,
      explanation: "Under SAR-145 and ANO Para 10, maintenance and CRS issuance must remain within approved ratings and quality oversight. Subcontracted work must go to an approved AMO or be strictly controlled under the SAR-145 organisation's quality audit system."
    },
    3: {
      scenario: "Merlion Air opens a line maintenance station overseas to support 9V-MRL turnarounds and also contracts to certify transit checks for a foreign carrier operating into Changi. Suddenly, your nominated Quality Manager resigns with immediate effect.",
      question: "Which CAAS sections in the Airworthiness/Flight Operations Division oversee these operations, and what is the impact of losing a nominated post-holder without CAAS acceptance?",
      options: [
        "Overseen by Maintenance Organisations (for SAR-145 line station) and Foreign Operators Surveillance (for foreign carrier); failure to maintain CAAS-accepted nominated post-holders compromises SAR-145 approval validity under ANO Para 8/8A/8B & Para 17A.",
        "Overseen by Strategy & Planning Division; post-holder changes only need to be reported during the next 5-year renewal.",
        "Overseen by Dangerous Goods Section; the CEO can permanently hold all nominated post-holder roles without notifying CAAS.",
        "Overseen by ICAO Regional Office in Bangkok."
      ],
      correct: 0,
      explanation: "Within CAAS's Airworthiness/Flight Operations Division, Maintenance Organisations oversees SAR-145 approvals while Foreign Operators Surveillance oversees foreign carriers. Nominated post-holders (such as the Quality Manager) are mandatory conditions of AMO approval."
    }
  },
  aoc: {
    1: {
      scenario: "You have reached the final CAAS ramp inspection at Changi Airport before Air Operator Certificate (AOC) issuance. The inspector reviews the fundamental international and national legal framework governing your airline.",
      question: "Which statement accurately describes the relationship between ICAO, IATA, the Chicago Convention, and CAAS?",
      options: [
        "IATA is the UN specialized agency that enforces Singapore's Air Navigation Order.",
        "Singapore is a Contracting State to the 1944 Chicago Convention (ICAO, 18 Annexes & SARPs); CAAS (under MOT, led by CEO/DGCA) acts as Singapore's national regulator, ANSP, and industry developer, while IATA is an airline trade association.",
        "CAAS is a commercial subsidiary of IATA.",
        "ICAO Annexes automatically override Singapore Acts of Parliament without domestic legislation."
      ],
      correct: 1,
      explanation: "ICAO is the UN agency establishing SARPs across 18 Annexes under the Chicago Convention; Singapore implements them domestically via the ANA 1966, ANO, and CAAS regulations. IATA is a non-governmental airline trade body."
    },
    2: {
      scenario: "During the final pre-AOC document check on board 9V-MRL, the CAAS inspector verifies which certificates and records must physically be carried on board or maintained for international commercial air transport.",
      question: "Which complete set of airworthiness, registration, noise, and maintenance release documents must be valid and in order for 9V-MRL to legally fly internationally?",
      options: [
        "Certificate of Registration (CoR, ANR 47 Reg 5), Certificate of Airworthiness (CoA, ANO Para 7), Noise Certificate (ICAO Annex 16 Vol. 1), and valid Certificate of Release to Service (CRS, ANO Para 10).",
        "Only the Certificate of Registration and a copy of the airline's SAR-147 training manual.",
        "Only the Certificate of Airworthiness and a Notice of Amendment.",
        "An eSOMS payment receipt and an IATA membership certificate."
      ],
      correct: 0,
      explanation: "International commercial operations require a valid CoR (carried on board per ANR 47), CoA (ANO Para 7), Noise Certificate (ICAO Annex 16 Vol. 1), and valid CRS (ANO Para 10) backed by SAR-145/SAR-66/SAR-39/SAR-21 compliance."
    },
    3: {
      scenario: "FINAL BOSS AUDIT: Five minutes before sign-off, a whistleblower report alleges that 9V-MRL: (1) had a winglet modification installed BEFORE its Singapore CoR was granted without SAR-21 approval, (2) has 9V-MRL painted at 45 cm height on the port lower wing, and (3) had its CRS signed by a SAR-66 engineer whose type rating was still pending CAAS endorsement.",
      question: "As Accountable Manager / Chief Engineer, identify EVERY regulatory failure that blocks AOC issuance right now.",
      options: [
        "Only the 45 cm paint height is an issue; the winglet and pending type rating can be cleared after takeoff.",
        "All three block launch: (1) Modifications require valid State of Registry oversight & SAR-21 design approval prior to CoA; (2) AS-12 / ANR 47 Reg 13 mandates a minimum 50 cm character height on the port lower wing; (3) ANO Para 10 & SAR-66 prohibit issuing a CRS without an endorsed type rating and SAR-145 company authorisation.",
        "None of these block launch if the airline pays a double fee under the ANO Twelfth Schedule.",
        "Only the winglet modification blocks launch; 45 cm markings are compliant for narrow-body jets."
      ],
      correct: 1,
      explanation: "Total regulatory stop: registration precedes State of Registry airworthiness oversight; SAR-21 governs modifications; AS-12 requires >=50 cm height on the port lower wing; and SAR-66/145 require an endorsed type rating + company authorisation before signing a CRS."
    }
  }
};

var GAME_RAMP_EVENTS = [
  {
    scenario: "⚠️ UNANNOUNCED CAAS RAMP INSPECTION! An inspector boards your aircraft and asks your duty engineer to distinguish between an Airworthiness Notice (AN), an Advisory Circular (AC), and an Information Circular (IC).",
    question: "Which statement is 100% legally accurate under Singapore's civil aviation framework?",
    options: [
      "ACs are issued under ANO Paragraph 88B to provide acceptable means of compliance; ANs circulate administrative/technical airworthiness info (Parts A, B, C); ICs are non-regulatory administrative communications.",
      "ICs are issued under ANO Paragraph 17A and carry criminal penalties if breached.",
      "ANs have 9 sections including Dangerous Goods and Unmanned Aircraft, while ACs have 3 parts.",
      "All three documents are passed directly by Parliament as Acts."
    ],
    correct: 0,
    explanation: "ACs (9 sections) are issued pursuant to ANO Para 88B; ANs (3 parts: A, B, C) circulate airworthiness administrative/technical info; ICs and Notices of Amendment are non-regulatory."
  },
  {
    scenario: "⚠️ UNANNOUNCED CAAS RAMP INSPECTION! The inspector checks whether your airline understands which ANO Schedule governs penalties for contravening airworthiness directives or flying without a valid Certificate of Release to Service.",
    question: "Which ANO Schedule sets out Penalties, and which Schedule sets out Flight Crew Licences & Ratings?",
    options: [
      "Thirteenth Schedule = Penalties; Eighth Schedule = Flight Crew of Aircraft: Licences & Ratings.",
      "Twelfth Schedule = Penalties; Third Schedule = Flight Crew Licences.",
      "Seventh Schedule = Penalties; Seventeenth Schedule = Flight Crew Licences.",
      "Third Schedule = Penalties; Thirteenth Schedule = Categories of Aircraft."
    ],
    correct: 0,
    explanation: "Per the Singapore ANO Schedules: Third (Categories of Aircraft), Seventh (Log Books), Eighth (Flight Crew Licences & Ratings), Twelfth (Fees), Thirteenth (Penalties), Seventeenth (ATC Ratings)."
  }
];
