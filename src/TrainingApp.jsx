import React, { useState, useEffect, useRef } from "react";
import {
  ChevronLeft, ChevronRight, Home, BookOpen, Users, Clock, CheckCircle2, XCircle, AlertTriangle, Bus, Eye, Shield, Phone, GraduationCap, Wrench, Sparkles, TrendingUp, Target, Brain, Zap, RotateCcw, Trophy, MapPin, Moon, FileText, HeartHandshake, Megaphone, Activity, ArrowLeft, Play, ListChecks, Lightbulb, Image as ImageIcon
} from "lucide-react";
import { storageGet, storageSet } from "./storage";

// ============================================================
//  7D TRAINING — INTERACTIVE PRE-SERVICE COURSE (PUBLIC)
//  Sleek dark mode · Prezi-style flow · Free for everyone
// ============================================================

// ---------- (Storage helpers imported above) ----------

// ---------- UNSPLASH IMAGE URLs (hotlinkable, free) ----------
// Format: https://images.unsplash.com/photo-XXXX?w=800&q=80&auto=format
const IMG = {
  inspection_underHood: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=800&q=80&auto=format",
  inspection_checklist: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80&auto=format",
  bus_yellow: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&auto=format",
  bus_school: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80&auto=format",
  mirror_side: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80&auto=format",
  mirror_view: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80&auto=format",
  steering_hands: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80&auto=format",
  road_focused: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80&auto=format",
  intersection: "https://images.unsplash.com/photo-1597152812447-451e361e1c7d?w=800&q=80&auto=format",
  turn_city: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=800&q=80&auto=format",
  reverse_lights: "https://images.unsplash.com/photo-1597007030739-6d2e7172ee6e?w=800&q=80&auto=format",
  parking_lot: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=800&q=80&auto=format",
  highway_open: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80&auto=format",
  highway_merge: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80&auto=format",
  city_traffic: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80&auto=format",
  crosswalk: "https://images.unsplash.com/photo-1502920514313-52581002a659?w=800&q=80&auto=format",
  night_headlights: "https://images.unsplash.com/photo-1517232115160-ff93364542dd?w=800&q=80&auto=format",
  night_road: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80&auto=format",
  scanning_road: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80&auto=format",
  defensive: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80&auto=format",
  traffic_following: "https://images.unsplash.com/photo-1561129955-a99cad1813b3?w=800&q=80&auto=format",
  traffic_jam: "https://images.unsplash.com/photo-1597007030739-6d2e7172ee6e?w=800&q=80&auto=format",
  multilane: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80&auto=format",
  space_cushion: "https://images.unsplash.com/photo-1502920514313-52581002a659?w=800&q=80&auto=format",
  kids_walking: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&auto=format",
  pickup_dropoff: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80&auto=format",
  phone_driving: "https://images.unsplash.com/photo-1556122071-e404cb6f31c0?w=800&q=80&auto=format",
  phone_off: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&q=80&auto=format",
  bus_interior: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80&auto=format",
  students_seated: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&auto=format",
  wheelchair_lift: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80&auto=format",
  accessibility: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80&auto=format",
  mechanic: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80&auto=format",
  engine_check: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?w=800&q=80&auto=format",
  child_sad: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80&auto=format",
  child_alone: "https://images.unsplash.com/photo-1518608774889-b04d2abe7702?w=800&q=80&auto=format"
};

// ---------- CONTENT: 18 TOPICS, EACH WITH 2+ DECKS + SCENARIO ----------
// Each topic has:
//   decks: array of slide objects with { heading, body, image, imageCaption }
//   scenario: { setup, question, options[4 with explanations], correct, explainer, image? }
// Correct answers are intentionally varied (A/B/C/D) and option lengths balanced.

