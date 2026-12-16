window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "meal-budget",
      title: "Meal Budget",
      subtitle:
        "A budget-first meal discovery and calendar planning web app designed to help users eat well within a clear spending limit.",
      category: "digital",
      categoryLabel: "Digital Product · UI/UX Design",
      timeline: "2026",
      role: "Product & UI Designer",
      tools: "Web App UI, Search & Filter Flows, Calendar Planning",
      deliverable: "Interactive Web Application",
      coverImage: "assets/images/meal-budget/HomepageMB.png",
      coverAlt: "Meal Budget homepage showing budget input, chicken search bar, and today's meal plan",
      coverPosition: "center top",
      summary:
        "Helps cost-conscious home cooks search recipes by ingredient and target budget, save favorites, and track weekly and monthly meal totals on an interactive calendar.",
      tags: ["UI/UX Design", "Budget Filtering", "Calendar Planning", "Web App"],
      highlights: [
        {
          label: "Budget-First Search",
          detail: "Users enter a target budget (e.g., $20) alongside an ingredient query before browsing results."
        },
        {
          label: "Transparent Cost Badges",
          detail: "Every recipe card highlights its estimated cost upfront alongside meal type and cuisine tags."
        },
        {
          label: "Week & Month Totals",
          detail: "Calendar views automatically sum daily, weekly ($36.83), and monthly ($109.53) meal plan costs."
        },
        {
          label: "Saved Recipes Drawer",
          detail: "Quick-access saved recipes sidebar pairs directly with the planner for fast scheduling."
        }
      ],
      sections: [
        {
          heading: "The Problem",
          paragraphs: [
            "Most recipe platforms organize meals around ingredients or dietary trends while hiding what a dish actually costs until after you have built a grocery list. For students and budget-conscious cooks, figuring out how individual recipes add up across a whole week takes constant mental math."
          ]
        },
        {
          heading: "Design Approach & User Flow",
          paragraphs: [
            "Meal Budget places spending clarity at the start of the discovery flow. From the home screen ('Good meals. Gentle on your budget.'), users set a target dollar limit alongside their search query and immediately see Today's Meal Plan below.",
            "In search results, each recipe card surfaces a clear cost pill (such as $9.53, $9.31, or $4.64), cuisine metadata, and a one-tap bookmark icon, paired with dropdown filters for meal type and cuisine."
          ]
        },
        {
          heading: "Planning & Cost Tracking",
          paragraphs: [
            "Saved recipes live both in a dedicated library view (with search, meal type, cuisine, and date-saved sorting) and inside a persistent sidebar next to the meal calendar.",
            "Switching between Week and Month views updates totals automatically — showing daily spend beneath each weekday header and rolling weekly subtotals in the monthly overview so users can balance their budget over time."
          ]
        }
      ],
      media: [
        {
          type: "image",
          src: "assets/images/meal-budget/HomepageMB.png",
          title: "Home & Budget Search",
          caption: "Entry screen pairing a $20 budget target with ingredient search and Today's Meal Plan."
        },
        {
          type: "image",
          src: "assets/images/meal-budget/SearchResultsMB.png",
          title: "Search Results with Cost Badges",
          caption: "60 filtered chicken recipes displaying per-meal cost badges, cuisine labels, and bookmark toggles."
        },
        {
          type: "image",
          src: "assets/images/meal-budget/MealPlanWkMB.png",
          title: "Weekly Meal Plan View",
          caption: "7-day planner showing daily meal totals ($36.83 weekly total) alongside the Saved Recipes sidebar."
        },
        {
          type: "image",
          src: "assets/images/meal-budget/MealPlanMnMB.png",
          title: "Monthly Calendar & Weekly Subtotals",
          caption: "Full-month calendar tracking scheduled meals and a dedicated Week total column ($109.53 monthly total)."
        },
        {
          type: "image",
          src: "assets/images/meal-budget/SavedMB.png",
          title: "Saved Recipes Library",
          caption: "Filterable collection of bookmarked recipes sorted by meal type, cuisine, and date saved."
        }
      ]
    },
    {
      id: "lovemeter",
      title: "LoveMeter",
      subtitle:
        "A real-time two-player compatibility game where partners answer Yes/No prompts in sync to move closer across a 15-heart meter.",
      category: "digital",
      categoryLabel: "Digital Product · Interactive Web App",
      timeline: "2026",
      role: "Creator & Front-End Builder",
      tools: "HTML, CSS, JavaScript, Firebase Realtime DB, Vercel",
      deliverable: "Live Web App",
      liveUrl: "https://lovemeter-opal.vercel.app",
      coverImage: "assets/images/lovemeter/HomepageLM.png",
      coverAlt: "LoveMeter homepage featuring room creation, join code input, and hand-drawn heart mascot",
      coverPosition: "center center",
      summary:
        "A lightweight multiplayer web game built for two separate phones: create a room, share a 5-character join link, answer relationship prompts together, and compare agreed vs. disagreed answers.",
      tags: ["HTML / CSS / JS", "Firebase Realtime DB", "Multiplayer UX", "Vercel"],
      highlights: [
        {
          label: "Zero-Friction Lobby",
          detail: "Players enter a name to generate a shareable 5-character room code and join URL — no login required."
        },
        {
          label: "15-Heart Progress Meter",
          detail: "Visualizes both players starting at opposite ends and stepping one heart closer on every matched answer."
        },
        {
          label: "Synced Reveal States",
          detail: "Both players lock in 'Ready' before revealing whether they matched or differed on each question."
        },
        {
          label: "Recap & Scoreboard",
          detail: "Lists Agreed and Disagreed responses at the end and lets couples confirm adding their score to a shared scoreboard."
        }
      ],
      sections: [
        {
          heading: "The Concept",
          paragraphs: [
            "LoveMeter turns relationship conversation prompts into a playful, real-time two-player experience. Instead of reading questions off a static list, two people connect from their own devices and discover how quickly they can meet in the center of a 15-heart track."
          ]
        },
        {
          heading: "Multiplayer Flow & Feedback",
          paragraphs: [
            "One player creates a room and shares either a short code (such as WRH8) or direct join link. Once Player 2 enters the waiting room, the game transitions automatically into a brief rules walkthrough: Answer, Match, Meet.",
            "On each round, players privately choose Yes or No and tap Ready. When both answers match, a checkmark celebration confirms the match and advances both heart tokens inward; when answers differ, the screen neutrally displays each person's choice (e.g., X: Yes, Y: No) to spark conversation without penalty."
          ]
        },
        {
          heading: "Technical Architecture & Recap",
          paragraphs: [
            "Built with vanilla HTML, CSS, and JavaScript backed by Firebase Realtime Database and deployed on Vercel. At the end of a session, players see the total questions taken to meet, review side-by-side Agreed and Disagreed lists, and can jointly confirm saving their run to the live Scoreboard."
          ]
        }
      ],
      media: [
        {
          type: "image",
          src: "assets/images/lovemeter/HomepageLM.png",
          title: "Home & Room Creation",
          caption: "Landing screen with player name input, Create Room CTA, join-code field, and custom mascot."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/WaitingRoomLM.png",
          title: "Waiting Room & Shareable Invite",
          caption: "Displays the generated room code (WRH8), one-tap copyable Vercel join link, and live player status."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/QuestionLM.png",
          title: "Question Prompt & Heart Track",
          caption: "Active round showing the 15-heart meter at top, Yes/No selection cards, and Ready state."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/AnsweringYesLM.png",
          title: "Matched Answer State",
          caption: "Confirmation view when both players choose the same answer and move one heart closer."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/AnsweringNoLM.png",
          title: "Differing Answer State",
          caption: "Clear side-by-side comparison showing how each player answered before advancing to the next prompt."
        },
        {
          type: "video",
          src: "assets/videos/InfoLM.mp4",
          title: "Animated Onboarding Walkthrough (Video)",
          caption: "Screen recording demonstrating the Start at opposite ends -> Answer -> Match -> Meet animation."
        },
        {
          type: "video",
          src: "assets/videos/EndPageLM.mp4",
          title: "Results Summary & Scoreboard (Video)",
          caption: "End-of-game walkthrough showing Agreed/Disagreed breakdowns and joint Scoreboard confirmation."
        }
      ]
    },
    {
      id: "clothing-design",
      title: "Personal Clothing Design & Upcycling",
      subtitle:
        "Custom anime- and game-inspired streetwear crafted for friends and family using digital drafting, reverse appliqué, embroidery, and multi-tone bleach painting.",
      category: "physical",
      categoryLabel: "Physical Craft · Apparel Design",
      timeline: "April 2025 – Present",
      role: "Apparel Designer & Maker",
      tools: "Ibis Paint X, Reverse Appliqué, Embroidery, Bleach Painting, Vinyl",
      deliverable: "Custom Upcycled Garments",
      coverImage: "assets/images/clothing/fma-hoodie-back.jpg",
      coverAlt: "Finished black hoodie featuring red reverse-appliqué Ouroboros back design",
      coverPosition: "center 62%",
      summary:
        "Translating niche anime and game interests into subtle, wearable streetwear through user conversations, digital mockups, reverse appliqué sewing, and precision bleach-to-water color mapping.",
      tags: ["Wearable Craft", "User Interviews", "Ibis Paint X", "Reverse Appliqué", "Bleach Painting"],
      highlights: [
        {
          label: "Human-Centered Briefs",
          detail: "Consulted friends and family on their niche interests and personal streetwear tastes before sketching."
        },
        {
          label: "Digital-to-Physical Workflow",
          detail: "Drafted garment mockups and tonal shade maps in Ibis Paint X prior to cutting or painting fabric."
        },
        {
          label: "Reverse Appliqué & Stitching",
          detail: "Sewed contrast red fabric behind a washed black hoodie and cut out the Ouroboros silhouette by hand."
        },
        {
          label: "Multi-Ratio Bleach Mapping",
          detail: "Created a numbered shade map (ratios 2–5) to paint layered metallic highlights on the Sandevistan tee."
        }
      ],
      sections: [
        {
          heading: "The Problem",
          paragraphs: [
            "Fans of anime and games often lack affordable clothing options that feel genuinely tailored to their personal style. Mass-produced merch for niche interests tends to be either overly expensive, loud in visual style, or disconnected from how people actually dress day to day.",
            "This gap mattered deeply to me and my friends: we wanted pieces that subtly referenced the stories and games we loved while still fitting naturally into everyday streetwear."
          ]
        },
        {
          heading: "Understanding the Audience & Digital Drafting",
          paragraphs: [
            "Every piece started with a conversation. I asked friends about the specific shows or games they wanted represented, what silhouettes they wore most, and how subtle or bold they wanted the graphics to feel.",
            "Using Ibis Paint X, I imported reference imagery, reworked proportions and color palettes, and tested placement directly over garment templates. For shaded bleach pieces, I mapped numbered dilution zones (levels 2 through 5) to plan tonal depth before touching fabric."
          ]
        },
        {
          heading: "Translating Digital Designs to Physical Garments",
          paragraphs: [
            "Working on plain washed-black hoodies and t-shirts as a versatile streetwear base, I matched each design to the fabrication technique that suited it best: vinyl printing for crisp high-detail graphics, reverse appliqué and embroidery (sewing contrast fabric beneath the garment and cutting/stitching the outer layer) for bold tactile motifs like the Fullmetal Alchemist Ouroboros hoodie, and hand-painted bleach ratios for the Cyberpunk Sandevistan spine tee."
          ]
        },
        {
          heading: "Outcome & Reflection",
          paragraphs: [
            "Completing custom pieces for myself and friends taught me how different fabrication methods change the feel, durability, and personality of a design. Going forward, I want to refine these textile techniques and explore connecting wearable craft with interactive technology."
          ]
        }
      ],
      media: [
        {
          type: "image",
          src: "assets/images/clothing/fma-hoodie-back.jpg",
          title: "Fullmetal Alchemist Hoodie — Finished Back",
          caption: "Completed washed-black hoodie featuring the red reverse-appliqué Ouroboros motif across the back."
        },
        {
          type: "image",
          src: "assets/images/clothing/fma-applique-closeup.jpg",
          title: "Reverse Appliqué & Embroidery Detail",
          caption: "Close-up of the hand-cut outer hoodie layer, contrast red backing fabric, and stitched border outline."
        },
        {
          type: "image",
          src: "assets/images/clothing/fma-hoodie-mockup.png",
          title: "Digital Mockup (Front & Back)",
          caption: "Ibis Paint X layout planning chest emblem scale and back Ouroboros placement before cutting."
        },
        {
          type: "image",
          src: "assets/images/clothing/sandevistan-bleach-result.jpg",
          title: "Cyberpunk Sandevistan Tee — Bleach Result",
          caption: "Finished hand-painted bleach design on a washed-black t-shirt showing multi-tone shading."
        },
        {
          type: "image",
          src: "assets/images/clothing/sandevistan-color-map.png",
          title: "Bleach-to-Water Ratio Color Map",
          caption: "Numbered shade key (2–5) used to control bleach dilution and achieve dimensional contrast."
        },
        {
          type: "image",
          src: "assets/images/clothing/sandevistan-mockup.png",
          title: "Sandevistan Linework Mockup",
          caption: "Digital line composition mapping spine geometry onto the back of an oversized black tee."
        }
      ]
    },
    {
      id: "colman-park",
      title: "Colman Park Trail & Habitat Restoration",
      subtitle:
        "Leading a 3-week Student Conservation Association urban green crew restoration to rebuild deteriorating check steps, stabilize slopes, and clear invasive species.",
      category: "field",
      categoryLabel: "Field & Civic · Environmental Restoration",
      timeline: "June 2024 – August 2024",
      role: "Urban Green Crew Intern & Project Lead",
      tools: "Seattle Parks & Rec Collaboration, Structural Trail Repair, Field Logistics",
      deliverable: "Restored Public Trail System",
      coverImage: "assets/images/colman-park/StepConstruction.webp",
      coverAlt: "Urban green crew reinforcing red cedar trail check steps with rebar at Colman Park",
      coverPosition: "center 35%",
      summary:
        "Surveyed eroding public trails in Seattle's Colman Park, diagnosed structural and drainage failures, and led crew construction of 19 box steps, 1 check step, a 36 ft retaining log, and 12.5k sq ft of invasive removal.",
      tags: ["Project Leadership", "Field Engineering", "Seattle Parks & Rec", "Sustainability"],
      highlights: [
        {
          label: "19 Box Steps + 1 Check Step",
          detail: "Rebuilt with rot-resistant red cedar planks, 2 rebar anchors per plank, and gravel drainage fill."
        },
        {
          label: "36 ft Retaining Log",
          detail: "Stabilized eroded downhill trail edges while preserving controlled runoff angles."
        },
        {
          label: "12.5k sq ft Invasive Clearing",
          detail: "Uprooted Himalayan blackberry, holly, clematis, and English ivy across 1,300 ft of trail."
        },
        {
          label: "3-Week Delivery",
          detail: "Completed the full Colman Park restoration on schedule alongside sister work at Wetmore, Beacon, and Snoqualmie."
        }
      ],
      sections: [
        {
          heading: "The Problem",
          paragraphs: [
            "Trails at Colman Park were heavily overgrown with invasive plants, and multiple timber check steps were decaying and crumbling. Because local residents rely on these paths daily for commuting, exercise, and walking dogs, failing steps created real safety hazards — especially under wet Pacific Northwest weather."
          ]
        },
        {
          heading: "Diagnosing Three Core Issues",
          paragraphs: [
            "My crew and I surveyed the corridor and grouped the challenges into three priorities: decaying unreinforced check steps, slanted downhill straights losing soil to rainwater erosion, and invasive species encroaching into the walkway."
          ]
        },
        {
          heading: "Engineering & Ecological Solutions",
          paragraphs: [
            "Check Steps: We replaced crumbling timber with rot-resistant red cedar planks, anchored each plank with two pieces of rebar to prevent shifting, and packed depressed step bases with gravel for structural stability and rainwater drainage.",
            "Retaining Log: On sloped sections carved by runoff, we maintained a slight grade so water wouldn't pool, installed a 36 ft retaining log along the downhill edge to prevent mudslides, and added gravel drainage.",
            "Invasive Species Removal: After trimming back trail obstructions with shears, we distinguished native from invasive species — uprooting Himalayan blackberry, holly, clematis, and English ivy and stacking roots on raised rafts to dry out so they could not re-root."
          ]
        },
        {
          heading: "Crew Logistics & Broader Summer Impact",
          paragraphs: [
            "Over three weeks at Colman Park, we replaced 19 box steps and 1 check step, installed a 36 ft retaining log, cleared 12,500 sq ft of invasive plants, and maintained 1,300 ft of trail. Across the wider summer internship with Seattle Parks & Rec, our crew also restored 1,700 sq ft and replanted strawberries at Wetmore Community Farm, filled 62 yard-waste bags and cared for 25 trees at Beacon Food Forest, and cleared 124,000 sq ft of invasives with a roving crew in Snoqualmie."
          ]
        }
      ],
      media: [
        {
          type: "image",
          src: "assets/images/colman-park/StepConstruction.webp",
          title: "Red Cedar Step Reinforcement",
          caption: "Driving steel rebar anchors through new red cedar check steps to lock them into the hillside."
        },
        {
          type: "image",
          src: "assets/images/colman-park/RetainingLog.webp",
          title: "36 ft Retaining Log Installation",
          caption: "Setting and staking a retaining log alongside gravel-filled drainage to stabilize the eroded trail edge."
        },
        {
          type: "image",
          src: "assets/images/colman-park/RestorationArea.webp",
          title: "Habitat Restoration Corridor",
          caption: "Crew working across overgrown hillside terrain during multi-site ecological restoration."
        }
      ]
    }
  ],

  resume: {
    name: "Julie Vo",
    contact: [
      { label: "vojulie429@gmail.com", href: "mailto:vojulie429@gmail.com" },
      { label: "+1 (206) 383-6993", href: "tel:+12063836993" },
      { label: "Seattle, WA 98146", href: null },
      { label: "linkedin.com/in/juvo", href: "https://www.linkedin.com/in/juvo" }
    ],
    education: [
      {
        school: "University of Washington, Seattle",
        degree: "Bachelor of Science in Human Centered Design and Engineering",
        dates: "Expected June 2028",
        coursework:
          "Visualization and CAD; Intro to Computer Programming I, II, & III; Database Systems; Interactive Systems; Statistical Methods in Engineering and Science; Differential Equations; Intro to Psychology"
      },
      {
        school: "South Seattle College",
        degree: "Associate of Science in Engineering",
        dates: "June 2025",
        coursework:
          "Calculus I, II, & III; Engineering Physics I, II, III; Statistical Methods in Engineering and Science; Intro to Technological Communication"
      }
    ],
    experience: [
      {
        org: "Target (Seattle, WA)",
        role: "General Merchandise Associate & Checkout Advocate/Cashier",
        dates: "July 2026 – Present",
        bullets: [
          "Restocked shelves, performed inventory audits, organized backroom storage areas, and used handheld inventory scanners to track stock levels, price changes, and location accuracy.",
          "Greeted and assisted customers through answering product questions and locating merchandise in the store.",
          "Delivered welcoming customer service, answered inquiries on merchandise and loyalty programs, and handled cash and transactions."
        ]
      },
      {
        org: "Clear Choice Construction (Seattle, WA)",
        role: "Remodeling Technician",
        dates: "May 2025 – Present",
        bullets: [
          "Renovated properties through repainting, re-carpeting, and remodeling to improve aesthetics and marketability.",
          "Completed four remodeling projects, enhancing property value for resale.",
          "Constructed decks and patios, ensuring compliance with safety specifications and design requirements.",
          "Transported materials and supplies between multiple job sites and locations."
        ]
      },
      {
        org: "Student Conservation Association (Seattle, WA)",
        role: "Urban Green Crew Intern",
        dates: "June 2024 – August 2024",
        bullets: [
          "Collaborated with Seattle Parks and Rec to install retaining walls and remove invasive species, improving park ecosystem health.",
          "Led the construction of 21 check steps at Colman Park, managing the entire process.",
          "Restored Wetmore Community Farm through replanting and clearing weeds, revitalizing local agriculture.",
          "Supported Beacon Food Forest project by enhancing park facilities with ecological sustainability initiatives."
        ]
      },
      {
        org: "Clean Water Ambassadors (Seattle, WA)",
        role: "Environmental Stewardship Intern",
        dates: "June 2022 – June 2023",
        bullets: [
          "Led ecological restoration at Maple School Ravine.",
          "Developed innovative stormwater management solutions and green infrastructure strategies to enhance environmental sustainability.",
          "Co-led wastewater education program at Brightwater Treatment Plant, engaging students with technical concepts to promote understanding of sustainable practices.",
          "Interviewed environmental professionals to learn about sustainable infrastructure practices."
        ]
      },
      {
        org: "Team Read (Seattle, WA)",
        role: "Reading Coach",
        dates: "September 2022 – January 2023",
        bullets: [
          "Collaborated with coaches to implement targeted strategies that increased student performance in reading assessments.",
          "Tutored second-grade students in reading skills, adapting methods to individual learning needs for enhanced comprehension.",
          "Utilized online tools to support learning, enhanced student engagement and facilitating progress tracking."
        ]
      }
    ],
    creativeProjects: [
      {
        org: "Clothing Design, Upcycling, & Customization",
        dates: "April 2025 – Present",
        bullets: [
          "Repurposed thrifted clothing through redesigning, altering, and modifying the pieces of clothing to fit personal style.",
          "Transformed a cheap thrifted suit into a modernized style for a family member's prom.",
          "Created anime and game-inspired apparel through incorporating personalized designs with certain fashion and clothing trends.",
          "Reached out to friends and family to understand their interests and to figure out how to translate those things into the clothing I make them."
        ]
      },
      {
        org: "Custom Model Building & Painting",
        dates: "August 2025 – Present",
        bullets: [
          "Built and constructed many kinds of model kits with sizes ranging from 200 – 600 pieces.",
          "Applied precision and attention to detail when painting and finishing model surfaces, ensuring that the result is neat and cohesive.",
          "Practiced using panel lining, topcoat, decal application, and paints to create an altered design of certain models.",
          "Engaged in the local Washington State Gunpla community through attending multiple events and networking with fellow model builders."
        ]
      }
    ],
    skills: {
      general: [
        "Project Management",
        "Fast-paced work",
        "Analytical thinking",
        "Collaboration",
        "Multitasking",
        "Creativity"
      ],
      technical: [
        "Java",
        "Python",
        "SQL",
        "SQLite",
        "SolidWorks",
        "Microsoft Excel",
        "Construction Remodeling",
        "Interior Painting",
        "POS systems",
        "Zebra Device Scanners"
      ]
    }
  }
};
