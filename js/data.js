window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "meal-budget",
      title: "Meal Budget Planner",
      subtitle:
        "Meal Planning made easy. A meal planner that works with your budget first and gives you all the recipe info, ingredient prices, and possible meals that you need. Features a Meal Plan Calendar with the planned meals for the week/month with the estimated costs.",
      liveUrl: "https://hcde310-project-mealplannerapp.vercel.app/",
      coverImage: "assets/images/meal-budget/HomepageMB.png",
      coverAlt: "Meal Budget Planner homepage showing budget input, chicken search bar, and today's meal plan",
      coverPosition: "center top",
      summary:
        "Meal Planning made easy. A meal planner that works with your budget first and gives you all the recipe info, ingredient prices, and possible meals that you need. Features a Meal Plan Calendar with the planned meals for the week/month with the estimated costs.",
      tags: ["Recipe Finder", "Budget Filtering", "Meal Planning", "Meal Plan Calendar", "Web App"],
      sections: [
        {
          heading: "The Problem",
          paragraphs: [
            "Many people who are tight on money often find themselves spending way too much on food costs. People such as college students are one of the key audiences this app is geared towards. Many students find themselves in the predicament of not knowing what to eat as it may cost more than they can afford, and in a lot of cases they don't have the time to do extensive research and planning."
          ]
        },
        {
          heading: "Understanding the Audience and Their Problem",
          paragraphs: [
            "Using my own experience, as well as the experience of my fellow group members, we decided that our web app should be a combination of everything a person would need when planning meals on a budget. We figured that our web app should include step-by-step recipe information, an ingredient list and prices, a built-in meal plan calendar, as well as budget-first filtering of meals."
          ]
        },
        {
          heading: "Developing a Solution",
          paragraphs: [
            "In order to get all of the pieces of information into one place, we fetched information from free database APIs such as TheMealDB and BLS. We made drafts and sketches of what our web app would look like, making sure to draw the homepage, meal information page, calendar page, and other key screens.",
            "To bring these physical sketches to life, we partnered with AI to create a digitized version of these sketches as well as to generate the HTML files to use. AI proved very helpful in making small changes in the code in order to support different features and adjustments to the design of the web app."
          ]
        },
        {
          heading: "Summary and Conclusion",
          paragraphs: [
            "We were able to create an in-depth and extensive web app that had many different features:"
          ],
          bullets: [
            "Budget-first searching: Users can input their budget for a meal as well as a keyword in order to find meals associated with that keyword within their budget.",
            "Meal information: Each meal has each of its ingredients priced (with sources) as well as step-by-step recipe details.",
            "Saved recipes / meal plan calendar: Users can save meals and recipes and access all of them in the Saved Recipes tab. In the \"My meal plan\" tab, users can either directly add meals onto certain days or drag and drop them from the Saved Recipes tab. The meal plan calendar supports a week and month view with total prices displayed, and both have options to filter saved meals by meal types, cuisine, and date saved."
          ],
          closingParagraphs: [
            "Through this project I learned a lot about building web applications as well as working with AI to support my design and ideas. This was my first ever time building something like this, and I'm looking forward to building more."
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
          src: "assets/images/meal-budget/SavedMB.png",
          title: "Saved Recipes Library",
          caption: "Filterable collection of bookmarked recipes sorted by meal type, cuisine, and date saved."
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
        }
      ]
    },
    {
      id: "lovemeter",
      title: "LoveMeter",
      subtitle:
        "A 2 person multiplayer web game made for couples or people who want to learn more about each other. Create a room, share the join link or 4 character code, answer relationship questions, discuss answers, and see what you agree vs. disagree on.",
      liveUrl: "https://lovemeter-opal.vercel.app/",
      coverImage: "assets/images/lovemeter/HomepageLM.png",
      coverAlt: "LoveMeter homepage featuring room creation, join code input, and hand-drawn heart mascot",
      coverPosition: "center center",
      summary:
        "A 2 person multiplayer web game made for couples or people who want to learn more about each other. Create a room, share the join link or 4 character code, answer relationship questions, discuss answers, and see what you agree vs. disagree on.",
      tags: ["Compatibility Testing", "2 Person Multiplayer", "For Couples", "Web App"],
      sections: [
        {
          heading: "The Problem",
          paragraphs: [
            "Sometimes, couples never really have the opportunity to discuss certain serious topics to see if they view things the same way. Things such as their views on how a relationship should be, core values, or even how they interact with opposite-sex friends or ex-partners can sometimes make or break a relationship in some cases."
          ]
        },
        {
          heading: "Building a Solution Through a Lightweight Game",
          paragraphs: [
            "Since the topic can be a lot to unpack, I wanted to create a game that would be fun and easy to play, so that the deep conversations can be left to shine.",
            "I started off with a full design sketch as well as a color scheme and inputted 62 questions ranging from simple to in-depth questions for people either in or looking for a relationship."
          ],
          subheading: "Intentional Design Choices",
          bullets: [
            "To avoid redundancy, I implemented a categorization system that sorts questions into similar categories and reduces the likelihood of similar questions being included in the same game.",
            "If you agree on everything, it is pretty easy and you're able to finish the game in 7 questions and complete all stages. However, when you disagree on something you stay on that stage and won't be able to progress until you find a question you agree on. This makes it so couples who disagree on things are able to find out more topics they may differ on.",
            "You are given the results live rather than having them tallied up at the end. This is so couples can discuss individual questions that they agree or disagree on right away.",
            "At the end page, there is a full list showing the questions that were agreed and disagreed upon so couples can review if needed, in case they want to go back and reflect on everything.",
            "Through user testing, I implemented back and undo buttons as well as two different join methods: a direct link you can copy, or a 4-character code that can be shared."
          ]
        },
        {
          heading: "Summary and Conclusion",
          paragraphs: [
            "I was able to create a simple yet in-depth game that included easy joins, an animated walkthrough page about the game, individual question pages that waited until both parties confirmed their answers to move on, as well as a cumulative ending page that summarized the results from the game and featured a scoreboard that could be added to.",
            "It was really fun making this game because it was something I could use myself as well as share with friends for them to use. My partner and I personally love any opportunity to talk in depth about things we agree and disagree on, and we ended up going through all 62 questions to discuss for fun."
          ]
        }
      ],
      media: [
        {
          type: "image",
          src: "assets/images/lovemeter/HomepageLM.png",
          title: "Home & Room Creation",
          caption: "Main homepage where you can enter your name and either create a room or join one."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/WaitingRoomLM.png",
          title: "Waiting Room & Shareable Invite",
          caption: "Displays a randomly generated 4-character room code as well as a copyable join link. On the right is the live player status."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/InfoLM.gif",
          title: "Animated Walkthrough",
          caption: "A walkthrough on the premise of the game and explaining how it works."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/QuestionLM.png",
          title: "Question Prompt & Heart Tracker",
          caption: "15 hearts displayed at the top with each player on either end; the goal is to reach the center. A Yes/No question is displayed and you can click Ready to confirm your choice."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/AnsweringYesLM.png",
          title: "Matched Answer",
          caption: "Displays the matched answer and has each player's heart move one stage closer towards the center. Waits until both players click Next to continue."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/AnsweringNoLM.png",
          title: "Differing Answer",
          caption: "Side-by-side comparison showing how each player answered. Each player's hearts stay in the same place (taken after completing a question X and Y had agreed on). Waits until both players click Next to continue."
        },
        {
          type: "image",
          src: "assets/images/lovemeter/EndPageLM.gif",
          title: "Results and Summary & Scoreboard",
          caption: "Displays the total amount of questions to reach the center as well as the questions agreed and disagreed upon. Shows the current scoreboard and has the option to add your own score to the scoreboard."
        }
      ]
    },
    {
      id: "clothing-design",
      title: "Personal Clothing Design & Upcycling",
      subtitle:
        "Translating anime and game interests into subtle, wearable streetwear and clothing through the usage of many design and physical crafting techniques.",
      coverImage: "assets/images/clothing/fma-hoodie-back.jpg",
      coverAlt: "Finished black hoodie featuring red reverse-appliqué Homunculus symbol across the back",
      coverPosition: "center 62%",
      summary:
        "Translating anime and game interests into subtle, wearable streetwear and clothing through the usage of many design and physical crafting techniques.",
      tags: ["Wearable Craft", "Ibis Paint X Design Mapping", "Reverse Applique Sewing", "Bleach Painting"],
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
            "Using Ibis Paint X, I imported reference imagery, reworked proportions and color palettes, and tested placement directly over garment templates. For shaded bleach pieces, I mapped numbered dilution zones to plan tonal depth before touching fabric."
          ]
        },
        {
          heading: "Translating Digital to Physical",
          paragraphs: [
            "Working on plain washed-black hoodies and t-shirts as a versatile streetwear base, I matched each design to the fabrication technique that suited it best: vinyl printing for crisp high-detail graphics, reverse appliqué and embroidery (sewing contrast fabric beneath the garment and cutting/stitching the outer layer) for bold tactile motifs like the Fullmetal Alchemist hoodie, and hand-painted bleach ratios for the Cyberpunk Sandevistan spine tee."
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
          src: "assets/images/clothing/fma-hoodie-mockup.png",
          title: "Fullmetal Alchemist Hoodie Digital Mockup",
          caption: "Ibis Paint X digital design mockup featuring a chest symbol (scrapped) and back Homunculus symbol."
        },
        {
          type: "image",
          src: "assets/images/clothing/fma-applique-closeup.jpg",
          title: "Reverse Applique & Embroidery Detail Progress",
          caption: "Close up of the hand-cut outer hoodie layer with red fabric underneath featuring a hand embroidered border outline."
        },
        {
          type: "image",
          src: "assets/images/clothing/fma-hoodie-back.jpg",
          title: "Fullmetal Alchemist Hoodie Completed Design",
          caption: "Complete washed black hoodie featuring the Homunculus symbol across the back."
        },
        {
          type: "image",
          src: "assets/images/clothing/sandevistan-mockup.png",
          title: "Cyberpunk Edgerunners Sandevistan Mockup",
          caption: "Ibis Paint X digital mockup of Sandevistan design across the back of a washed black tee."
        },
        {
          type: "image",
          src: "assets/images/clothing/sandevistan-color-map.png",
          title: "Sandevistan Color Map",
          caption: "Numbered shade keys used to reference different bleach dilution levels in order to create a dimensional contrast."
        },
        {
          type: "image",
          src: "assets/images/clothing/sandevistan-bleach-result.jpg",
          title: "Cyberpunk Edgerunners Sandevistan Tee Result",
          caption: "Finished hand-painted bleach design on a washed black tee showcasing dimensional illusions through different shading."
        }
      ]
    },
    {
      id: "colman-park",
      title: "Colman Park Trail & Habitat Restoration",
      subtitle:
        "Leading a 3-week Student Conservation Association urban green crew restoration to rebuild deteriorating check steps, stabilize slopes, and clear invasive species.",
      coverImage: "assets/images/colman-park/StepConstruction.webp",
      coverAlt: "Urban green crew reinforcing red cedar trail check steps with rebar at Colman Park",
      coverPosition: "center 35%",
      summary:
        "Surveyed eroding public trails in Seattle's Colman Park, diagnosed structural and drainage failures, and led crew construction of 19 box steps, 1 check step, a 36 ft retaining log, and 12.5k sq ft of invasive removal.",
      tags: ["Project Leadership", "Field Engineering", "Seattle Parks & Rec", "Sustainability"],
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