const TOPICS = [
  {
    id: 1, icon: ListChecks, title: "Pre-Trip & Post-Trip Inspection",
    tagline: "Your first defense — and your last.",
    decks: [
      {
        heading: "The Pre-Trip Inspection",
        image: IMG.inspection_underHood,
        imageCaption: "Every shift starts with a documented walkaround.",
        body: "Before you transport a single student, you must complete a daily pre-trip inspection. This isn't a glance — it's a documented checklist. Walk around the vehicle. Check what works, what doesn't, and write it down.\n\nYour pre-trip report must be recorded AND a copy must be carried with you during daily operation. If a defect or deficiency could affect safety or cause a breakdown, you report it in writing to your employer immediately."
      },
      {
        heading: "What You're Checking",
        image: IMG.inspection_checklist,
        imageCaption: "Tires, lights, brakes, mirrors, fluids, doors, horn, seatbelts — and more.",
        body: "Tires: minimum 4/32\" tread depth. Lighting devices: headlights (both beams), directionals, stop lights, reverse lights, four-way flashers, license plate light, school bus lights. Brakes: both service and parking. Plus mirrors, exhaust, fluid leaks, doors, wipers, horn, seatbelts.\n\nDon't forget the safety equipment: 2 chock blocks, first aid kit, mounted and charged fire extinguisher, 3 flares or safety triangles, body fluid clean-up kit, seat belt cutter. Wheelchair vehicles also need a fire/evacuation blanket."
      },
      {
        heading: "Post-Trip is Non-Negotiable",
        image: IMG.bus_school,
        imageCaption: "Walk the whole vehicle. Look in, around, and beneath every seat.",
        body: "After every route, you walk the vehicle. You look IN, AROUND, and BENEATH every single seat. You are searching for sleeping children, lost backpacks, anything left behind.\n\nA driver who fails to perform a post-trip inspection and leaves a child in the vehicle faces a 1-year suspension PLUS 10 hours of mandatory retraining, with 2 of those hours specifically on post-trip inspection. The fine for failing to perform a daily post-trip inspection is at least $50."
      }
    ],
    scenario: {
      setup: "It's 6:45 AM. You overslept. You glance at the tires — they look fine. You hop in, start the engine, and head out. Twenty minutes into your route, the brake pedal starts feeling spongy and the warning light flickers on.",
      question: "What's the root cause of this near-miss?",
      options: [
        "Brake fluid in cold weather always feels mushy at first — this is normal and would have resolved itself once the system warmed up.",
        "The fault is on dispatch — they should have flagged the vehicle for maintenance before you arrived for your shift this morning.",
        "Skipping the brake check in your pre-trip means a documented safety system failure was carried into operation with students likely on board.",
        "Pre-trips are useful but not strictly required if the previous driver completed one within the last 24-hour period covering this shift."
      ],
      correct: 2,
      explainer: "Pre-trip isn't a glance. The brake check (both service and parking brakes) is a required item on the inspection. The vehicle should never have left the lot. A documented pre-trip would have caught this — and the children on board wouldn't have been exposed to brake failure."
    }
  },

  {
    id: 2, icon: Bus, title: "Unique Features of the 7D Vehicle",
    tagline: "Not just a van — a regulated school pupil transport.",
    decks: [
      {
        heading: "What Makes a 7D a 7D",
        image: IMG.bus_yellow,
        imageCaption: "Marked, equipped, inspected — and held to a different standard.",
        body: "A 7D vehicle is a school pupil transport vehicle regulated by Massachusetts law. It carries the School Pupil 'SP' plates on the FRONT and REAR. It has an interior school bus light indicator visible to the driver, and an audible back-up alarm mounted behind the rear axle.\n\nWhile transporting pupils, the School Bus sign must be in the UPRIGHT position. Alternating flashing red signal lights flash continuously while passengers board or exit. Both are federally specified."
      },
      {
        heading: "The Child Reminder System",
        image: IMG.bus_school,
        imageCaption: "An audible alarm designed to force a rear-of-vehicle walk.",
        body: "Vehicles model year 2018 or newer MUST have a Child Reminder System. This is an audible device that beeps when the engine shuts off.\n\nThe disengagement control is intentionally located in the REARMOST seating compartment. To silence the alarm, the driver must physically walk to the back of the vehicle. That walk is by design — it forces a visual check of every seat for sleeping children. Skipping this defeats the entire safety mechanism."
      },
      {
        heading: "Evacuation Plan & Other Essentials",
        image: IMG.bus_school,
        imageCaption: "Plans, equipment, training — all required, all the time.",
        body: "Every 7D vehicle must carry a written EVACUATION PLAN in the vehicle. All drivers must understand and be able to execute it. The company is required to review the plan with drivers at least twice per year and keep written records of those reviews.\n\nWheelchair-equipped 7D vehicles also require a fire/evacuation blanket. All vehicles need the standard safety equipment (extinguisher 2A10BC or greater, 2 chock blocks, 3 triangles, first aid kit, body fluid kit, seat belt cutter)."
      }
    ],
    scenario: {
      setup: "You park at the depot after your afternoon route. You clock out and head to your car. The next morning, a coworker mentions she heard your van beeping all night long in the lot.",
      question: "Which regulatory failure did you commit?",
      options: [
        "You forgot to disengage the Child Reminder System, which by design requires walking to the rearmost seat — meaning you skipped the post-trip visual seat check.",
        "The alarm was probably triggered by a low battery or sensor malfunction; this is a maintenance issue that the morning mechanic team is responsible for resolving today.",
        "You left a window cracked, which activated the interior school bus light indicator's secondary mode — this needs to be reported to dispatch right away.",
        "You forgot to flip the School Bus sign back to its lowered, non-transport position before parking — required after every route to deactivate the rear flashers."
      ],
      correct: 0,
      explainer: "The Child Reminder System's whole purpose is to force a rear-of-vehicle walk. Its control is in the back seat. If it's beeping all night, you never walked back — which means you never visually checked every seat for sleeping children. That's the violation that ends careers and harms children."
    }
  },

  {
    id: 3, icon: Eye, title: "Mirrors, Reference Points & Visual Search",
    tagline: "See first. Then move.",
    decks: [
      {
        heading: "Your Eyes Are Your Primary Safety Tool",
        image: IMG.mirror_side,
        imageCaption: "Mirrors are useless if they're not adjusted — or not used.",
        body: "Mirrors must be in good condition, properly adjusted, and used CONSTANTLY — every 5 to 8 seconds while driving. You should always know what's in front of you, behind you, and on both sides.\n\nThe inspection rules state that mirrors must be mounted one on each side of the vehicle with a clear view to the rear. The sun visor and interior rearview mirror must also be in good condition."
      },
      {
        heading: "Adjusting Your Mirrors Correctly",
        image: IMG.mirror_view,
        imageCaption: "Side mirrors set so you barely see your own vehicle — that's the goal.",
        body: "Side mirrors should be set so the side of your own vehicle is BARELY visible at the inner edge. Most drivers point them too far inward, creating massive blind spots. Set them outward to maximize coverage.\n\nReference points — a specific spot on your hood, the edge of a mirror, a line on the windshield — help you judge where your wheels are during turns, parking, and lane positioning. Every vehicle has different reference points. Learn yours."
      },
      {
        heading: "The Visual Search Pattern",
        image: IMG.scanning_road,
        imageCaption: "Scan deliberately: far, middle, near, mirrors, gauges. Repeat.",
        body: "Don't just look — SCAN. A visual search pattern: far ahead (12-15 seconds), middle distance, near, left mirror, right mirror, interior mirror, instruments. Then repeat.\n\nBefore any maneuver, follow MIRROR → SIGNAL → MIRROR → MOVE. The second mirror check catches the cyclist, motorcycle, or car that appeared in the half-second after your first check."
      }
    ],
    scenario: {
      setup: "You're stopped at a red light. The light turns green. You glance left, glance right, and start to roll forward — and slam the brakes as a cyclist shoots through the intersection on your right, missing your front bumper by inches.",
      question: "Which single change would most reliably prevent this near-miss in the future?",
      options: [
        "Wait three full seconds after every green light before moving, regardless of traffic conditions, so cyclists and pedestrians have a buffer before traffic accelerates.",
        "Do a deliberate left-center-right-left visual sweep before releasing the brake at every green light, because the cyclist becomes visible during a deliberate scan.",
        "Honk twice at every green light as a warning to cyclists and pedestrians who may be trying to clear the intersection during the light change.",
        "Always approach intersections in a lower gear so your acceleration off the line is slower, giving more reaction time for unexpected cross-traffic situations."
      ],
      correct: 1,
      explainer: "A green light is permission, not safety. Professionals do a deliberate left-center-right-left scan before releasing the brake. The extra two seconds catch the cyclist running the light, the pedestrian still in the crosswalk, the car running the yellow. Time-buffering doesn't replace seeing."
    }
  },

  {
    id: 4, icon: Activity, title: "On-Road Skills",
    tagline: "Smooth is safe. Safe is fast enough.",
    decks: [
      {
        heading: "Smooth Inputs Save Lives",
        image: IMG.steering_hands,
        imageCaption: "Hands at 9 and 3. Both of them. Always.",
        body: "Your passengers are children. They aren't braced for sudden braking, sharp turns, or aggressive acceleration. Smooth steering, smooth braking, smooth accelerating — that's the standard.\n\nKeep both hands on the wheel at the 9-and-3 position. Avoid one-handed driving while transporting pupils. The driver's full attention belongs to the road, not to anything else inside or outside the vehicle."
      },
      {
        heading: "Lane Discipline & Anticipation",
        image: IMG.road_focused,
        imageCaption: "Eyes 12-15 seconds ahead. Adjust before there's a problem.",
        body: "Stay centered in your lane. Drifting wastes your space cushion and your attention. Lane discipline is one of the most observable signs of a professional driver.\n\nAnticipate. Defensive drivers see problems 12-15 seconds ahead and begin adjusting BEFORE the problem materializes. Brake lights three cars ahead, a pedestrian glancing at the curb, a kid on a bike wobbling — all signals that something is about to happen."
      },
      {
        heading: "What's Prohibited",
        image: IMG.phone_off,
        imageCaption: "No phones. No food. No anything that takes your attention.",
        body: "While transporting pupils, you're prohibited from: smoking, consuming alcoholic beverages, refueling, using a cellphone, or any other activity that may interfere with safe operation. You must wear a seatbelt at all times during operation.\n\nDoors must be firmly closed and locked when transporting school pupils. Only the driver may occupy the driver's seat. These aren't suggestions — they're the rules of the road for 7D operators."
      }
    ],
    scenario: {
      setup: "A student is shouting from the back row that he forgot his homework folder at home. You're approaching a 35 mph intersection where the traffic light just turned yellow. Your phone is mounted in a holder on the dash. You reach for it to text the parent that you'll have to swing back later.",
      question: "Which problem here is the most serious?",
      options: [
        "Reaching for a mounted phone briefly is a manageable distraction; the bigger issue is allowing students to shout from the back row instead of waiting until you reach the school.",
        "Touching a phone in any form while transporting pupils violates 7D rules, and divided attention at a yellow-light decision point is exactly when a crash happens.",
        "Texting the parent mid-route is technically allowed under hands-free exemptions, but the larger concern is your speed of approach to the yellow light intersection.",
        "Returning for forgotten items is the real problem — the route schedule cannot accommodate detours, and dispatchers don't authorize this kind of route deviation."
      ],
      correct: 1,
      explainer: "Massachusetts law prohibits 7D drivers from any cellphone interaction while transporting pupils — including hands-free, including mounted, including 'just a quick text.' Combine that with a yellow-light decision point and you have the exact ingredients of a serious crash. Pull over to a safe spot, secure the brake, then communicate."
    }
  },

  {
    id: 5, icon: RotateCcw, title: "Turns — Right & Left",
    tagline: "Wide eyes, wider checks.",
    decks: [
      {
        heading: "Right Turns: The Right-Hook Risk",
        image: IMG.intersection,
        imageCaption: "Cyclists pull alongside silently. Check, check, and check again.",
        body: "Right turns are statistically more dangerous than left turns for one reason: cyclists. They pull alongside your right side silently, often in your blind spot, and a turn into them is called a 'right hook' — usually fatal for the cyclist.\n\nProcedure: Signal early. Check your right mirror. Check your right blind spot. Re-check your right mirror just before initiating the turn. Do NOT swing wide into the left lane before turning right."
      },
      {
        heading: "Left Turns: The Crosswalk Risk",
        image: IMG.turn_city,
        imageCaption: "Yield to oncoming, scan the crosswalk you're turning INTO.",
        body: "Left turns require yielding to oncoming traffic AND scanning for pedestrians in the crosswalk on the receiving street. Many drivers focus on oncoming cars and forget the people they're turning toward.\n\nTurn into the NEAREST lane on the receiving street. Don't cut across. Keep your eyes scanning AHEAD into the lane you're entering — not at the turn itself."
      },
      {
        heading: "When in Doubt, Give It Up",
        image: IMG.crosswalk,
        imageCaption: "A missed turn is 30 seconds. A bad turn is a career.",
        body: "If you're not sure you can make the turn safely, don't. A missed turn means going around the block and adding 30 seconds to your route. A botched turn means a collision report, an injury, possibly a criminal referral.\n\nAt intersections, expect the unexpected: pedestrians stepping off curbs, cars running yellows, motorcycles splitting lanes. The professional reflex is to slow down and confirm — not to commit and hope."
      }
    ],
    scenario: {
      setup: "You're making a right turn onto Main Street. You glance at your right side mirror once, signal, and start the turn. Halfway through the maneuver, you feel a thump. A cyclist had pulled alongside your right rear and clipped your quarter panel during the turn.",
      question: "What's the most defensible analysis of what went wrong here?",
      options: [
        "The single right-side mirror check missed a cyclist who pulled alongside in the moments between your check and the turn — a second mirror check immediately before initiating the turn would have caught her.",
        "Cyclists are required to stop behind turning vehicles per state law, so technically the cyclist is at fault and would be cited for failing to yield; your turn execution was procedurally correct.",
        "The thump indicates the cyclist made contact at the rear quarter panel rather than the front, meaning she struck the van after your turn was already initiated — outside your defensive window.",
        "Signaling earlier — at least 200 feet before the turn — would have given the cyclist enough warning to drop behind your vehicle instead of pulling alongside in the first place."
      ],
      correct: 0,
      explainer: "Right-hook collisions happen in the gap between your first mirror check and the actual turn. Cyclists are fast and silent. Professional protocol: check the mirror, check the blind spot, signal, RE-CHECK the mirror, RE-CHECK the blind spot, and only then initiate. The cyclist appeared in that gap — your single check missed her."
    }
  },

  {
    id: 6, icon: ArrowLeft, title: "Backing Up",
    tagline: "If you don't have to, don't.",
    decks: [
      {
        heading: "The Most Dangerous Maneuver",
        image: IMG.reverse_lights,
        imageCaption: "More crashes happen here than anywhere else on the route.",
        body: "Backing up is statistically the most dangerous maneuver a 7D driver performs. Visibility is reduced, kids and bystanders are unpredictable, and the consequences of a backing collision are often catastrophic.\n\nRule one: AVOID it. Plan routes that allow drive-throughs. Park where you can pull forward. If you can engineer the backing out of your day, do it."
      },
      {
        heading: "GOAL: Get Out And Look",
        image: IMG.parking_lot,
        imageCaption: "Before you back up, walk the path you're about to drive.",
        body: "When you must back up: GOAL — Get Out And Look. Walk the path behind your vehicle BEFORE getting in. Look for kids, toys, bikes, low obstacles you can't see from the driver's seat, and anything that might roll into your path.\n\nThe audible back-up alarm warns OTHERS. It does not replace YOUR eyes. The alarm is a supplement to good practice, not a substitute for it."
      },
      {
        heading: "Using a Spotter Correctly",
        image: IMG.reverse_lights,
        imageCaption: "Spotter on the driver side, where you can see them. Period.",
        body: "When a spotter is available, use one. Position them at your DRIVER-side rear, where you can maintain consistent eye contact through the side mirror. A spotter you can't see is no spotter.\n\nAgree on hand signals BEFORE you start moving. Back SLOWLY — idle speed is plenty. Tap the horn twice before initiating the move to warn anyone you can't see. Use all mirrors continuously throughout the maneuver."
      }
    ],
    scenario: {
      setup: "You need to back out of a tight school driveway with no available spotters. A parent walks by and offers, 'I'll watch for you!' Grateful, you wave thanks and start backing while watching her in your right-side mirror.",
      question: "Which of these best identifies the most significant failure here?",
      options: [
        "Accepting help from an untrained civilian spotter inherently creates ambiguity in hand signals and shared assumptions about clearance — a trained spotter from your company should have been requested instead.",
        "Backing at all in a school driveway during pickup hours is the violation, since school policy and 7D best practice both require routes that avoid backing entirely in pupil pick-up zones.",
        "The spotter is on your passenger side where you can only glance at her intermittently — a spotter belongs on the driver side, where you can maintain consistent eye contact through the side mirror.",
        "You didn't tap your horn twice before beginning the back-up maneuver to warn any other unseen pedestrians or kids who might be in the area outside the spotter's field of view."
      ],
      correct: 2,
      explainer: "Spotter position matters as much as having a spotter at all. Driver-side rear lets you watch their hands without taking your eyes off the rear. Passenger-side means glancing across the vehicle — you lose consistent contact. And honestly: when in doubt, GOAL — get out and look yourself. Untrained spotters miss things."
    }
  },

  {
    id: 7, icon: TrendingUp, title: "Highway Driving",
    tagline: "Stay right. Stay smooth. Stay calm.",
    decks: [
      {
        heading: "Following Distance at Speed",
        image: IMG.highway_open,
        imageCaption: "Time, not feet. Count the seconds.",
        body: "On the highway, maintain a 4-5 second following distance minimum. Pick a fixed point — a sign, a line, an overpass. When the vehicle ahead passes it, count one-Mississippi, two-Mississippi. You should reach four before you pass that same point.\n\nIncrease to 6+ seconds in rain, fog, or low visibility. At highway speeds, your stopping distance is measured in hundreds of feet. Your following distance has to give you that distance — plus reaction time."
      },
      {
        heading: "Lane Position & Merging",
        image: IMG.highway_merge,
        imageCaption: "The right lane is the legal lane for slower commercial vehicles.",
        body: "Stay in the right lane except to pass. The right lane is the legal lane for slower vehicles and commercial transports in most situations. You're a passenger transport — not a sports car.\n\nMerging: match the speed of highway traffic BEFORE you join. Don't merge slowly — that's how pile-ups happen. Use the full merge lane to accelerate to highway speed, then join with a safe gap."
      },
      {
        heading: "Exit Planning",
        image: IMG.highway_open,
        imageCaption: "Move to the right lane well before your exit. Never cross at the last second.",
        body: "Exit EARLY. If your exit is in 2 miles and you're in the left lane, start moving right NOW — one lane at a time, with safe gaps. Never cross multiple lanes at the last second to make an exit.\n\nIf you can't make it to the exit safely, take the next exit. A 5-minute detour is nothing compared to a multi-vehicle crash on a highway with children on board. Mirror checks every 5-8 seconds. Always know what's behind you."
      }
    ],
    scenario: {
      setup: "You're on I-90 with a full van of students returning from a field trip. Your exit is in 1 mile and you're stuck in the left lane with traffic packed all around you. You wait until the exit sign appears, then aggressively cross three lanes of traffic to make the exit.",
      question: "What does the professional play look like instead?",
      options: [
        "Activating your four-way flashers as you cross multiple lanes acts as a courtesy warning to other drivers and gives you the legal right to claim the lane changes you need to reach your exit.",
        "Begin moving right at least 1 mile before your exit, one lane at a time with safe gaps; if you can't get over safely in time, calmly take the next exit and rejoin via surface streets.",
        "Honking continuously while signaling tells other drivers your intent is urgent and obligates them under courtesy norms to leave a gap large enough for your van to cross safely.",
        "Slowing significantly below the flow of traffic creates a safer environment for crossing lanes, since you'll have more reaction time and any lane change becomes a deceleration event rather than acceleration."
      ],
      correct: 1,
      explainer: "Last-second multi-lane crosses are how highway pile-ups start. Plan exits at least 1 mile out. Move one lane at a time. And — this is the hardest part for many drivers — if you can't make it safely, TAKE THE NEXT EXIT. A 5-minute detour with kids alive is infinitely better than the alternative."
    }
  },

  {
    id: 8, icon: MapPin, title: "City Driving",
    tagline: "Crowded. Chaotic. Constant scanning.",
    decks: [
      {
        heading: "Lower Speed, Higher Risk",
        image: IMG.city_traffic,
        imageCaption: "25-35 mph zones contain more variables than highways.",
        body: "City speeds are lower — typically 25-35 mph — but the risk per minute is higher. Pedestrians, cyclists, parked cars, double-parkers, opening doors, dogs, kids chasing balls. Every block contains more variables than a mile of highway.\n\nThe defensive driver scans constantly. Eyes up, eyes far ahead, eyes on the sidewalks, eyes on the parked car you're about to pass. Eyes everywhere except your phone."
      },
      {
        heading: "The Door Zone",
        image: IMG.city_traffic,
        imageCaption: "Never drive close enough that an opening door could be hit.",
        body: "Watch for the 'door zone' along streets with parallel-parked cars. Never drive close enough that a suddenly-opened door could strike your vehicle. Give parked cars 3-4 feet of clearance whenever possible.\n\nAnticipate pedestrians stepping out between parked cars, especially near schools, parks, bus stops, and ice cream trucks. A child can appear from behind a parked car in a split second."
      },
      {
        heading: "Pedestrians & Patience",
        image: IMG.crosswalk,
        imageCaption: "Crosswalks are sacred. Yield, always.",
        body: "Massachusetts law requires drivers to yield to pedestrians in crosswalks. Always. Even when you have the right of way. Even when they shouldn't be there. Even when you're late.\n\nBe patient at intersections. Aggressive city driving is a fast track to a lawsuit. Defensive city driving is a fast track to full retirement. The choice is yours, every block, every day."
      }
    ],
    scenario: {
      setup: "You're driving down a busy two-lane city street with parked cars on the right. A delivery truck is double-parked ahead, blocking your lane. You swing slightly into the oncoming left lane to pass — and an oncoming car flashes its lights at you angrily.",
      question: "What should you have done instead?",
      options: [
        "Honked twice at the delivery truck as you approached to clear the lane, since commercial drivers are required by city ordinance to yield right-of-way to school pupil transport vehicles.",
        "Stopped behind the double-parked truck, signaled, waited for oncoming traffic to clear, and then passed using a full lane of opposing space rather than a partial encroachment.",
        "Mounted the sidewalk briefly to bypass the obstruction, which is technically permitted for school pupil transport vehicles when no pedestrians are within 30 feet of the maneuver.",
        "Continued through the slight encroachment since you had right-of-way based on the parked vehicle blocking your lane, and the oncoming driver was the one obligated to yield."
      ],
      correct: 1,
      explainer: "Crossing a center line into oncoming traffic — even briefly, even slightly — is an aggressive maneuver. With kids on board, you wait. Stop behind the obstruction, signal your intent, wait for a clean break in oncoming traffic, and pass with a full lane of clearance. Patience is a professional skill, not a personality trait."
    }
  },

  {
    id: 9, icon: Moon, title: "Night Driving",
    tagline: "Less light. More risk. Slower speed.",
    decks: [
      {
        heading: "Match Speed to Headlight Range",
        image: IMG.night_headlights,
        imageCaption: "If you can't stop in what you can see, you're driving too fast.",
        body: "At night, your stopping distance must fit within your visible distance. If your low beams light up 200 feet of road ahead, you cannot safely drive faster than what 200 feet of stopping distance allows.\n\nThis isn't a guideline — it's physics. A truck doing 55 mph needs roughly 250 feet to stop. If your beams only reach 200, you're driving blind into the last 50 feet."
      },
      {
        heading: "High Beam Etiquette",
        image: IMG.night_road,
        imageCaption: "Dim within 500 ft of oncoming traffic. 300 ft of vehicles ahead.",
        body: "Use high beams on dark roads with no other traffic. But dim them within 500 feet of oncoming vehicles, and within 300 feet of any vehicle you're following.\n\nWhen oncoming high beams blind you, do NOT stare at them. Glance to the right edge of your lane, slow down, and keep moving forward. Staring at oncoming lights destroys your night vision for the next 30-90 seconds."
      },
      {
        heading: "Clean Glass, Clear Vision",
        image: IMG.night_road,
        imageCaption: "Dirty windshield + headlights at night = blinding glare.",
        body: "Clean headlights and a clean windshield matter MORE at night than during the day. Dirty glass scatters light, creating glare that blinds you to pedestrians, cyclists, and animals.\n\nWatch for pedestrians and cyclists who may have no reflective gear. They become visible only when they're already inside your headlight cone — sometimes too late. Slow down. Reduce your speed enough that you can react to anyone you didn't see coming."
      }
    ],
    scenario: {
      setup: "You're driving home from a late after-school trip on a dark country road. An oncoming car is approaching with its high beams on, blinding you. You flash your high beams at them twice to signal them to dim. They don't respond.",
      question: "What's the safest response with students on board?",
      options: [
        "Activate your hazard flashers and brake hard to force the oncoming driver to dim their lights, since high-beam aggression typically de-escalates when the other driver recognizes a serious safety concern ahead.",
        "Keep your high beams on as a counter-measure; equal brightness from both sides cancels out the glare effect and gives you better visibility than dropping to low beams while they remain on high.",
        "Drop your beams to low immediately, glance at the right edge of your lane to preserve your night vision and stay in your lane, and reduce speed until the oncoming vehicle has passed safely.",
        "Honk continuously and maintain speed; the noise plus your headlights will alert the other driver to dim, and slowing down on a dark country road creates rear-end collision risk from behind."
      ],
      correct: 2,
      explainer: "You cannot control other drivers — only your own response. Drop YOUR beams to low. Look at the right edge of your lane to preserve night vision. Slow down. Never escalate a high-beam war with a van full of students. The other driver passes in 3-5 seconds and is gone."
    }
  },

  {
    id: 10, icon: Shield, title: "Defensive Driving",
    tagline: "Expect mistakes. Yours and theirs.",
    decks: [
      {
        heading: "The SIPDE System",
        image: IMG.defensive,
        imageCaption: "Scan, Identify, Predict, Decide, Execute. Constantly.",
        body: "SIPDE is the foundation of professional defensive driving: Scan, Identify, Predict, Decide, Execute. Apply it constantly, on every road, with every other vehicle.\n\nScan: where are the hazards? Identify: what is each hazard? Predict: what might each one do? Decide: what will you do if they do that? Execute: act decisively when needed. This isn't a checklist — it's a mental rhythm running in the background of every mile you drive."
      },
      {
        heading: "Assume Everyone is About to Make a Mistake",
        image: IMG.road_focused,
        imageCaption: "Right-of-way is a legal concept. Physics doesn't care who's right.",
        body: "The defensive driver assumes every other road user is about to make a mistake — and builds in margin for it. The driver next to you might drift. The cyclist might swerve. The pedestrian might step off the curb without looking.\n\nNone of those mistakes will be YOUR fault legally. All of them will be your problem if they happen. Right-of-way is a legal concept. Physics doesn't care who's right. Your job is to deliver kids safely, not to win arguments at intersections."
      },
      {
        heading: "See the Problem Early",
        image: IMG.scanning_road,
        imageCaption: "Eyes up. The single best defensive technique.",
        body: "The single best defensive technique is seeing the problem EARLY. Eyes up. Look far ahead. The driver who sees the brake lights 8 cars ahead has 6 seconds to react. The driver staring at the bumper in front has 0.5 seconds.\n\nCover the brake when approaching hazards — intersections, schools, crosswalks, blind curves. Don't ride the brake; hover over it. The fraction of a second you save by not having to lift off the gas first can be the difference between a stop and a strike."
      }
    ],
    scenario: {
      setup: "You're approaching a green light at a city intersection. You see a car on the cross street still moving toward the intersection — like they might not stop. You have the right of way. You're 4 seconds from the intersection.",
      question: "What does the defensive driver do?",
      options: [
        "Maintain speed and hold your lane discipline since you have the green; the other driver will see your vehicle and brake in time, and yielding right-of-way unnecessarily teaches bad habits in city traffic.",
        "Accelerate to clear the intersection faster, reducing the time window during which the cross-traffic vehicle could enter your path; speed is your friend when another driver appears to be wavering on a stop.",
        "Honk continuously and flash your headlights as you approach, which signals to the cross-traffic driver that you are committed to the intersection and obligates them to yield under the rules of the road.",
        "Cover the brake, slow slightly, scan for an escape route on either side of your lane, and be ready to stop fully — even though you legally have the right of way to proceed."
      ],
      correct: 3,
      explainer: "Right of way is a legal concept. Physics doesn't care who's right. A defensive driver gives up right-of-way to AVOID a crash. Your job is to deliver kids safely — not to win arguments. Cover the brake, slow slightly, plan an escape route. If the other driver stops, you lose nothing. If they don't, you've already prepared."
    }
  },

  {
    id: 11, icon: Target, title: "Following Distance",
    tagline: "Time, not feet.",
    decks: [
      {
        heading: "Measure in Seconds, Not Feet",
        image: IMG.traffic_following,
        imageCaption: "Pick a fixed point. Count after the car ahead passes it.",
        body: "Following distance is measured in SECONDS, not car lengths. Car lengths are inconsistent. Seconds give you a real-time, speed-adjusted measurement.\n\nTo measure: pick a fixed point ahead — a sign, a road line, an overpass. When the vehicle ahead of you passes that point, start counting: one-Mississippi, two-Mississippi. Stop counting when YOU pass the same point. That's your following distance, in seconds."
      },
      {
        heading: "Baseline and Adjustments",
        image: IMG.traffic_jam,
        imageCaption: "4 seconds minimum. Add for rain, fog, snow, night, heavy load.",
        body: "Minimum following distance: 4 seconds in normal conditions. Add a second for each of these: rain, fog, snow, night, heavy passenger load, narrow road, mountain road.\n\nA driver going 35 mph travels about 51 feet per second. A 2-second gap is 102 feet — barely enough to react and stop in good conditions. In rain, that's not enough. On ice, that's a crash waiting to happen."
      },
      {
        heading: "When Someone Tailgates You",
        image: IMG.traffic_following,
        imageCaption: "Don't brake-check. Don't speed up. Just give yourself more room.",
        body: "If someone tailgates you, do NOT brake-check them. Do NOT speed up to escape. Both responses create more risk.\n\nInstead: INCREASE your front following distance. Give yourself even more room to react smoothly to anything ahead. If a sudden brake is needed, your additional space lets you brake more gradually — and gives the tailgater more time to react too. Let them pass when it's safe."
      }
    ],
    scenario: {
      setup: "It's raining. You're on a 40 mph road following a sedan, keeping what feels like a comfortable distance. You decide to time it: 'one-Mississippi, two-Mississippi' — and then the sedan passes the road sign you were tracking.",
      question: "What does this tell you about your following distance?",
      options: [
        "A 2-second gap is appropriate for the road conditions described, because rain reduces speed-related risk by forcing all drivers to be more cautious overall, evening out reaction-time requirements across the flow.",
        "You're following dangerously close — wet roads require at least 5 seconds (the 4-second baseline plus 1 second for rain), and your current 2-second gap doesn't provide enough stopping room.",
        "Two seconds is the legal minimum following distance for passenger vehicles on roads with posted speed limits at or below 45 mph, so you're operating within the regulatory framework even if it feels uncomfortable.",
        "Following distance timing should only be calculated on dry pavement at posted highway speeds; using the Mississippi count on wet city streets produces unreliable measurements and should be replaced with car-length estimation."
      ],
      correct: 1,
      explainer: "Many drivers feel safe at 2 seconds. They're wrong. Good conditions: 4 seconds minimum. Rain: 5+. Snow or ice: 6-8. Wet roads can DOUBLE your stopping distance. Build the buffer BEFORE you need it. A van full of kids needs more room than a sedan with one adult."
    }
  },

  {
    id: 12, icon: Sparkles, title: "Space Cushion",
    tagline: "Buy yourself room to think.",
    decks: [
      {
        heading: "Empty Space = Time + Options",
        image: IMG.multilane,
        imageCaption: "Space around the vehicle is your most valuable resource.",
        body: "A space cushion is the empty space around your vehicle — front, back, left, right. It buys you time and options when something goes wrong.\n\nThink of it as your insurance policy. The more cushion you have, the more time you have to see, decide, and act. The less cushion you have, the more your options collapse to 'hope nothing happens.'"
      },
      {
        heading: "All Four Sides Matter",
        image: IMG.multilane,
        imageCaption: "Don't drive next to other vehicles for long.",
        body: "Front: 4+ seconds following distance (see previous topic). Rear: you can't control directly, but you can move forward, change lanes, or let tailgaters pass. Sides: don't drive next to other vehicles for long.\n\nSide cushions matter because they're your ESCAPE LANES. If something happens in front of you, you need a place to swerve. If you're boxed in by vehicles on both sides, you have no escape — only impact."
      },
      {
        heading: "Active Repositioning",
        image: IMG.space_cushion,
        imageCaption: "Constantly adjust to keep escape paths open.",
        body: "Don't stay clustered with other vehicles. Either pass them or drop behind. Reposition constantly to keep at least one escape lane open at all times.\n\nDefensive question to ask yourself every 30 seconds: if hazard A appears right now, where do I go? Always have an answer. If you can't answer, change your position until you can."
      }
    ],
    scenario: {
      setup: "On a 3-lane highway, you're in the middle lane. A semi-truck is in the right lane, exactly alongside you. A sedan is in the left lane, also alongside you. You've been driving in this perfect three-abreast formation for several miles, all going the same speed.",
      question: "Why is this situation dangerous?",
      options: [
        "Maintaining a consistent three-abreast formation is actually one of the safer highway configurations because it keeps speed predictable across all lanes and reduces lane-change events that statistically cause most highway crashes.",
        "The semi-truck creates aerodynamic turbulence that destabilizes your van at sustained speed, making the formation acceptable for short periods but risky over extended distances like several miles together.",
        "You're boxed in with no escape lane on either side; if anything happens in front of you, swerving is not an option — break the cluster by passing the truck or dropping behind it.",
        "Three vehicles traveling at identical speeds creates a synchronized braking risk where all three would need to react simultaneously to any forward hazard, multiplying the chance of a chain-reaction collision."
      ],
      correct: 2,
      explainer: "Lasting clusters of vehicles are a defensive driver's nightmare. If the car ahead brakes hard, you have nowhere to go. Boxed-in is the position you're trying to avoid every minute you drive. Constantly reposition — either pass or drop back — to maintain at least one open escape lane."
    }
  },

  {
    id: 13, icon: GraduationCap, title: "Student Pick-Up & Drop-Off",
    tagline: "The most dangerous 60 seconds of every route.",
    decks: [
      {
        heading: "Approach Pickup Areas with Extreme Care",
        image: IMG.kids_walking,
        imageCaption: "Slow down well before. Scan for running children.",
        body: "Your responsibility to a pupil starts some distance from a stop. Approach designated pickup areas with EXTREME care. Slow down well before. Scan for children running toward the vehicle, parents waving from porches, dogs in the street.\n\nMany kids will run. Some will dart across the street. A driver going even 15 mph who hits a child can change everything for everyone involved — forever."
      },
      {
        heading: "While Boarding and Exiting",
        image: IMG.pickup_dropoff,
        imageCaption: "Red lights flashing. Sign upright. Driver alert.",
        body: "While passengers board or exit, school bus RED signal lights must flash continuously. The School Bus sign must be upright. Direct or assist pupils immediately to their seats.\n\nBefore deactivating the red signal lights: confirm all passengers are safely seated AND properly restrained. Children 12 and under must comply with the child passenger restraint law (MGL c90 Sec 7AA). Both you and the children must wear seat belts."
      },
      {
        heading: "Crossing the Road",
        image: IMG.crosswalk,
        imageCaption: "Pupils cross IN FRONT. Never behind.",
        body: "When unloading, you are responsible for student safety as they cross the road. Make sure pupils cross IN FRONT of the vehicle — never behind. The blind spot directly behind a 7D vehicle is huge and dangerous.\n\nMake sure school bus red signal lights are flashing as students cross. If you must leave the vehicle to assist a student, first secure the emergency brake, shut off the engine, and remove the ignition key."
      }
    ],
    scenario: {
      setup: "You drop off Sarah at her stop. She gets off the vehicle, then walks to the back of the van to grab a backpack she left at the rear curb. Then she heads BEHIND the vehicle to cross the street. You're watching her in your rearview mirror.",
      question: "What's the most critical safety violation occurring here?",
      options: [
        "Sarah crossed behind the vehicle rather than in front — Massachusetts law and 7D protocol require students always cross in front, where the driver has direct sight, and you should have stopped her and redirected her.",
        "You permitted Sarah to retrieve a personal item from outside the vehicle after disembarking, which extends your supervisory window beyond the standard drop-off procedure and creates unmanaged liability exposure.",
        "Watching Sarah through the rearview mirror means your eyes are not on the road ahead during a critical drop-off moment — your attention should have remained forward-facing to scan for traffic approaching the stop.",
        "Sarah retrieved her backpack on the wrong side of the vehicle for her crossing route; she should have collected the bag before exiting the bus rather than walking around the exterior to find it."
      ],
      correct: 0,
      explainer: "Crossing behind a 7D vehicle is one of the most dangerous things a student can do. Your blind spot back there is enormous. State law and 7D protocol require students cross IN FRONT, in clear sight, with red lights flashing. The moment you see her heading behind, you stop her, walk her around to the front, and supervise the cross."
    }
  },

  {
    id: 14, icon: Phone, title: "Cell Phone Use",
    tagline: "Zero tolerance. Zero exceptions.",
    decks: [
      {
        heading: "The Rule is Simple: No.",
        image: IMG.phone_driving,
        imageCaption: "Prohibited. Hands-free is also prohibited.",
        body: "7D drivers are PROHIBITED from using a cellphone while operating the vehicle with pupils on board. This includes hands-free calling. Massachusetts has stricter rules for commercial pupil transport than for regular passenger vehicles.\n\nTexting, browsing, checking maps, returning calls, taking calls — all prohibited. The rule isn't about how dangerous each interaction is. The rule is that your attention belongs to the children and the road. Period."
      },
      {
        heading: "When You Must Communicate",
        image: IMG.phone_off,
        imageCaption: "Pull over to a safe spot. Secure the brake. Then talk.",
        body: "When you genuinely need to communicate: pull over to a safe location. Secure the emergency brake. If you're getting out of the vehicle, shut off the engine. Then make your call.\n\nIf dispatch needs you and you can't safely pull over right now, they wait. Your boss waits. The school waits. The children come first, always."
      },
      {
        heading: "GPS and Navigation",
        image: IMG.phone_driving,
        imageCaption: "GPS is acceptable if mounted and pre-programmed. Don't interact while moving.",
        body: "A GPS unit or phone running navigation is acceptable IF it's mounted on the dash and pre-programmed before you started moving. Glance at the screen briefly — don't stare. Don't reach for it. Don't interact with it while the vehicle is in motion.\n\nIf you need to change the destination, voice route, or stop, pull over first. The same rule applies: passenger safety first, navigation second."
      }
    ],
    scenario: {
      setup: "Your dispatcher calls during a route. Your phone is mounted in a dashboard holder. You think, 'It's hands-free, it's the boss, this'll take 30 seconds.' You reach over and tap accept.",
      question: "Should you have taken the call?",
      options: [
        "Yes, because the call came from dispatch on a hands-free mounted system and lasted less than a minute, falling within the practical exemption that 7D rules grant for brief operational communications with company supervisors.",
        "Yes, but only if you keep the call under 60 seconds and avoid any discussion that requires you to look away from the road; longer or more complex conversations would require pulling over first.",
        "No — Massachusetts 7D rules prohibit ALL cellphone interaction while transporting pupils, including hands-free, including mounted, including calls from the boss; pull over to a safe spot and then return the call.",
        "No, unless you first confirm via a single brief acknowledgment that you'll call back in two minutes; this exception exists for time-critical dispatch communications and is documented in your operations manual."
      ],
      correct: 2,
      explainer: "Massachusetts rules for school pupil transport are stricter than for regular drivers. ALL cellphone interaction is prohibited while operating with kids on board — including hands-free, including mounted, including 'just a quick call from the boss.' Pull over, secure the brake, then communicate. The boss can wait. The kids cannot."
    }
  },

  {
    id: 15, icon: Users, title: "Student Management",
    tagline: "Calm authority. Clear expectations.",
    decks: [
      {
        heading: "You Are Responsible for Order",
        image: IMG.bus_interior,
        imageCaption: "Set expectations early. Enforce them calmly.",
        body: "You are responsible for maintaining order on the vehicle. Set expectations on day one: assigned seats if used, seatbelts on before moving, indoor voices, no standing, no objects out the window.\n\nIf a pupil presents a disciplinary problem, the pupil should be reported to the appropriate authorities according to the procedures established by your employer. You are not responsible for discipline IN the moment — you are responsible for safety. Discipline gets escalated; safety gets enforced."
      },
      {
        heading: "Never Argue While Driving",
        image: IMG.students_seated,
        imageCaption: "Calm voice. Don't engage. Pull over if needed.",
        body: "Never engage in an argument with a student while driving. Acknowledge, redirect, and report. Your tone matters: calm, firm, respectful. Never yell. Never threaten. Never punish physically.\n\nIf a situation becomes genuinely unsafe — kids fighting, a student trying to open a door, an object being thrown at you — pull over to a SAFE location, stop the vehicle, then address it. Never argue while in motion. Never."
      },
      {
        heading: "Authority Comes from Composure",
        image: IMG.bus_interior,
        imageCaption: "The calm driver gets respect. The yelling driver gets ignored.",
        body: "The driver kids respect is the calm one. The driver kids ignore is the one who yells. Volume is a sign of losing control. Composure is a sign of being in control.\n\nGreet every student by name. Treat them with dignity. Document incidents. Report patterns. The relationship you build with your route — over weeks and months — is what makes the work both possible and meaningful."
      }
    ],
    scenario: {
      setup: "Two 4th graders in the back row are screaming at each other about a video game. You shout from the front, 'Knock it off RIGHT NOW or I'm pulling over!' They get louder.",
      question: "What's the better professional response?",
      options: [
        "Pull over safely, stop the vehicle, calmly tell them you'll resume the route when they're quiet, document the incident, and report it to your supervisor and school per company procedures.",
        "Continue driving while raising your voice further to establish authority, since 4th graders respond to escalation patterns and backing down would undermine your control of the bus for the rest of the school year.",
        "Threaten to drop them off at the next bus stop rather than their assigned stop, which creates a consequence kids understand and re-establishes your control without requiring you to actually stop the vehicle.",
        "Turn up the radio loud enough to drown out their screaming and continue the route, then address both students individually as they exit the bus at their respective stops to discuss the incident."
      ],
      correct: 0,
      explainer: "Shouting while driving raises the threat level inside the vehicle, distracts you from the road, and signals to the kids that you've lost control. The professional move: pause the route, calm the environment, document, report. Authority comes from composure, not volume. The route resumes when the bus is safe."
    }
  },

  {
    id: 16, icon: HeartHandshake, title: "Special Needs Students",
    tagline: "Patience. Training. Dignity.",
    decks: [
      {
        heading: "Know Each Student's Needs",
        image: IMG.wheelchair_lift,
        imageCaption: "Equipment, restraints, medical considerations — know them all.",
        body: "Special needs students may require specific equipment — wheelchair lift, harness, child seat — and specific procedures. Know each student's needs, restraints, and any medical considerations BEFORE the route begins.\n\nAllow extra time at every stop. Never rush. The expectation of more time should be built into the route schedule. If your schedule doesn't allow it, that's a schedule problem, not a student problem."
      },
      {
        heading: "Wheelchair Securement",
        image: IMG.accessibility,
        imageCaption: "4 tie-downs on the chair. Lap and shoulder belt on the student. Every trip.",
        body: "Wheelchair securement requires FOUR tie-downs on the wheelchair itself — two at the front and two at the rear, attached to dedicated anchor points on the vehicle. Plus a separate occupant restraint on the student: a lap belt AND a shoulder belt.\n\nBoth systems are required. Every trip. Every time. Shortcuts on this have killed students. Federal and state rules are explicit and identical: 4 chair tie-downs, separate occupant restraint."
      },
      {
        heading: "Dignity is Non-Negotiable",
        image: IMG.accessibility,
        imageCaption: "Patience, respect, and presence — at every interaction.",
        body: "Communicate at the student's level. Some students may not speak — your tone, body language, and patience are what they read. Never speak down. Never speak about a student as if they're not there.\n\nMaintain the dignity of every passenger at all times. The way you load, transport, and unload a special needs student says everything about your professionalism. The student notices. So do their parents, their teachers, and your supervisor."
      }
    ],
    scenario: {
      setup: "A wheelchair-using student is loaded onto your van. You're running 5 minutes late on a 15-minute route. You secure the chair with 2 of the 4 tie-downs — figuring 'it's a short trip and the chair feels stable.'",
      question: "Is this securement acceptable for a short, low-speed route?",
      options: [
        "Yes, for routes under 20 minutes at speeds below 35 mph, abbreviated 2-point securement is acceptable per the wheelchair manufacturer's short-haul guidance and federal short-route exemptions for school pupil transport.",
        "Yes, provided the chair feels stable when you test it by gently rocking it from side to side, since the practical securement test (no movement under hand pressure) supersedes the strict count of tie-down points in real-world operation.",
        "Acceptable only if a second adult is present in the vehicle to monitor the wheelchair during transit and respond to any shifting, which provides equivalent occupant protection through human supervision rather than mechanical securement.",
        "Not acceptable under any circumstance — federal and state rules require all 4 tie-downs on the chair AND a separate occupant restraint (lap and shoulder belt) on the student, every single trip without exception."
      ],
      correct: 3,
      explainer: "Shortcuts on wheelchair securement have killed students. Federal and state rules are not negotiable: 4 tie-downs on the chair, separate occupant restraint on the person. Every trip. No exceptions. Not for short routes. Not for slow speeds. Not because you're running late. The student's life is worth the extra two minutes."
    }
  },

  {
    id: 17, icon: Wrench, title: "Preventative Measures (Vehicle Reliability)",
    tagline: "Catch it early. Fix it fast.",
    decks: [
      {
        heading: "Report Defects Promptly. In Writing.",
        image: IMG.mechanic,
        imageCaption: "Verbal reports get forgotten. Written reports get fixed.",
        body: "Report ANY defect or deficiency in writing to your employer PROMPTLY — same day. This isn't optional and it isn't a casual mention to a coworker. It's a written record.\n\nPre-trip reports must be RECORDED and a copy must be carried during daily operation. The pre-trip is your formal documentation of vehicle condition. If something fails later, the pre-trip is the evidence that you did your job correctly."
      },
      {
        heading: "Listen, Smell, Feel",
        image: IMG.engine_check,
        imageCaption: "Unusual noises, smells, vibrations — early warnings.",
        body: "Your senses are early-warning systems. Unusual noises: grinding, knocking, hissing. Unusual smells: burning, gas, electrical. Vibrations: shaking, pulling, soft brakes. Each one is a clue that something is starting to fail.\n\nDon't wait. Brake noise today means brake failure tomorrow. The vehicle that 'kinda smells funny' might be leaking fuel onto a hot exhaust. Trust your senses and act on what they tell you."
      },
      {
        heading: "Routine Checks Save Lives",
        image: IMG.mechanic,
        imageCaption: "Tire pressure weekly. Fluids regularly. Stickers current.",
        body: "Check tire pressure weekly — underinflated tires increase blowout risk. Monitor fluid levels: engine oil, coolant, brake fluid, windshield washer fluid. Keep an eye on warning lights.\n\nSemi-annual 7D inspections AND annual state inspection are both required. Don't drive on an expired sticker — it's both illegal and a sign of inattention. The inspection cycle exists to catch problems before they catch you on the road."
      }
    ],
    scenario: {
      setup: "For three days in a row, you've noticed a faint grinding sound when applying the brakes. It's subtle. You figure you'll mention it to the shop next week when you're scheduled for routine maintenance anyway.",
      question: "Is waiting until next week acceptable?",
      options: [
        "Pumping the brakes more aggressively at stops will help reseat the brake pads and may resolve the grinding noise without requiring early service intervention — this is a common technique that experienced drivers use.",
        "Faint grinding for three days indicates pads are gone and metal is contacting rotors; this is a same-day written report item, vehicle out of service until repaired, regardless of next week's scheduled maintenance.",
        "Since the grinding is faint and intermittent rather than continuous, the brakes still have sufficient material to operate safely for the rest of the week; the upcoming maintenance appointment will catch the issue in time.",
        "Subtle brake noise typically resolves itself once the brakes warm up during normal operation, especially in cooler weather; if the sound persists past the morning warm-up, then a report becomes necessary."
      ],
      correct: 1,
      explainer: "Brake noise = metal on metal = pads gone = rotor damage = potential brake failure. Three days of faint grinding is three days of warning that the system is at the end of its life. Same-day written report. Vehicle out of service until repaired. Children's lives are not a 'next week' problem."
    }
  },

  {
    id: 18, icon: Megaphone, title: "Bullying",
    tagline: "See it. Stop it. Report it.",
    decks: [
      {
        heading: "Drivers See What Teachers Don't",
        image: IMG.child_alone,
        imageCaption: "The bus is where bullying often happens — and it's your watch.",
        body: "Bullying on school transport is common — and it's your responsibility to recognize and address it. The bus is one of the few spaces in a child's school day with no adult immediately present except you. Bullies know this.\n\nYou're not paranoid for watching. You're doing your job. Bullying is a school safety matter, not a 'kids being kids' matter. The damage it causes is real, lasting, and sometimes life-altering."
      },
      {
        heading: "Recognizing the Patterns",
        image: IMG.child_sad,
        imageCaption: "Verbal taunts, exclusion, sudden withdrawal, students moving seats.",
        body: "Watch for: verbal taunts and name-calling, deliberate exclusion, physical contact, threats, students suddenly moving away from a specific seat, students who go quiet, students who used to chat now sitting alone.\n\nPattern matters more than any single incident. Three days in a row of the same dynamic — a louder kid next to a quieter kid who's now crying silently — is a pattern. Patterns require intervention."
      },
      {
        heading: "Stop, Document, Report, Escalate",
        image: IMG.child_alone,
        imageCaption: "Your role: stop it on the bus, document it, escalate it.",
        body: "When you see bullying: stop the behavior immediately and calmly. Separate students if it's safe. Document who was involved, when it happened, what was said or done. Pull over if you need to write notes.\n\nReport every incident to your supervisor AND the school. Don't sit on it. Build a culture of respect: greet every student by name. The kids you greet are less likely to bully. Your presence and your attention save children from years of damage."
      }
    ],
    scenario: {
      setup: "You notice for the third day in a row that a quiet student takes the same seat next to a louder student who has been heard saying mean things. Today, the quiet student is crying silently in their seat. You're 5 minutes from the school.",
      question: "What's the right professional response?",
      options: [
        "Mentally note the situation and observe for one more day to confirm a clear pattern before involving school administration, since reporting too early on insufficient evidence can damage your credibility for future, more serious incidents.",
        "Reassign seats starting tomorrow morning so the quiet student is up front near you and the louder student is mid-bus where you can watch them in the mirror, then re-evaluate after a week of the new arrangement.",
        "When you arrive at school, walk the crying student into the building yourself, report the pattern to the principal AND your supervisor with documented details, and follow up to make sure intervention is happening.",
        "Address both students together at the school stop with a brief, firm conversation about kindness on the bus, then continue monitoring the seat dynamic in the coming days to see if the situation resolves on its own."
      ],
      correct: 2,
      explainer: "Repeated behavior plus a crying student equals a bullying pattern that requires intervention NOW — not tomorrow, not after one more day. Walk the student in. Report to the principal and your supervisor. Document everything. Drivers see things teachers don't. Your report could save this child from years of damage."
    }
  }
];

