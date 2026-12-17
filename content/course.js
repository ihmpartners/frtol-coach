// FRTOL theory course content.
// Each section is a list of cue cards followed by a short check quiz.
// Card fields (all optional except t):
//   t    title
//   ref  CAP413 reference shown under the title
//   p    paragraphs
//   li   bullet points
//   tbl  { head: [...], rows: [[...], ...] }
//   say  radio exchange lines: ['P', text] for pilot, ['G', text] for ground station
// Check question fields: q (question), o (options), c (index of the correct option).
// Options are shuffled every time a check is taken, so c always refers to the order written here.

export const course = [
  {
    id: 'licence',
    title: 'The licence and radio theory',
    cards: [
      {
        t: 'What the FRTOL is',
        p: ['The Flight Radiotelephony Operator\'s Licence (FRTOL) lets you talk to aviation radio stations.',
            'The course and exams are based on the CAA Radiotelephony Manual, CAP413, which is free from www.caa.co.uk/cap413.'],
        li: ['3 training sessions for FRTOL theory', '2 training sessions for the FRTOL practical']
      },
      {
        t: 'Exams and privileges',
        li: ['Communications multiple choice exam: 12 questions, four choices each, 20 minutes maximum. It is one of the nine PPL exams.',
             'Radiotelephony practical test: one-to-one, about 90 minutes.',
             'All UK pilots use the same FRTOL.',
             'It never expires. It lasts for life.',
             'Minimum age to hold the licence is 16.']
      },
      {
        t: 'The VHF aviation band',
        p: ['Aviation communications use 118 to 137 MHz.'],
        li: ['Previously 25 kHz channel spacing gave 760 channels (118.000, 118.025, 118.050 ...).',
             'All aircraft radios must now use 8.33 kHz spacing, giving 2280 channels (118.005, 118.010, 118.015 ...).']
      },
      {
        t: 'VHF range is line of sight',
        p: ['VHF travels in straight lines. If the ground station is hidden below the horizon or behind terrain, you are out of range.',
            'The higher the aircraft, the greater the range of the radio.'],
        tbl: { head: ['Aircraft height', 'Approximate range'], rows: [['500 ft', '20 miles'], ['1,500 ft', '50 miles'], ['10,000 ft', '120 miles']] }
      },
      {
        t: 'Where to find the information',
        p: ['The UK eAIP (Aeronautical Information Publication) is the definitive source of aviation information, including frequencies and callsigns for every aerodrome. It is published at www.ais.org.uk.']
      }
    ],
    check: [
      { q: 'What is the minimum age to hold a FRTOL?', o: ['16 years', '14 years', '17 years', '18 years'], c: 0 },
      { q: 'How long is a FRTOL valid for?', o: ['For life', '2 years', '5 years', 'Until your next medical'], c: 0 },
      { q: 'What happens to VHF radio range as an aircraft climbs?', o: ['It increases, because VHF is line of sight', 'It decreases', 'It stays the same', 'It only changes at night'], c: 0 }
    ]
  },
  {
    id: 'services',
    title: 'Aeronautical communication services',
    cards: [
      {
        t: 'Air Traffic Control (ATC)',
        ref: 'CAP413 Ch.2 p12/13',
        li: ['Provider: Air Traffic Control Officer (ATCO)', 'Callsigns: Ground, Tower, Approach, Radar, Director', 'Service designation: TWR, APP, RADAR', 'Provides: instructions to aircraft'],
        say: [['G', 'G-CD cleared to land.'], ['P', 'Cleared to land, G-CD.']]
      },
      {
        t: 'Aerodrome Flight Information Service (AFIS)',
        ref: 'CAP413 Ch.2 p12/13',
        li: ['Provider: AFIS Officer (AFISO)', 'Callsign: Information', 'Service designation: AFIS', 'Provides: instructions to aircraft on the ground, and advice and information to aircraft in the air'],
        say: [['G', 'G-CD land at your discretion.'], ['P', 'Roger, G-CD.']]
      },
      {
        t: 'Air/Ground (A/G)',
        ref: 'CAP413 Ch.2 p12/13',
        li: ['Provider: Air/Ground Radio Operator (AGRO)', 'Callsign: Radio', 'Service designation: A/G', 'Provides: information to aircraft only'],
        say: [['G', 'G-CD no reported traffic.'], ['P', 'Roger, G-CD.']]
      },
      {
        t: 'Callsign or service designation?',
        tbl: { head: ['Service', 'Example', 'Callsign', 'Designation'], rows: [['ATC', 'Liverpool', 'Tower', 'TWR'], ['AFIS', 'Barton', 'Information', 'AFIS'], ['Air/Ground', 'Sleap', 'Radio', 'A/G']] }
      },
      {
        t: 'SAFETYCOM 135.480',
        ref: 'CAP413 Ch.4 p60/61',
        p: ['Used at aerodromes with no ground radio service. Only transmit when the aircraft is:'],
        li: ['not more than 2000 ft above aerodrome level, or not more than 1000 ft above the published circuit height,', 'and within 10 miles of the aerodrome of intended landing.', 'Start each call with the name of the airfield you are calling about.']
      },
      {
        t: 'ATIS',
        ref: 'CAP413 Ch.4 p67',
        p: ['Automatic Terminal Information Service: a continuous broadcast of current routine information for arriving and departing aircraft, on a discrete frequency or a VOR.',
            'On first contact, quote the code letter of the broadcast, the runway in use and the QNH/QFE.'],
        say: [['G', 'Liverpool information Bravo, time 1050, runway 27, surface wind 240 degrees 7 knots, visibility greater than 10 kilometres ...']]
      },
      {
        t: 'VOLMET',
        ref: 'CAP413 Ch.4 p62/63',
        p: ['A voice weather broadcast: meteorological reports for a group of aerodromes, broadcast on specified frequencies for aircraft in flight.']
      }
    ],
    check: [
      { q: 'An aerodrome callsign ending in "Information" tells you the service is:', o: ['AFIS', 'ATC', 'Air/Ground', 'VOLMET'], c: 0 },
      { q: 'Which service gives information only, and never instructions?', o: ['Air/Ground (Radio)', 'Air Traffic Control (Tower)', 'AFIS on the ground', 'Approach'], c: 0 },
      { q: 'What is the SAFETYCOM frequency?', o: ['135.480 MHz', '121.500 MHz', '118.000 MHz', '129.530 MHz'], c: 0 }
    ]
  },
  {
    id: 'technique',
    title: 'Transmitting technique, letters and numbers',
    cards: [
      {
        t: 'Transmitting technique',
        ref: 'CAP413 Ch.2 p3/4',
        li: ['Know how your aircraft\'s radio works', 'Check the receiver volume', 'Be familiar with the microphone', 'Press the transmit switch (PTT) before speaking', 'Speak in a normal conversational tone, at an even rate and volume', 'Avoid hesitation sounds (ah, er, um)', 'Release the transmit switch after speaking', 'Make sure the microphone cannot be switched on by accident']
      },
      {
        t: 'Phonetic alphabet',
        ref: 'CAP413 Ch.2 p5',
        p: ['Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.']
      },
      {
        t: 'Pronouncing numbers',
        ref: 'CAP413 Ch.2 p6',
        tbl: { head: ['Number', 'Pronounced'], rows: [['0', 'ZERO'], ['1', 'WUN'], ['2', 'TOO'], ['3', 'TREE'], ['4', 'FOW-er'], ['5', 'FIFE'], ['6', 'SIX'], ['7', 'SEV-en'], ['8', 'AIT'], ['9', 'NIN-er'], ['Decimal', 'DAY-SEE-MAL'], ['Hundred', 'HUN-DRED'], ['Thousand', 'TOUSAND']] }
      },
      {
        t: 'Transmitted or pronounced?',
        ref: 'CAP413 Ch.2 p7',
        p: ['Exam questions say either "transmitted" or "pronounced". Read carefully: the answers look different.'],
        tbl: { head: ['Number', 'Transmitted as', 'Pronounced as'], rows: [['10', 'One Zero', 'WUN ZERO'], ['100', 'One Hundred', 'WUN HUN-DRED'], ['2,500', 'Two Thousand Five Hundred', 'TOO TOUSAND FIFE HUN-DRED'], ['QNH 1000', 'One Thousand', 'WUN TOUSAND'], ['11,000', 'One One Thousand', 'WUN WUN TOUSAND'], ['25,000', 'Two Five Thousand', 'TOO FIFE TOUSAND']] }
      },
      {
        t: 'Digits always said separately',
        ref: 'CAP413 Ch.2 p7',
        li: ['Aircraft callsigns', 'Altimeter settings', 'Headings', 'Wind direction and speed', 'Airspeeds', 'Transponder codes', 'Frequencies']
      },
      {
        t: 'Frequencies',
        ref: 'CAP413 Ch.2 p8',
        tbl: { head: ['Frequency', 'Transmitted as'], rows: [['118.125', 'One One Eight Decimal One Two Five'], ['119.050', 'One One Nine Decimal Zero Five Zero'], ['122.500', 'One Two Two Decimal Five'], ['118.000', 'One One Eight Decimal Zero']] },
        p: ['All six digits are said, except that when the last two digits are both zero only the first four are said.']
      },
      {
        t: 'Time',
        ref: 'CAP413 Ch.2 p7',
        li: ['UTC (Z) is used at all times, on the 24 hour clock', 'Numbers are said separately', 'Normally only the minutes are needed', 'Include the hour if there is any chance of confusion'],
        tbl: { head: ['Time', 'Transmitted as'], rows: [['0823', 'Two Three (or Zero Eight Two Three)'], ['1300', 'One Three Zero Zero'], ['2057', 'Five Seven (or Two Zero Five Seven)']] }
      }
    ],
    check: [
      { q: 'How is the digit 9 pronounced?', o: ['NIN-er', 'NINE', 'NEIN', 'NI-NER-OH'], c: 0 },
      { q: 'A frequency of 122.500 MHz is transmitted as:', o: ['One Two Two Decimal Five', 'One Two Two Decimal Five Zero Zero', 'One Twenty Two Point Five', 'One Two Two Point Five Zero'], c: 0 },
      { q: 'Which time reference is used in aviation radio?', o: ['UTC, on the 24 hour clock', 'Local time, on the 12 hour clock', 'Local time, on the 24 hour clock', 'Whichever the pilot prefers'], c: 0 }
    ]
  },
  {
    id: 'callsigns',
    title: 'Callsigns and readability',
    cards: [
      {
        t: 'Abbreviating aircraft callsigns',
        ref: 'CAP413 Ch.2 p14',
        tbl: { head: ['Full callsign', 'Abbreviation'], rows: [['G-BFRM', 'G-RM'], ['Speedbird G-BGDC', 'Speedbird DC'], ['N31029', 'N029'], ['N753DA', 'N3DA'], ['Midland 640', 'No abbreviation'], ['Piper G-BSZT', 'Piper ZT'], ['Helicopter G-ABCD', 'Helicopter CD']] },
        p: ['An aircraft callsign cannot be abbreviated until the ground station has abbreviated it first.']
      },
      {
        t: 'Dropping the ground station\'s callsign',
        ref: 'CAP413 Ch.2 p13',
        p: ['A pilot may leave out the ground station\'s callsign once satisfactory communication has been established. In practice, once you have called them and they have replied.']
      },
      {
        t: 'Student pilots',
        ref: 'CAP413 Ch.2 p17',
        p: ['Student pilots flying solo who do not yet hold a licence put "STUDENT" before the callsign on first contact with an air traffic unit. It is not normally needed in later calls.']
      },
      {
        t: 'The readability scale',
        ref: 'CAP413 Ch.2 p34/35',
        tbl: { head: ['Readability', 'Meaning'], rows: [['1', 'Unreadable'], ['2', 'Readable now and then'], ['3', 'Readable but with difficulty'], ['4', 'Readable'], ['5', 'Perfectly readable']] },
        say: [['P', 'Liverpool Tower, G-ABCD, radio check, 126.355.'], ['G', 'G-ABCD, Liverpool Tower, readability 5.']]
      }
    ],
    check: [
      { q: 'When may a pilot first abbreviate the callsign G-BFRM to G-RM?', o: ['After the ground station has abbreviated it', 'On first contact', 'Whenever the frequency is busy', 'Once airborne'], c: 0 },
      { q: '"Readability 4" means:', o: ['Readable', 'Perfectly readable', 'Readable but with difficulty', 'Readable now and then'], c: 0 },
      { q: 'A solo student pilot without a licence should use the prefix "STUDENT":', o: ['On first contact with an air traffic unit', 'In every transmission', 'Only in an emergency', 'Never'], c: 0 }
    ]
  },
  {
    id: 'altimetry',
    title: 'Altimetry and Special VFR',
    cards: [
      {
        t: 'Pressure settings',
        ref: 'CAP413 Ch.2 p13',
        tbl: { head: ['Setting', 'Altimeter shows', 'Call it'], rows: [['QFE', 'Height above airfield elevation', 'Height'], ['QNH', 'Altitude above mean sea level', 'Altitude'], ['QNE (1013 hPa)', 'Standard pressure', 'Flight level'], ['RPS', 'Forecast lowest pressure for a region for the next hour', 'Altitude']] },
        p: ['Say "hectopascal" when a QNH, QFE or RPS is 999 hPa or less.']
      },
      {
        t: 'Special VFR (SVFR)',
        ref: 'CAP413 Ch.6 p11/12',
        p: ['SVFR clearances are only issued for flights inside Control Zones (CTRs) where it is not possible to comply with IFR. They are normally given at the pilot\'s request, for example when visibility is below VFR minima.',
            'The pilot stays responsible for remaining clear of cloud, navigating by reference to the surface, and keeping clear of obstructions.']
      }
    ],
    check: [
      { q: 'With the QNH set, the altimeter shows:', o: ['Altitude above mean sea level', 'Height above the airfield', 'Flight level', 'Height above the highest obstacle'], c: 0 },
      { q: 'When should "hectopascal" be included with a pressure setting?', o: ['When it is 999 hPa or less', 'Always', 'Only with QFE', 'When it is above 1013 hPa'], c: 0 },
      { q: 'Where are Special VFR clearances issued?', o: ['Inside Control Zones (CTRs)', 'In any uncontrolled airspace', 'Only above 3000 ft', 'Inside MATZs only'], c: 0 }
    ]
  },
  {
    id: 'vdf',
    title: 'VHF Direction Finding (VDF)',
    cards: [
      {
        t: 'What VDF is for',
        ref: 'CAP413 Ch.6 p18/19',
        p: ['A ground station measures the direction your transmission comes from. Pilots use it for homing to the station and for fixing their position.']
      },
      {
        t: 'The Q codes',
        ref: 'CAP413 Ch.6 p18/19',
        tbl: { head: ['Code', 'Meaning'], rows: [['QDM', 'Magnetic heading to steer to reach the station (nil wind)'], ['QDR', 'Magnetic bearing of the aircraft from the station'], ['QTE', 'True bearing of the aircraft from the station']] }
      },
      {
        t: 'Asking for a bearing',
        ref: 'CAP413 Ch.6 p18/19',
        li: ['Station callsign', 'Aircraft callsign', 'Request (QDM, QDR or QTE)', 'Aircraft callsign again, to give the station time to take the bearing'],
        say: [['P', 'Birmingham Radar, G-ABCD, request QDM, G-ABCD.'], ['G', 'G-ABCD, Birmingham Radar, QDM 330 degrees.']]
      },
      {
        t: 'Bearing accuracy classes',
        ref: 'CAP413 Ch.6 p18/19',
        tbl: { head: ['Class', 'Accuracy'], rows: [['A', '± 2 degrees'], ['B', '± 5 degrees'], ['C', '± 10 degrees'], ['D', 'worse than ± 10 degrees']] }
      }
    ],
    check: [
      { q: 'Which Q code asks for the magnetic heading to steer to the station?', o: ['QDM', 'QDR', 'QTE', 'QNH'], c: 0 },
      { q: 'A Class C VDF bearing is accurate to within:', o: ['± 10 degrees', '± 2 degrees', '± 5 degrees', '± 20 degrees'], c: 0 },
      { q: 'QTE is:', o: ['The true bearing of the aircraft from the station', 'The magnetic bearing of the aircraft from the station', 'The magnetic heading to the station', 'The true heading to the station'], c: 0 }
    ]
  },
  {
    id: 'transponders',
    title: 'Transponders (SSR)',
    cards: [
      {
        t: 'Primary and secondary radar',
        ref: 'CAP413 Ch.5 p4',
        p: ['Primary radar shows a plain return from the aircraft. Secondary surveillance radar (SSR) interrogates the transponder, which replies with its code (Mode A) and its pressure level (Mode C), shown on the controller\'s screen next to the return.']
      },
      {
        t: 'Transponder phraseology',
        ref: 'CAP413 Ch.5 p4',
        tbl: { head: ['Phrase', 'Meaning'], rows: [['Squawk (code)', 'Set this code'], ['Confirm squawk', 'Confirm the code set on the transponder'], ['Confirm (level)', 'Check and confirm your level, to verify Mode C'], ['Squawk Ident', 'Operate the Ident (SPI) feature']] }
      },
      {
        t: 'Special codes',
        ref: 'CAP413 Ch.8 p3',
        tbl: { head: ['Code', 'Meaning'], rows: [['7000', 'Conspicuity code'], ['7500', 'Hijack'], ['7600', 'Radio failure'], ['7700', 'Emergency']] }
      }
    ],
    check: [
      { q: 'Which code indicates radio failure?', o: ['7600', '7700', '7500', '7000'], c: 0 },
      { q: '"Squawk Ident" asks the pilot to:', o: ['Operate the Ident (SPI) feature', 'Read back the code', 'Select Mode C off', 'Set code 7000'], c: 0 },
      { q: 'What is code 7000 used for?', o: ['Conspicuity', 'Emergency', 'Hijack', 'Radio failure'], c: 0 }
    ]
  },
  {
    id: 'phrases',
    title: 'Standard words and phrases',
    cards: [
      { t: 'Acknowledge, Affirm, Approved', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['ACKNOWLEDGE', 'Let me know you have received and understood this message'], ['AFFIRM', 'Yes'], ['APPROVED', 'Permission for proposed action granted']] },
        say: [['G', 'G-CD the airfield closes in 10 minutes, acknowledge.'], ['P', 'Roger, understood, G-CD.']] },
      { t: 'Break, Cancel, Changing to, Check', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['BREAK', 'Separates parts of a message'], ['BREAK BREAK', 'Separates messages to different aircraft in a busy environment'], ['CANCEL', 'Annul the previously transmitted clearance'], ['CHANGING TO', 'I intend to call (unit) on (frequency)'], ['CHECK', 'Examine a system or procedure']] },
        say: [['G', 'G-CD hold position, break break, EZY123 taxi to the apron.']] },
      { t: 'Cleared, Climb, Contact, Confirm', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['CLEARED', 'Authorised to proceed under the conditions specified'], ['CLIMB', 'Climb and maintain'], ['CONTACT', 'Establish communications with (your details have been passed)'], ['CONFIRM', 'I request verification of (clearance, instruction, action, information)'], ['CORRECT', 'True or accurate'], ['CORRECTION', 'An error has been made. The correct version is ...']] },
        say: [['G', 'G-CD taxi via taxiway B, QNH 1017.'], ['P', 'Taxi via taxiway B, QNH 1007, correction QNH 1017, G-CD.']] },
      { t: 'Descend, Disregard, Fanstop, Freecall', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['DESCEND', 'Descend and maintain'], ['DISREGARD', 'Ignore'], ['FANSTOP', 'I am starting a practice engine failure after take-off (single-engine aircraft only)'], ['FREECALL', 'Call (unit). Your details have not been passed. Mainly used by military ATC'], ['HOLD SHORT', 'Stop before reaching the specified location'], ['HOW DO YOU READ', 'What is the readability of my transmission?']] } },
      { t: 'I say again, Monitor, Negative, Over, Out', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['I SAY AGAIN', 'I repeat for clarity or emphasis'], ['MONITOR', 'Change frequency and listen out on (frequency)'], ['NEGATIVE', 'No, or permission not granted, or that is not correct, or not capable'], ['OVER', 'My transmission is ended and I expect a response'], ['OUT', 'This exchange is ended and no response is expected']] },
        say: [['G', 'G-CD monitor Liverpool Tower 126.355.'], ['P', 'Monitor Liverpool Tower 126.355, G-CD.']] },
      { t: 'Pass your message, Readback, Roger, Report', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['PASS YOUR MESSAGE', 'Proceed with your message'], ['READBACK', 'Repeat all, or the specified part, of this message back to me exactly as received'], ['REQUEST', 'I should like to know, or I wish to obtain'], ['ROGER', 'I have received all of your last transmission'], ['REPORT', 'Pass me the following information'], ['SAY AGAIN', 'Repeat all, or the following part, of your last transmission']] } },
      { t: 'Speak slower, Standby, Unable, Wilco', ref: 'CAP413 Ch.2 p9-11',
        tbl: { head: ['Word', 'Meaning'], rows: [['SPEAK SLOWER', 'Reduce your rate of speech'], ['STANDBY', 'Wait and I will call you'], ['UNABLE', 'I cannot comply with your request, instruction or clearance. Normally followed by a reason'], ['WILCO', 'I understand your message and will comply with it'], ['WORDS TWICE', 'Communication is difficult. Please send every word twice']] },
        say: [['G', 'G-CD report when you have the airfield in sight.'], ['P', 'Wilco, G-CD.']] },
      { t: 'Roger is not a yes', p: ['ROGER only means you received the message. It never answers a question and never means "yes". To answer a question use AFFIRM or NEGATIVE.'],
        say: [['G', 'G-CD do you have the airfield in sight?'], ['P', 'Affirm, G-CD.']] }
    ],
    check: [
      { q: 'Which word means "I understand your message and will comply with it"?', o: ['WILCO', 'ROGER', 'AFFIRM', 'APPROVED'], c: 0 },
      { q: 'What is the difference between CONTACT and FREECALL?', o: ['With CONTACT your details have been passed, with FREECALL they have not', 'CONTACT is for ATC and FREECALL is for AFIS', 'There is no difference', 'FREECALL means you do not need to call'], c: 0 },
      { q: '"OUT" means:', o: ['This exchange is ended and no response is expected', 'I am leaving the frequency without telling anyone', 'My transmission is ended and I expect a response', 'I am outside controlled airspace'], c: 0 }
    ]
  },
  {
    id: 'aerodrome',
    title: 'Aerodrome phrases, clearances and readbacks',
    cards: [
      { t: 'Ready for departure', ref: 'CAP413 Ch.4 p12',
        p: ['"Ready for departure" means you have completed all checks and are ready for take-off. The phrase "ready for take-off" is not used.'] },
      { t: 'Line up, and take-off', ref: 'CAP413 Ch.4 p12/13',
        li: ['"Line up" or "Line up and wait": enter the runway, line up on the centreline and wait for take-off clearance.', '"Cleared for take-off": off you go.', 'The word "take-off" is only used when the clearance to take off is given and read back.'] },
      { t: 'Other useful phrases', ref: 'CAP413 Ch.3-5, Ch.11',
        tbl: { head: ['Phrase', 'Meaning'], rows: [['Orbit', 'Carry out a 360 degree turn'], ['Expedite', 'Do it quickly'], ['Go around', 'Carry out a missed approach'], ['Runway vacated', 'Clear of the runway area, past the holding point. Not "clear of" or "off" the runway']] } },
      { t: 'Conditional clearances', ref: 'CAP413 Ch.4 p15',
        p: ['Read back a conditional clearance in this order: the condition, the clearance, the condition again, then your callsign.'],
        say: [['G', 'G-CD, behind the departing Embraer, line up runway 22, behind.'], ['P', 'Behind the departing Embraer, line up runway 22, behind, G-CD.']] },
      { t: 'After departure is not a take-off clearance', ref: 'CAP413 Ch.4 p15',
        p: ['A route clearance that starts "after departure ..." tells you what to do once airborne. It is not a clearance to take off. Wait for "cleared for take-off".'] },
      { t: 'What must be read back', ref: 'CAP413 Ch.2 p27',
        li: ['Taxi and towing instructions', 'Level instructions', 'Heading instructions', 'Airways, route and approach clearances', 'Runway in use and runway instructions', 'Transponder (SSR) instructions', 'Altimeter settings', 'VDF information', 'Frequency changes', 'Types of ATS service'] }
    ],
    check: [
      { q: 'Once checks are complete, a pilot at the holding point should say:', o: ['"Ready for departure"', '"Ready for take-off"', '"Checks complete"', '"Request take-off"'], c: 0 },
      { q: 'When can a pilot report "runway vacated"?', o: ['Once clear of the runway area, past the holding point', 'As soon as the wheels leave the centreline', 'When turning off the runway', 'After shutting down'], c: 0 },
      { q: 'Which of these must always be read back?', o: ['Altimeter settings', 'Surface wind', 'Traffic information', 'Weather reports'], c: 0 }
    ]
  },
  {
    id: 'fis',
    title: 'Flight information services and en-route calls',
    cards: [
      { t: 'UK Flight Information Services', ref: 'CAP413 Ch.2 p27',
        li: ['Basic Service', 'Traffic Service', 'Deconfliction Service'] },
      { t: 'Basic Service', ref: 'CAP774 Ch.2',
        p: ['Advice and information useful for safe and efficient flight: weather, serviceability of facilities, aerodrome conditions, airspace activity and anything else likely to affect safety.', 'Avoiding other traffic is solely the pilot\'s responsibility.'] },
      { t: 'Traffic and Deconfliction Services', ref: 'CAP774 Ch.3/4',
        li: ['Traffic Service: surveillance based. As well as a Basic Service, the controller gives traffic information from radar to help you avoid other traffic.', 'Deconfliction Service: surveillance based. As well as traffic information, the controller gives headings and/or levels to achieve planned deconfliction minima.'] },
      { t: 'Getting a service', ref: 'CAP413 Ch.6 p40/41',
        p: ['Initial call: station callsign, aircraft callsign, the service you want.', 'When told to pass your message: callsign, aircraft type, departure point, destination, position, level, additional details or intentions.'],
        say: [['P', 'Shawbury Radar, G-ABCD, request Basic Service.'], ['G', 'G-CD, Shawbury Radar, pass your message.'], ['P', 'G-CD, PA38, Liverpool to Sleap, 5 miles south of Oulton Park, altitude 2000 feet, squawking 7000.']] },
      { t: 'Position reports', ref: 'CAP413 Ch.3 p13',
        li: ['Aircraft callsign', 'Position', 'Time', 'Level', 'Next position and ETA'],
        say: [['P', 'G-CD, Waverton 37, altitude 1500 feet, estimate Ashcroft 46.']] }
    ],
    check: [
      { q: 'Under a Basic Service, who is responsible for avoiding other traffic?', o: ['The pilot alone', 'The controller', 'The controller and pilot equally', 'Nobody, it is advisory'], c: 0 },
      { q: 'Which service includes headings and/or levels to keep you away from other traffic?', o: ['Deconfliction Service', 'Traffic Service', 'Basic Service', 'Alerting Service'], c: 0 },
      { q: 'What comes last in a standard position report?', o: ['Next position and ETA', 'Level', 'Time', 'Aircraft type'], c: 0 }
    ]
  },
  {
    id: 'emergencies',
    title: 'Emergencies',
    cards: [
      { t: 'Emergency frequency', ref: 'CAP413 Ch.8',
        li: ['International distress frequency: 121.5 MHz', 'Callsign "London Centre" (England and Wales)', 'A network of aerials solves the range problem', 'Make your emergency call first on the frequency you are already using'] },
      { t: 'Distress and urgency', ref: 'CAP413 Ch.8 p1',
        p: ['DISTRESS: threatened by serious and/or imminent danger and requiring immediate assistance. Use MAYDAY.', 'URGENCY: a condition concerning the safety of an aircraft or other vehicle, or of someone on board or in sight, that does not require immediate assistance. Use PAN PAN.'] },
      { t: 'The Mayday call', ref: 'CAP413 Ch.8 p3',
        li: ['MAYDAY MAYDAY MAYDAY', 'Station callsign', 'Aircraft callsign', 'Aircraft type', 'Nature of the emergency', 'Intention of the person in command', 'Position, level and heading', 'Pilot qualification', 'Any other useful information'],
        p: ['On hearing a Mayday, other stations must keep radio silence unless they can help.'] },
      { t: 'The Pan Pan call', ref: 'CAP413 Ch.8 p4',
        p: ['Same order as a Mayday, starting PAN PAN, PAN PAN, PAN PAN.', 'Other stations do not need to keep radio silence on hearing a Pan call.'] },
      { t: 'Imposing silence and cancelling', ref: 'CAP413 Ch.8 p9/11',
        p: ['The aircraft in distress, or the station controlling the incident, may impose radio silence on any station that interferes.', 'To cancel: station callsign, aircraft callsign, "cancel Mayday" (or Pan Pan), what has happened, and your intention.'] },
      { t: 'Relaying an emergency', ref: 'CAP413 Ch.8 p8/9',
        p: ['If you hear a distress call that nobody answers, relay it on the frequency in use and make clear your aircraft is not itself in distress.'],
        say: [['P', 'Mayday Mayday Mayday, Barton Information, G-ABCD, have intercepted Mayday from G-XXAC, R44, engine failure, forced landing, 5 miles north of Warrington, altitude 1000 feet, heading 360, PPL.']] }
    ],
    check: [
      { q: 'What is the international aeronautical emergency frequency?', o: ['121.5 MHz', '123.45 MHz', '135.48 MHz', '118.0 MHz'], c: 0 },
      { q: 'A Pan Pan call is used for:', o: ['Urgency', 'Distress', 'Radio failure', 'A practice engine failure'], c: 0 },
      { q: 'Where should an emergency call be made first?', o: ['On the frequency already in use', 'Always on 121.5 MHz', 'On the SAFETYCOM frequency', 'On the ATIS frequency'], c: 0 }
    ]
  },
  {
    id: 'circuit',
    title: 'The circuit and MATZ crossings',
    cards: [
      { t: 'Calls in the circuit', ref: 'CAP413 Ch.4 p2-4',
        li: ['"G-CD downwind" (or "late downwind")', '"G-CD final"'] },
      { t: 'The overhead join', ref: 'CAP413 Ch.4 p2-4',
        p: ['Join overhead at 1000 ft above circuit height. Descend to circuit height once on the dead side of the runway, and report "G-CD dead side descending". Then join the circuit and call downwind and final as normal.'] },
      { t: 'MATZ crossing: when to call', ref: 'CAP413 Ch.10 p36-38',
        p: ['Call for a Military Aerodrome Traffic Zone crossing at least 15 miles or 5 minutes before the boundary, whichever is sooner.'],
        say: [['P', 'Shawbury Radar, G-ABCD, request MATZ penetration.']] },
      { t: 'MATZ crossing: the exchange', ref: 'CAP413 Ch.10 p36-38',
        p: ['When told to pass your message: callsign, type, departure point, destination, position, level and intentions. Then read back the clearance.'],
        say: [['G', 'G-CD, MATZ penetration approved not below height 1500 feet, QFE 995 hectopascal.'], ['P', 'MATZ penetration approved not below height 1500 feet, QFE 995 hectopascal, G-CD.'], ['G', 'G-CD, readback correct, report entering and leaving the MATZ.'], ['P', 'Wilco, G-CD.']] }
    ],
    check: [
      { q: 'In a standard overhead join, when does the pilot descend to circuit height?', o: ['Once on the dead side of the runway', 'Before reaching the ATZ', 'On the live side, turning crosswind', 'On final approach'], c: 0 },
      { q: 'When should you call for a MATZ crossing?', o: ['At least 15 miles or 5 minutes before the boundary, whichever is sooner', 'At the boundary', 'Within 5 miles of the boundary', 'After crossing the boundary'], c: 0 },
      { q: 'The overhead join is flown at what height?', o: ['1000 ft above circuit height', 'Circuit height', '500 ft above circuit height', '2000 ft above aerodrome level'], c: 0 }
    ]
  }
];