// ---------- EXAM POOL: 100 QUESTIONS ----------
// Note: per question, answer index 'a' is the correct one. Options will be shuffled at runtime.
const EXAM_POOL = [
  { q: "What is the minimum tire tread depth required for a 7D vehicle?", o: ["2/32 inch", "3/32 inch", "4/32 inch", "5/32 inch"], a: 2 },
  { q: "A 7D Certificate is valid for how long?", o: ["6 months", "1 year", "2 years", "3 years"], a: 1 },
  { q: "Drivers over the age of 70 are issued 7D certificates valid for:", o: ["1 year", "6 months", "3 months", "2 years"], a: 1 },
  { q: "When does a 7D driver perform a post-trip inspection?", o: ["Once a week", "After every route", "Only when requested", "Monthly"], a: 1 },
  { q: "What is the penalty for failing to perform a post-trip inspection where a child is left in the vehicle?", o: ["A warning", "30-day suspension", "1-year suspension plus 10 hours of training", "Loss of license permanently"], a: 2 },
  { q: "Which of these is PROHIBITED while transporting pupils?", o: ["Wearing a seatbelt", "Smoking", "Maintaining order", "Using mirrors"], a: 1 },
  { q: "While passengers board or exit your vehicle, what must be flashing?", o: ["Hazard lights", "Yellow caution lights", "School bus red signal lights", "Brake lights"], a: 2 },
  { q: "Students should always cross the road:", o: ["Behind the vehicle", "In front of the vehicle", "Either way is fine", "Whichever is faster"], a: 1 },
  { q: "Vehicles model year 2018 or newer must have:", o: ["A backup camera", "A child reminder system", "A dashcam", "A two-way radio"], a: 1 },
  { q: "The child reminder system control is located:", o: ["By the driver's seat", "In the middle row", "In the rearmost seating compartment", "On the dashboard"], a: 2 },
  { q: "What does GOAL stand for in backing safety?", o: ["Go On A Lap", "Get Out And Look", "Glance Over And Listen", "Gear Off And Lock"], a: 1 },
  { q: "Minimum following distance in normal conditions is:", o: ["1 second", "2 seconds", "4 seconds", "8 seconds"], a: 2 },
  { q: "In rainy conditions, you should add how much to your following distance?", o: ["Nothing", "1 second or more", "Stop entirely", "Half a second"], a: 1 },
  { q: "Which of these is required safety equipment in a 7D vehicle?", o: ["Spare tire", "Seat belt cutter", "GPS unit", "Sunshades"], a: 1 },
  { q: "How many chock blocks are required?", o: ["1", "2", "3", "4"], a: 1 },
  { q: "How many flares or safety triangles are required?", o: ["1", "2", "3", "4"], a: 2 },
  { q: "What is the maximum age of a medical evaluation for a 7D application?", o: ["30 days", "60 days", "90 days", "180 days"], a: 2 },
  { q: "Who CANNOT sign the 7D medical certificate?", o: ["A physician", "A nurse practitioner", "A physician assistant", "A chiropractor"], a: 3 },
  { q: "Cellphone use while transporting pupils is:", o: ["Allowed hands-free", "Allowed in emergencies", "Prohibited", "Allowed for dispatch only"], a: 2 },
  { q: "Insulin-dependent diabetic drivers are issued 7D certificates valid for:", o: ["1 year", "6 months", "3 months", "Not eligible"], a: 1 },
  { q: "The School Bus sign must be in what position while transporting pupils?", o: ["Down", "Upright", "Removed", "Folded"], a: 1 },
  { q: "What is the minimum visual acuity required for a 7D certificate (each eye)?", o: ["20/20", "20/40", "20/60", "20/100"], a: 1 },
  { q: "What is the minimum horizontal peripheral field of vision required?", o: ["90 degrees", "120 degrees", "150 degrees", "180 degrees"], a: 1 },
  { q: "If your 7D certificate lapses for more than two years, you must:", o: ["Pay a small fine", "Wait 30 days", "Complete all steps of the initial 7D process", "Take a written test only"], a: 2 },
  { q: "Pre-service training for new 7D drivers must be at least:", o: ["1 hour", "2 hours", "4 hours", "8 hours"], a: 1 },
  { q: "In-service training for 7D renewals must be at least:", o: ["2 hours", "4 hours", "6 hours", "8 hours"], a: 3 },
  { q: "How often must the company review the evacuation plan with drivers?", o: ["Once a year", "At least twice per year", "Monthly", "Only when hired"], a: 1 },
  { q: "Steering wheel play should not exceed:", o: ["1 inch", "2 inches on a wheel up to 18 inches", "4 inches", "There is no limit"], a: 1 },
  { q: "Which is NOT required equipment in the 7D vehicle interior?", o: ["Heater and defroster", "School bus light indicator", "TV monitor", "Audible back-up alarm"], a: 2 },
  { q: "Pre-trip inspection reports must be:", o: ["Mental notes only", "Recorded and carried with the operator", "Filed weekly", "Optional"], a: 1 },
  { q: "An applicant for a 7D certificate is ineligible if convicted of OUI within the past:", o: ["1 year", "3 years", "5 years", "10 years"], a: 2 },
  { q: "Wheelchair securement requires how many tie-downs on the wheelchair?", o: ["2", "3", "4", "5"], a: 2 },
  { q: "Wheelchair-using passengers require:", o: ["Only chair securement", "Only an occupant restraint", "Both chair securement and a separate occupant restraint (lap and shoulder belt)", "Nothing extra"], a: 2 },
  { q: "The driver must wear a seatbelt:", o: ["Only on highways", "At all times while operating the vehicle", "Only with pupils on board", "Optional"], a: 1 },
  { q: "Only this person may occupy the driver's seat:", o: ["The driver", "The dispatcher", "Any employee", "A supervisor"], a: 0 },
  { q: "Before leaving the vehicle to assist a pupil, you must:", o: ["Honk twice", "Secure emergency brake, shut off engine, remove ignition key", "Open all doors", "Call dispatch"], a: 1 },
  { q: "A post-trip inspection requires looking:", o: ["At the dashboard", "In, around, and beneath every seat", "Only at empty seats", "Outside the vehicle only"], a: 1 },
  { q: "The renewal notice from the RMV is sent how many days before expiration?", o: ["30 days", "60 days", "90 days", "120 days"], a: 2 },
  { q: "Mirrors must be mounted:", o: ["On one side only", "One on each side with a clear view to the rear", "Inside only", "Only on the driver's side"], a: 1 },
  { q: "Side doors and rear doors must have:", o: ["An emergency door buzzer or warning device", "A spare key", "A latch only", "A camera"], a: 0 },
  { q: "The audible back-up alarm shall be located:", o: ["Inside the dashboard", "Behind the rear axle", "On the front bumper", "In the engine bay"], a: 1 },
  { q: "An applicant must wait how many years after a conviction of MGL c90 Sec 24 to be eligible for a 7D certificate?", o: ["2 years", "3 years", "5 years", "10 years"], a: 2 },
  { q: "Massachusetts child passenger restraint law applies to children:", o: ["Under 5", "Under 8", "Age 12 and under", "All children"], a: 2 },
  { q: "The fine for failing to perform a daily post-trip inspection is at least:", o: ["$25", "$50", "$100", "$250"], a: 1 },
  { q: "Which is true about driving in fog?", o: ["Use high beams", "Use low beams and increase following distance", "Drive faster to get out of it", "Turn off all lights"], a: 1 },
  { q: "Approximately how far ahead should a defensive driver be scanning?", o: ["2–4 seconds", "12–15 seconds", "30 seconds", "1 mile"], a: 1 },
  { q: "When merging onto a highway, you should:", o: ["Drive slowly so traffic can adjust", "Match the speed of traffic and merge with a safe gap", "Stop at the end of the merge lane", "Use the shoulder"], a: 1 },
  { q: "Studded tires are NOT permitted between:", o: ["January 1 and June 1", "May 1 and November 1", "March 1 and October 1", "Anytime"], a: 1 },
  { q: "What kind of mirror adjustment minimizes blind spots?", o: ["See lots of your own vehicle in side mirrors", "Just barely see your own vehicle at the inner edge of side mirrors", "Mirrors angled at the sky", "Mirrors angled at the ground"], a: 1 },
  { q: "If you encounter a tailgater, you should:", o: ["Brake check them", "Speed up", "Increase your front following distance and let them pass when safe", "Honk"], a: 2 },
  { q: "The SIPDE driving system stands for:", o: ["Scan, Identify, Predict, Decide, Execute", "See, Investigate, Pass, Drive, Exit", "Stop, Inspect, Park, Drive, Engage", "Steer, Indicate, Pause, Drive, Enter"], a: 0 },
  { q: "Bullying on the vehicle should be:", o: ["Ignored — it's normal", "Stopped, documented, and reported", "Punished by removing the student", "Handled with yelling"], a: 1 },
  { q: "If a student is disciplinary issue, you should:", o: ["Discipline them yourself", "Report to appropriate authorities per employer procedures", "Drop them off on the side of the road", "Yell at them"], a: 1 },
  { q: "When backing up, the audible alarm:", o: ["Replaces the need to use mirrors", "Warns others but doesn't replace your eyes", "Is optional", "Only sounds at night"], a: 1 },
  { q: "The recommended hand position on the steering wheel is:", o: ["10 and 2", "8 and 4", "9 and 3", "One hand at 12"], a: 2 },
  { q: "Before deactivating red signal lights at a stop, you must confirm:", o: ["The route is on schedule", "All passengers are safely seated and properly restrained", "The radio is off", "The next stop is ready"], a: 1 },
  { q: "Smoking, alcohol consumption, and refueling are:", o: ["Allowed at depots only", "Prohibited while transporting pupils", "Allowed with permission", "Not regulated"], a: 1 },
  { q: "A 7D driver must always have on their person:", o: ["A backup ID", "The 7D certificate", "A printed map", "Cash for tolls"], a: 1 },
  { q: "Headlamps must be:", o: ["LED only", "Properly aligned and securely mounted", "Tinted", "Removed in summer"], a: 1 },
  { q: "Tire fabric break or cut may not exceed:", o: ["1/2 inch", "1 inch", "2 inches", "Any size is OK"], a: 1 },
  { q: "Right-of-way at intersections is:", o: ["A guarantee of safety", "A legal concept — defensive drivers may give it up to avoid a crash", "Always yours if you have a green light", "Only for police"], a: 1 },
  { q: "The driver may NOT leave the vehicle unattended while pupils are inside unless:", o: ["The route is over", "The driver is assisting pupils entering or exiting", "The driver needs a coffee", "It is brief"], a: 1 },
  { q: "Service brakes must stop the vehicle traveling 20 mph in not more than:", o: ["10 feet", "20 feet", "30 feet", "50 feet"], a: 2 },
  { q: "A first aid kit is:", o: ["Optional", "Required equipment", "Required only for long routes", "Only needed for wheelchair vehicles"], a: 1 },
  { q: "Tires on the same axle cannot be:", o: ["The same brand", "Radial mixed with non-radial", "The same age", "The same size"], a: 1 },
  { q: "Front and rear pupil (SP) plates are:", o: ["Optional decoration", "Required", "Required only on the front", "Only used in some states"], a: 1 },
  { q: "Annual state inspection sticker and semi-annual 7D inspection sticker are:", o: ["Both required", "Only the state one is required", "Only the 7D one is required", "Neither is required"], a: 0 },
  { q: "When you must use a phone, you should:", o: ["Use it hands-free while driving", "Pull over to a safe spot and stop", "Have a passenger help", "Wait until lunch"], a: 1 },
  { q: "At a school pickup area, a driver should:", o: ["Honk to alert children", "Approach with extreme care, slow down well before, and scan for running children", "Drive at normal speed", "Pull in fast to save time"], a: 1 },
  { q: "If the driver has to leave to assist a pupil:", o: ["Leave the engine running", "Secure emergency brake, shut off engine, remove ignition key", "Lock all doors with kids inside", "Leave the keys with a student"], a: 1 },
  { q: "Speedometer must be:", o: ["Optional", "In good working order", "Required only on highways", "Removed if broken"], a: 1 },
  { q: "Sun visor and rearview mirror must be:", o: ["Optional", "In good condition", "Removed in summer", "Tinted"], a: 1 },
  { q: "If glasses or contacts are used to meet the vision standard, what restriction is added?", o: ["A", "B (corrective lenses)", "C", "No restriction"], a: 1 },
  { q: "Bioptic telescopic lens users are:", o: ["Eligible for 7D", "Ineligible for 7D", "Eligible with extra training", "Eligible at night only"], a: 1 },
  { q: "Required color vision: the driver must be able to distinguish:", o: ["Red, green, amber", "Blue, green, yellow", "All colors of the rainbow", "Only red"], a: 0 },
  { q: "The interior of the vehicle must:", o: ["Have entertainment systems", "Be free of sharp or protruding objects, panels free of holes/tears larger than 2 inches", "Be carpeted", "Have a refrigerator"], a: 1 },
  { q: "Brake pedal must not travel more than:", o: ["25% of total travel", "50% of total travel", "75% of total travel", "Any travel is fine"], a: 1 },
  { q: "Parking brake test is performed by:", o: ["Pushing the parking pedal once", "Accelerating to 1200–1300 RPM in lowest gear against the applied parking brake to see if it holds", "Driving 5 mph", "Just looking at the lever"], a: 1 },
  { q: "Side marker lamps must be:", o: ["LED-only", "As installed by manufacturer and in good working order", "Removed", "Tinted"], a: 1 },
  { q: "How many shock absorbers must a 7D vehicle have?", o: ["1 in front, 1 in rear", "2 in front, 2 in rear", "1 total", "4 in front only"], a: 1 },
  { q: "Children age 12 and under are governed by:", o: ["The child passenger restraint law (MGL c90 Sec 7AA)", "OSHA standards", "FAA standards", "No specific law"], a: 0 },
  { q: "The single most dangerous maneuver in a 7D vehicle is:", o: ["Highway driving", "Backing up", "Left turns", "Parking"], a: 1 },
  { q: "When making a right turn, the biggest risk is:", o: ["Tailgaters", "Cyclists or pedestrians on the right who can be hidden in your blind spot", "Oncoming traffic", "Speed bumps"], a: 1 },
  { q: "A space cushion means:", o: ["A pillow on the seat", "Empty space around your vehicle to give you time and options", "A type of brake", "A type of tire"], a: 1 },
  { q: "Driving next to other vehicles for long periods:", o: ["Is safe in formation", "Creates a 'box' with no escape lane and should be broken up", "Is preferred", "Is required by law"], a: 1 },
  { q: "When approaching a yellow light, a defensive driver:", o: ["Speeds up", "Covers the brake and prepares to stop safely", "Closes their eyes", "Honks"], a: 1 },
  { q: "Pre-trip inspection covers all of the following EXCEPT:", o: ["Tires", "Lights", "The driver's personal lunchbox", "Brakes"], a: 2 },
  { q: "The 7D certificate must be carried:", o: ["At home", "On the driver's person at all times while operating a 7D vehicle", "In the glove box only", "At the dispatch office"], a: 1 },
  { q: "Drivers who hold an active school bus certificate:", o: ["Cannot drive a 7D", "May operate a 7D vehicle without a 7D certificate", "Must still get a 7D certificate", "Must pay an extra fee"], a: 1 },
  { q: "Pre-service training must be conducted by:", o: ["Any driver", "A certified school bus instructor or RMV approved trainer", "A police officer", "The applicant's spouse"], a: 1 },
  { q: "If a student presents a disciplinary problem, the driver:", o: ["Should drop them off immediately", "Should report the pupil to the appropriate authorities per employer procedures", "Should yell at them", "Should ignore it"], a: 1 },
  { q: "What is the safest way to handle a bullying incident on board?", o: ["Yell at everyone", "Stop the behavior calmly, document, and report to supervisor and school", "Punish the victim", "Do nothing"], a: 1 },
  { q: "When unloading pupils, the driver is responsible for their safety until:", o: ["They reach their home", "They have safely crossed the road", "They are off the vehicle", "Never — it's not the driver's job"], a: 1 },
  { q: "The pre-trip inspection report should:", o: ["Be discarded daily", "Be recorded and a copy carried with the operator during daily operation", "Be filed only annually", "Be optional"], a: 1 },
  { q: "Out-of-state 7D applicants must provide:", o: ["Just a photo ID", "A certified criminal record and driving record from their home state (no more than 90 days old)", "Only a passport", "Nothing extra"], a: 1 },
  { q: "Mirror checks during driving should occur:", o: ["Once an hour", "Every 5–8 seconds", "Only at stops", "Only when changing lanes"], a: 1 },
  { q: "Stop signs and speed limits posted at private schools:", o: ["Can be ignored", "Must be obeyed", "Apply only to private cars", "Are advisory only"], a: 1 },
  { q: "Doors on a 7D vehicle must:", o: ["Be tinted", "Open and close properly and be capable of being firmly latched, with a buzzer/warning for open doors", "Be removed in summer", "Be locked at all times even with kids on board"], a: 1 },
  { q: "Fire extinguisher in a 7D vehicle must be:", o: ["A 1A extinguisher only", "Total rating of 2A10BC or greater, accessible to the driver, properly charged and mounted", "An expired one is OK", "Hidden in the trunk"], a: 1 },
  { q: "A semi-annual 7D inspection is required:", o: ["Twice per year", "Once per year", "Once every two years", "Only when ownership changes"], a: 0 },
  { q: "If your headlights only light up 200 feet of road:", o: ["Drive 65 mph regardless", "Adjust speed so stopping distance fits within visible distance", "Use phone flashlight as backup", "Drive only on lit roads"], a: 1 },
  { q: "Approaching, boarding, seating, and unloading pupils:", o: ["Are the dispatcher's responsibility", "Are the driver's responsibility — your responsibility starts some distance from a stop", "Are the school's responsibility once kids are off the bus", "Are nobody's specific responsibility"], a: 1 }
];

// ---------- THEME ----------
const T = {
  bg0: "#070912", bg1: "#0D1020", bg2: "#141830", bg3: "#1B2042",
  line: "rgba(120,140,200,0.14)", lineStrong: "rgba(120,140,200,0.28)",
  text: "#E8ECF8", textDim: "#8892B8", textMuted: "#5A6488",
  neon: "#00F0C8", neonGlow: "rgba(0,240,200,0.45)",
  accent: "#7B61FF", accentGlow: "rgba(123,97,255,0.45)",
  warn: "#FFB547", danger: "#FF5C7C", ok: "#3DE8A6"
};

// ---------- UI ATOMS ----------
const NeonBtn = ({ children, onClick, variant = "primary", icon: Icon, disabled, full, size = "md" }) => {
  const variants = {
    primary: { bg: T.neon, fg: "#001A14", border: T.neon, glow: T.neonGlow },
    accent:  { bg: T.accent, fg: "#FFFFFF", border: T.accent, glow: T.accentGlow },
    ghost:   { bg: "transparent", fg: T.text, border: T.lineStrong, glow: "transparent" },
    danger:  { bg: "transparent", fg: T.danger, border: T.danger, glow: "rgba(255,92,124,0.3)" }
  };
  const v = variants[variant];
  const padding = size === "sm" ? "8px 14px" : size === "lg" ? "16px 28px" : "12px 22px";
  const fontSize = size === "sm" ? 13 : size === "lg" ? 16 : 14;
  return (
    <button
      onClick={onClick} disabled={disabled}
      style={{
        background: v.bg, color: v.fg, border: `1px solid ${v.border}`,
        padding, borderRadius: 10, fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        fontWeight: 600, fontSize, letterSpacing: 0.4, cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1, display: "inline-flex", alignItems: "center", gap: 8,
        transition: "all 0.2s ease",
        boxShadow: variant !== "ghost" ? `0 0 20px ${v.glow}, 0 0 40px ${v.glow}` : "none",
        width: full ? "100%" : "auto", justifyContent: "center", textTransform: "uppercase",
        whiteSpace: "nowrap"
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {Icon && <Icon size={size === "sm" ? 14 : 16} />}
      {children}
    </button>
  );
};

const Panel = ({ children, style, padding = 24 }) => (
  <div style={{
    background: `linear-gradient(180deg, ${T.bg2} 0%, ${T.bg1} 100%)`,
    border: `1px solid ${T.line}`, borderRadius: 16, padding,
    boxShadow: "0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
    ...style
  }}>{children}</div>
);

const ProgressBar = ({ value, max, label }) => (
  <div>
    {label && <div style={{ fontSize: 11, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", marginBottom: 6, letterSpacing: 1, textTransform: "uppercase" }}>{label}</div>}
    <div style={{ height: 4, background: T.bg0, borderRadius: 2, overflow: "hidden", border: `1px solid ${T.line}` }}>
      <div style={{
        height: "100%", width: `${(value / max) * 100}%`,
        background: `linear-gradient(90deg, ${T.accent} 0%, ${T.neon} 100%)`,
        boxShadow: `0 0 10px ${T.neonGlow}`, transition: "width 0.5s ease"
      }} />
    </div>
  </div>
);

const Badge = ({ children, color = T.neon }) => (
  <span style={{
    display: "inline-block", padding: "3px 10px", borderRadius: 100,
    background: `${color}15`, color, border: `1px solid ${color}40`,
    fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5,
    textTransform: "uppercase", fontWeight: 600
  }}>{children}</span>
);

const SlideWrap = ({ children, k }) => (
  <div key={k} style={{ animation: "slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)", width: "100%" }}>
    {children}
  </div>
);

// Smart image that handles loading + fallback
const SlideImage = ({ src, caption }) => {
  const [loaded, setLoaded] = useState(false);
  const [err, setErr] = useState(false);
  return (
    <div style={{
      width: "100%", borderRadius: 12, overflow: "hidden",
      border: `1px solid ${T.lineStrong}`, background: T.bg0,
      position: "relative", aspectRatio: "16/9"
    }}>
      {!loaded && !err && (
        <div style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          color: T.textMuted, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1
        }}>
          <ImageIcon size={20} style={{ marginRight: 8, opacity: 0.4 }} />
          loading
        </div>
      )}
      {err ? (
        <div style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          color: T.textMuted, fontSize: 12, fontFamily: "'JetBrains Mono', monospace",
          background: `linear-gradient(135deg, ${T.bg2} 0%, ${T.bg1} 100%)`, padding: 20, textAlign: "center"
        }}>
          {caption || "Image unavailable"}
        </div>
      ) : (
        <img
          src={src} alt={caption || ""}
          onLoad={() => setLoaded(true)} onError={() => setErr(true)}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease",
            display: "block"
          }}
        />
      )}
      {/* Subtle gradient overlay for readability */}
      {loaded && !err && (
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: `linear-gradient(180deg, transparent 60%, ${T.bg0}80 100%)`
        }} />
      )}
    </div>
  );
};

// ============================================================
//  VIEWS
// ============================================================

// HOME
const HomeView = ({ onStart }) => (
  <SlideWrap k="home">
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px",
        background: `${T.neon}10`, border: `1px solid ${T.neon}30`, borderRadius: 100,
        fontSize: 11, color: T.neon, fontFamily: "'JetBrains Mono', monospace",
        letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 28
      }}>
        <div style={{ width: 6, height: 6, borderRadius: 100, background: T.neon, boxShadow: `0 0 8px ${T.neon}` }} />
        7D Training · Free · Interactive
      </div>
      <h1 style={{
        fontFamily: "'Space Grotesk', 'Inter', sans-serif",
        fontSize: "clamp(36px, 7vw, 72px)", fontWeight: 700, margin: 0, color: T.text,
        lineHeight: 1.05, letterSpacing: -1.5
      }}>
        Become a <span style={{
          background: `linear-gradient(90deg, ${T.neon} 0%, ${T.accent} 100%)`,
          WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>certified 7D driver.</span>
      </h1>
      <p style={{
        fontSize: "clamp(15px, 2vw, 18px)", color: T.textDim, maxWidth: 620, margin: "20px auto 0",
        lineHeight: 1.6, fontFamily: "'Space Grotesk', sans-serif"
      }}>
        A 2-hour interactive pre-service training. 18 topics. Real scenarios. RMV-style exam prep. Built for Massachusetts school pupil transport drivers — free for everyone.
      </p>

      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
        <NeonBtn onClick={onStart} icon={Play} size="lg">Start Training</NeonBtn>
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 12, marginTop: 56, maxWidth: 720, marginLeft: "auto", marginRight: "auto"
      }}>
        {[
          { icon: Clock, label: "2 hours", sub: "of focused training" },
          { icon: BookOpen, label: "18 topics", sub: "regulation + skills" },
          { icon: Brain, label: "Scenarios", sub: "real-world Q&A" },
          { icon: Trophy, label: "100-Q pool", sub: "exam simulator" }
        ].map((s, i) => (
          <Panel key={i} padding={18} style={{ textAlign: "left" }}>
            <s.icon size={18} color={T.neon} style={{ marginBottom: 10 }} />
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16, color: T.text }}>{s.label}</div>
            <div style={{ fontSize: 12, color: T.textDim, marginTop: 2 }}>{s.sub}</div>
          </Panel>
        ))}
      </div>
    </div>
  </SlideWrap>
);

// INTRO
const Intro = () => (
  <SlideWrap k="intro">
    <Panel padding={36}>
      <Badge color={T.accent}>Welcome · Slide 1</Badge>
      <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, margin: "16px 0 12px", color: T.text, lineHeight: 1.15 }}>
        What you're about to learn.
      </h2>
      <p style={{ color: T.textDim, fontSize: 16, lineHeight: 1.7, maxWidth: 640 }}>
        7D vehicles transport Massachusetts school children every day — they're a regulated, serious responsibility. This training walks you through the rules, the skills, and the scenarios that separate professionals from people who just have a driver's license.
      </p>
      <div style={{ height: 1, background: T.line, margin: "28px 0" }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        {[
          { icon: BookOpen, t: "Read the decks", s: "Concepts and Mass. regulations, told in chapters." },
          { icon: Brain, t: "Live the scenarios", s: "Real situations. Real choices. Real consequences." },
          { icon: Trophy, t: "Practice exam", s: "20 random questions from a 100-Q pool, RMV style." }
        ].map((x, i) => (
          <div key={i} style={{ padding: 16, background: T.bg0, borderRadius: 10, border: `1px solid ${T.line}` }}>
            <x.icon size={18} color={T.neon} style={{ marginBottom: 8 }} />
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: T.text, fontSize: 14 }}>{x.t}</div>
            <div style={{ fontSize: 13, color: T.textDim, marginTop: 4, lineHeight: 1.5 }}>{x.s}</div>
          </div>
        ))}
      </div>
    </Panel>
  </SlideWrap>
);

// TOPIC DECK (one slide per deck within a topic)
const TopicDeck = ({ topic, deck, topicIdx, deckIdx, totalDecks, totalTopics }) => {
  const Icon = topic.icon;
  return (
    <SlideWrap k={`deck-${topic.id}-${deckIdx}`}>
      <Panel padding={28}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          <Badge color={T.neon}>Topic {topicIdx + 1} of {totalTopics} · Part {deckIdx + 1}/{totalDecks}</Badge>
          <Badge color={T.accent}>{topic.title}</Badge>
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 22, flexWrap: "wrap" }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14, flexShrink: 0,
            background: `linear-gradient(135deg, ${T.neon}25 0%, ${T.accent}25 100%)`,
            border: `1px solid ${T.neon}40`,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon size={24} color={T.neon} />
          </div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(22px, 3.4vw, 32px)", fontWeight: 700, margin: 0, color: T.text, lineHeight: 1.2
            }}>
              {deck.heading}
            </h2>
          </div>
        </div>

        {/* Image */}
        {deck.image && (
          <div style={{ marginBottom: 16 }}>
            <SlideImage src={deck.image} caption={deck.imageCaption} />
            {deck.imageCaption && (
              <div style={{
                fontSize: 12, color: T.textDim, fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: 0.3, marginTop: 10, paddingLeft: 4, fontStyle: "italic"
              }}>
                ↳ {deck.imageCaption}
              </div>
            )}
          </div>
        )}

        {/* Body — larger, with proper paragraph breaks */}
        <div style={{ marginTop: 8 }}>
          {deck.body.split("\n\n").map((para, i) => (
            <p key={i} style={{
              color: T.text, fontSize: "clamp(15px, 1.8vw, 17px)", lineHeight: 1.75,
              margin: i === 0 ? 0 : "16px 0 0", fontFamily: "'Space Grotesk', sans-serif"
            }}>
              {para}
            </p>
          ))}
        </div>
      </Panel>
    </SlideWrap>
  );
};

// SCENARIO
const Scenario = ({ topic, index, total, onAnswer }) => {
  const [picked, setPicked] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const Icon = topic.icon;

  const submit = () => {
    if (picked == null) return;
    setShowResult(true);
    onAnswer && onAnswer(picked === topic.scenario.correct);
  };

  return (
    <SlideWrap k={`scen-${topic.id}`}>
      <Panel padding={28}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
          <Badge color={T.warn}>Scenario · {topic.title}</Badge>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: T.warn, fontSize: 12, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: "uppercase" }}>
            <AlertTriangle size={14} /> What would you do?
          </div>
        </div>

        <div style={{
          padding: 22, background: T.bg0, borderRadius: 12, border: `1px solid ${T.warn}30`,
          marginBottom: 22, position: "relative", overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: -30, right: -30, opacity: 0.06 }}>
            <Icon size={140} color={T.warn} />
          </div>
          <div style={{ fontSize: 11, color: T.warn, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 10 }}>
            The situation
          </div>
          <p style={{ color: T.text, fontSize: "clamp(15px, 2vw, 17px)", lineHeight: 1.75, margin: 0, fontFamily: "'Space Grotesk', sans-serif", position: "relative" }}>
            {topic.scenario.setup}
          </p>
        </div>

        <div style={{ fontSize: 14, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 12 }}>
          {topic.scenario.question}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
          {topic.scenario.options.map((opt, i) => {
            const isPicked = picked === i;
            const isCorrect = i === topic.scenario.correct;
            let bg = T.bg0, border = T.line, color = T.text;
            if (showResult) {
              if (isCorrect) { border = T.ok; bg = `${T.ok}10`; color = T.text; }
              else if (isPicked && !isCorrect) { border = T.danger; bg = `${T.danger}10`; color = T.text; }
              else { color = T.textMuted; border = T.line; }
            } else if (isPicked) {
              border = T.neon; bg = `${T.neon}10`;
            }
            return (
              <button
                key={i} disabled={showResult} onClick={() => setPicked(i)}
                style={{
                  textAlign: "left", padding: "14px 16px", background: bg, color,
                  border: `1px solid ${border}`, borderRadius: 10,
                  fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, lineHeight: 1.55,
                  cursor: showResult ? "default" : "pointer", transition: "all 0.2s ease",
                  display: "flex", gap: 12, alignItems: "flex-start"
                }}
              >
                <div style={{
                  minWidth: 24, height: 24, borderRadius: 6, background: T.bg2,
                  border: `1px solid ${T.lineStrong}`, display: "flex", alignItems: "center",
                  justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                  color: showResult && isCorrect ? T.ok : showResult && isPicked ? T.danger : T.textDim,
                  flexShrink: 0, marginTop: 1, fontWeight: 700
                }}>
                  {showResult && isCorrect ? <CheckCircle2 size={13} /> :
                   showResult && isPicked && !isCorrect ? <XCircle size={13} /> :
                   String.fromCharCode(65 + i)}
                </div>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {!showResult ? (
          <NeonBtn onClick={submit} disabled={picked == null} icon={Zap}>Submit Answer</NeonBtn>
        ) : (
          <div style={{
            padding: 18, background: T.bg0, borderRadius: 10,
            border: `1px solid ${T.neon}40`,
            display: "flex", gap: 12, alignItems: "flex-start"
          }}>
            <Lightbulb size={18} color={T.neon} style={{ marginTop: 2, flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 11, color: T.neon, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>
                Why it matters
              </div>
              <p style={{ color: T.text, fontSize: 14, lineHeight: 1.7, margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>
                {topic.scenario.explainer}
              </p>
            </div>
          </div>
        )}
      </Panel>
    </SlideWrap>
  );
};

// TRAINING DONE
const TrainingDone = ({ scenarioStats, onExam, onHome }) => {
  const pct = scenarioStats.total > 0 ? Math.round((scenarioStats.correct / scenarioStats.total) * 100) : 0;
  return (
    <SlideWrap k="done">
      <Panel padding={36} style={{ textAlign: "center" }}>
        <div style={{
          width: 80, height: 80, borderRadius: 100, margin: "0 auto 20px",
          background: `radial-gradient(circle, ${T.neon}30 0%, transparent 70%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          border: `2px solid ${T.neon}`, boxShadow: `0 0 30px ${T.neonGlow}`
        }}>
          <Trophy size={40} color={T.neon} />
        </div>
        <Badge color={T.ok}>Training Complete</Badge>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, margin: "16px 0 10px", color: T.text }}>
          You did it.
        </h2>
        <p style={{ color: T.textDim, fontSize: 16, maxWidth: 480, margin: "0 auto", lineHeight: 1.6 }}>
          You've worked through all 18 topics and scenarios. You scored <strong style={{ color: T.neon }}>{pct}%</strong> ({scenarioStats.correct}/{scenarioStats.total}) on training scenarios.
        </p>
        <div style={{ height: 1, background: T.line, margin: "28px 0" }} />
        <p style={{ color: T.text, fontSize: 15, lineHeight: 1.7, maxWidth: 540, margin: "0 auto 24px" }}>
          Ready for the practice exam? You'll get <strong style={{ color: T.neon }}>20 questions</strong> randomly drawn from a pool of <strong style={{ color: T.neon }}>100</strong>, modeled on what the RMV asks new 7D drivers. Passing score: <strong style={{ color: T.neon }}>70%</strong>.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <NeonBtn onClick={onExam} icon={Trophy} size="lg">Take Practice Exam</NeonBtn>
          <NeonBtn onClick={onHome} variant="ghost" icon={Home}>Back Home</NeonBtn>
        </div>
      </Panel>
    </SlideWrap>
  );
};

// EXAM
const Exam = ({ onDone, onAbort }) => {
  const [questions] = useState(() => {
    const shuffled = [...EXAM_POOL].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, 20).map(q => {
      const idx = q.o.map((_, i) => i).sort(() => Math.random() - 0.5);
      return {
        ...q,
        shuffled: { opts: idx.map(i => q.o[i]), correct: idx.indexOf(q.a) }
      };
    });
  });
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const q = questions[current];
  const selected = answers[current];
  const pick = (i) => setAnswers(a => ({ ...a, [current]: i }));
  const next = () => current < 19 ? setCurrent(c => c + 1) : finishExam();
  const prev = () => current > 0 && setCurrent(c => c - 1);
  const finishExam = () => {
    let correct = 0;
    questions.forEach((qq, i) => { if (answers[i] === qq.shuffled.correct) correct++; });
    setDone(true);
    onDone(correct, 20, questions, answers);
  };
  if (done) return null;
  const answered = Object.keys(answers).length;

  return (
    <SlideWrap k={`exam-${current}`}>
      <Panel padding={28}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 18 }}>
          <Badge color={T.accent}>Practice Exam</Badge>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 12, color: T.textDim, fontFamily: "'JetBrains Mono', monospace" }}>
              {answered}/20 answered
            </div>
            <button onClick={onAbort} style={{
              background: "transparent", color: T.danger, border: `1px solid ${T.danger}40`,
              padding: "6px 12px", borderRadius: 8, fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11, cursor: "pointer", letterSpacing: 0.8, textTransform: "uppercase"
            }}>Abort</button>
          </div>
        </div>

        <ProgressBar value={current + 1} max={20} label={`Question ${current + 1} of 20`} />

        <div style={{ margin: "26px 0" }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(17px, 2.2vw, 20px)", fontWeight: 600, color: T.text, lineHeight: 1.5, margin: 0 }}>
            {q.q}
          </h3>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 22 }}>
          {q.shuffled.opts.map((opt, i) => {
            const isPicked = selected === i;
            return (
              <button
                key={i} onClick={() => pick(i)}
                style={{
                  textAlign: "left", padding: "13px 16px",
                  background: isPicked ? `${T.neon}10` : T.bg0, color: T.text,
                  border: `1px solid ${isPicked ? T.neon : T.line}`, borderRadius: 10,
                  fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, lineHeight: 1.5,
                  cursor: "pointer", transition: "all 0.2s ease",
                  display: "flex", gap: 12, alignItems: "flex-start"
                }}
              >
                <div style={{
                  minWidth: 24, height: 24, borderRadius: 6,
                  background: isPicked ? T.neon : T.bg2,
                  border: `1px solid ${isPicked ? T.neon : T.lineStrong}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
                  color: isPicked ? "#001A14" : T.textDim, flexShrink: 0, marginTop: 1, fontWeight: 700
                }}>
                  {String.fromCharCode(65 + i)}
                </div>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <NeonBtn onClick={prev} disabled={current === 0} variant="ghost" icon={ChevronLeft}>Previous</NeonBtn>
          {current < 19 ? (
            <NeonBtn onClick={next} disabled={selected == null} icon={ChevronRight}>Next Question</NeonBtn>
          ) : (
            <NeonBtn onClick={finishExam} disabled={answered < 20} icon={CheckCircle2}>Finish Exam</NeonBtn>
          )}
        </div>
      </Panel>
    </SlideWrap>
  );
};

// EXAM RESULTS
const ExamResults = ({ score, total, onHome, onRetake, onReview }) => {
  const pct = Math.round((score / total) * 100);
  const passed = pct >= 70;
  return (
    <SlideWrap k="exam-results">
      <Panel padding={36} style={{ textAlign: "center" }}>
        <div style={{
          width: 100, height: 100, borderRadius: 100, margin: "0 auto 20px",
          background: passed ? `radial-gradient(circle, ${T.ok}30 0%, transparent 70%)` : `radial-gradient(circle, ${T.danger}30 0%, transparent 70%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          border: `2px solid ${passed ? T.ok : T.danger}`,
          boxShadow: `0 0 40px ${passed ? T.ok : T.danger}50`
        }}>
          {passed ? <Trophy size={48} color={T.ok} /> : <XCircle size={48} color={T.danger} />}
        </div>
        <Badge color={passed ? T.ok : T.danger}>{passed ? "Passed" : "Did Not Pass"}</Badge>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 700, margin: "14px 0 4px", color: passed ? T.ok : T.danger }}>
          {pct}%
        </h2>
        <p style={{ color: T.textDim, fontSize: 16, margin: 0 }}>
          {score} out of {total} correct
        </p>
        <p style={{ color: T.text, fontSize: 15, maxWidth: 520, margin: "20px auto 0", lineHeight: 1.6 }}>
          {passed
            ? "Excellent work. You'd likely pass an RMV-style 7D test today. Take it again to keep your knowledge sharp."
            : "70% is the passing threshold. Review the topics, then try again. Repetition is how this becomes second nature."}
        </p>
        <div style={{ height: 1, background: T.line, margin: "28px 0" }} />
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <NeonBtn onClick={onReview} variant="accent" icon={FileText}>Review Answers</NeonBtn>
          <NeonBtn onClick={onRetake} icon={RotateCcw}>Retake Exam</NeonBtn>
          <NeonBtn onClick={onHome} variant="ghost" icon={Home}>Home</NeonBtn>
        </div>
      </Panel>
    </SlideWrap>
  );
};

// EXAM REVIEW
const ExamReview = ({ questions, answers, onBack }) => (
  <SlideWrap k="review">
    <Panel padding={28}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22, flexWrap: "wrap", gap: 10 }}>
        <Badge color={T.accent}>Exam Review</Badge>
        <NeonBtn onClick={onBack} variant="ghost" size="sm" icon={ArrowLeft}>Back</NeonBtn>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {questions.map((q, i) => {
          const userPick = answers[i];
          const isRight = userPick === q.shuffled.correct;
          return (
            <div key={i} style={{
              padding: 16, background: T.bg0, borderRadius: 10,
              border: `1px solid ${isRight ? T.ok + "40" : T.danger + "40"}`
            }}>
              <div style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                {isRight ? <CheckCircle2 size={16} color={T.ok} style={{ marginTop: 3, flexShrink: 0 }} /> : <XCircle size={16} color={T.danger} style={{ marginTop: 3, flexShrink: 0 }} />}
                <div>
                  <div style={{ fontSize: 11, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
                    Question {i + 1}
                  </div>
                  <div style={{ color: T.text, fontSize: 15, lineHeight: 1.5, fontFamily: "'Space Grotesk', sans-serif" }}>
                    {q.q}
                  </div>
                </div>
              </div>
              <div style={{ paddingLeft: 26, fontSize: 13, fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.6 }}>
                <div style={{ color: T.ok, marginBottom: 4 }}>
                  ✓ Correct: {q.shuffled.opts[q.shuffled.correct]}
                </div>
                {!isRight && (
                  <div style={{ color: T.danger }}>
                    ✗ Your answer: {q.shuffled.opts[userPick]}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 22, textAlign: "center" }}>
        <NeonBtn onClick={onBack} variant="ghost" icon={ArrowLeft}>Back to Results</NeonBtn>
      </div>
    </Panel>
  </SlideWrap>
);

// ============================================================
//  MAIN APP
// ============================================================

export default function TrainingApp() {
  const [view, setView] = useState("home"); // home | training | done | exam | results | review
  const [step, setStep] = useState(0);
  const [scenarioStats, setScenarioStats] = useState({ correct: 0, total: 0 });
  const [examResult, setExamResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const sessionRef = useRef(false);
  const completedRef = useRef(false);

  // Build slide flow: intro + (per topic: decks + scenario)
  const flow = (() => {
    const f = [{ type: "intro" }];
    TOPICS.forEach((topic, ti) => {
      topic.decks.forEach((deck, di) => {
        f.push({ type: "deck", topic, deck, topicIdx: ti, deckIdx: di, totalDecks: topic.decks.length });
      });
      f.push({ type: "scenario", topic, idx: ti });
    });
    return f;
  })();

  // Bootstrap: log a visit
  useEffect(() => {
    (async () => {
      if (!sessionRef.current) {
        sessionRef.current = true;
        const s = (await storageGet("stats")) || { visits: 0, trainingStarts: 0, trainingCompletes: 0 };
        const newStats = { ...s, visits: (s.visits || 0) + 1 };
        await storageSet("stats", newStats);
      }
      setLoading(false);
    })();
  }, []);

  const goHome = () => { setView("home"); setStep(0); setScenarioStats({ correct: 0, total: 0 }); };

  const startTraining = async () => {
    setView("training");
    setStep(0);
    setScenarioStats({ correct: 0, total: 0 });
    completedRef.current = false;
    const s = (await storageGet("stats")) || { visits: 0, trainingStarts: 0, trainingCompletes: 0 };
    await storageSet("stats", { ...s, trainingStarts: (s.trainingStarts || 0) + 1 });
  };

  const handleScenarioAnswer = (correct) => {
    setScenarioStats(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
  };

  const nextStep = async () => {
    if (step >= flow.length - 1) {
      if (!completedRef.current) {
        completedRef.current = true;
        const s = (await storageGet("stats")) || { visits: 0, trainingStarts: 0, trainingCompletes: 0 };
        await storageSet("stats", { ...s, trainingCompletes: (s.trainingCompletes || 0) + 1 });
      }
      setView("done");
    } else {
      setStep(s => s + 1);
    }
  };
  const prevStep = () => setStep(s => Math.max(0, s - 1));
  const startExam = () => { setView("exam"); };

  const finishExam = async (score, total, questions, answers) => {
    const pct = Math.round((score / total) * 100);
    const rec = { ts: Date.now(), score, total, pct };
    const exams = (await storageGet("exams")) || [];
    await storageSet("exams", [...exams, rec]);
    setExamResult({ score, total, questions, answers });
    setView("results");
  };

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", background: T.bg0, color: T.textDim,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'JetBrains Mono', monospace", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase"
      }}>
        <div style={{ width: 6, height: 6, borderRadius: 100, background: T.neon, boxShadow: `0 0 12px ${T.neon}`, marginRight: 10, animation: "pulse 1s ease-in-out infinite" }} />
        Initializing
      </div>
    );
  }

  // Render
  let slide = null;
  if (view === "home") slide = <HomeView onStart={startTraining} />;
  else if (view === "training") {
    const item = flow[step];
    if (item.type === "intro") slide = <Intro />;
    else if (item.type === "deck") slide = <TopicDeck topic={item.topic} deck={item.deck} topicIdx={item.topicIdx} deckIdx={item.deckIdx} totalDecks={item.totalDecks} totalTopics={TOPICS.length} />;
    else if (item.type === "scenario") slide = <Scenario topic={item.topic} index={item.idx} total={TOPICS.length} onAnswer={handleScenarioAnswer} />;
  }
  else if (view === "done") slide = <TrainingDone scenarioStats={scenarioStats} onExam={startExam} onHome={goHome} />;
  else if (view === "exam") slide = <Exam onDone={finishExam} onAbort={() => { if (window.confirm("Abort exam? Your progress will be lost.")) goHome(); }} />;
  else if (view === "results") slide = (
    <ExamResults score={examResult.score} total={examResult.total}
      onHome={goHome} onRetake={startExam} onReview={() => setView("review")} />
  );
  else if (view === "review") slide = (
    <ExamReview questions={examResult.questions} answers={examResult.answers} onBack={() => setView("results")} />
  );

  const showTrainingNav = view === "training";
  const showTopBar = view !== "home";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes gridShift { from { background-position: 0 0; } to { background-position: 40px 40px; } }
        body { margin: 0; }
        * { box-sizing: border-box; }
      `}</style>

      <div style={{
        minHeight: "100vh", color: T.text,
        background: `
          radial-gradient(ellipse at top left, ${T.accent}15 0%, transparent 50%),
          radial-gradient(ellipse at bottom right, ${T.neon}10 0%, transparent 50%),
          ${T.bg0}
        `,
        fontFamily: "'Space Grotesk', sans-serif", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "fixed", inset: 0,
          backgroundImage: `linear-gradient(${T.line} 1px, transparent 1px), linear-gradient(90deg, ${T.line} 1px, transparent 1px)`,
          backgroundSize: "40px 40px", opacity: 0.4, pointerEvents: "none", zIndex: 0,
          animation: "gridShift 30s linear infinite"
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 960, margin: "0 auto", padding: "20px 16px 100px" }}>
          {showTopBar && (
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              marginBottom: 20, flexWrap: "wrap", gap: 10
            }}>
              <button
                onClick={goHome}
                style={{
                  display: "flex", alignItems: "center", gap: 10, background: "none", border: "none",
                  color: T.text, cursor: "pointer", padding: 0
                }}
              >
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: `linear-gradient(135deg, ${T.neon} 0%, ${T.accent} 100%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: `0 0 20px ${T.neonGlow}`
                }}>
                  <Bus size={18} color={T.bg0} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, lineHeight: 1, letterSpacing: -0.3 }}>
                    7D Training
                  </div>
                  <div style={{ fontSize: 10, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: "uppercase", marginTop: 2 }}>
                    Free Pre-Service Course
                  </div>
                </div>
              </button>

              {showTrainingNav && (
                <div style={{ flex: "1 1 200px", maxWidth: 380, minWidth: 140 }}>
                  <ProgressBar value={step + 1} max={flow.length} label={`Slide ${step + 1} / ${flow.length}`} />
                </div>
              )}
            </div>
          )}

          {slide}

          {showTrainingNav && (
            <div style={{
              position: "fixed", bottom: 0, left: 0, right: 0,
              background: `linear-gradient(180deg, transparent 0%, ${T.bg0} 50%)`,
              padding: "30px 16px 16px", zIndex: 10,
              display: "flex", justifyContent: "center"
            }}>
              <div style={{
                display: "flex", gap: 10, alignItems: "center",
                background: T.bg2, border: `1px solid ${T.lineStrong}`,
                borderRadius: 100, padding: "6px 6px 6px 16px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
              }}>
                <button
                  onClick={prevStep} disabled={step === 0}
                  style={{
                    background: "transparent", border: "none",
                    color: step === 0 ? T.textMuted : T.text, cursor: step === 0 ? "not-allowed" : "pointer",
                    padding: "6px 10px", display: "flex", alignItems: "center", gap: 6,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: 0.8, textTransform: "uppercase"
                  }}
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <div style={{ width: 1, height: 20, background: T.lineStrong }} />
                <button
                  onClick={nextStep}
                  style={{
                    background: T.neon, border: "none", color: "#001A14",
                    cursor: "pointer", padding: "10px 18px",
                    borderRadius: 100, display: "flex", alignItems: "center", gap: 6,
                    fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 12,
                    letterSpacing: 0.8, textTransform: "uppercase",
                    boxShadow: `0 0 20px ${T.neonGlow}`
                  }}
                >
                  {step >= flow.length - 1 ? "Finish" : "Next"} <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
