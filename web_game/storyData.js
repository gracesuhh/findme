// Find Me - Story Data
// Chapter and scene definitions
// Add new chapters/scenes here following the schema below

const STORY_CHAPTERS = {
    pre_opener: [
        {
            chapterId: "pre_opener",
            id: "pre_01",
            background: "assets/start_screen/bridge.png",
            text: "This story is a work of fiction inspired by real-life experiences. Certain details, events, and characters have been altered for narrative purposes.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.75
        }
    ],
    opener: [
        // Scene 0_01 - Text box
        {
            chapterId: "opener",
            id: "0_01",
            background: "assets/0_opener/0_01.png",
            text: "On a happy date day for Grace & Daniel...",
            textBoxType: "notification",
            textBoxPosition: { x: 0.4, y: 0.15 }, // Moved right for more left padding
            widthRatio: 0.5
        },
        // Scene 0_02 - Grace speaks
        {
            chapterId: "opener",
            id: "0_02",
            background: "assets/0_opener/0_02.png",
            text: "Grace: ...So my boss pulled me into a Zoom call today and said I should've anticipated the problem with the stakeholder presentation, but how was I supposed to know they'd change their requirements last minute?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.15 },
            widthRatio: 0.7
        },
        // Scene 0_03 - Daniel speaks
        {
            chapterId: "opener",
            id: "0_03",
            background: "assets/0_opener/0_03.png",
            text: "Daniel:Well, did you ask about the timeline in the initial meeting? Maybe next time you could send a confirmation email to cover yourself—",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7
        },
        // Scene 0_04 - Grace speaks
        {
            chapterId: "opener",
            id: "0_04",
            background: "assets/0_opener/0_04.png",
            text: "I did ask. I sent three Slack messages. That's not... never mind.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7
        },
        // Scene 0_05 - Daniel speaks
        {
            chapterId: "opener",
            id: "0_05",
            background: "assets/0_opener/0_05.png",
            text: "I'm just trying to help. What if your boss was thinking you should have built in more buffer time? You could—",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7
        },
        // Scene 0_06 - Grace speaks
        {
            chapterId: "opener",
            id: "0_06",
            background: "assets/0_opener/0_06.png",
            text: "I know what he was thinking, Daniel. I already considered all of that. I just... I needed you to hear how hard today was.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7
        },
        // Scene 0_07 - Daniel speaks
        {
            chapterId: "opener",
            id: "0_07",
            background: "assets/0_opener/0_07.png",
            text: "I am listening. I'm giving you solutions.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7
        },
        // Scene 0_08 - Grace speaks
        {
            chapterId: "opener",
            id: "0_08",
            background: "assets/0_opener/0_08.png",
            text: "That's NOT the same thing.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.75 },
            widthRatio: 0.7
        },
        // Scene 0_09 - (empty scene)
        {
            chapterId: "opener",
            id: "0_09",
            background: "assets/0_opener/0_09.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.4
        },
        // Scene 0_10 - Daniel speaks
        {
            chapterId: "opener",
            id: "0_10",
            background: "assets/0_opener/0_10.png",
            text: "What just happened?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.3 },
            widthRatio: 0.7
        },
        // Scene 0_11 - Text box
        {
            chapterId: "opener",
            id: "0_11",
            background: "assets/0_opener/0_11.png",
            text: "Daniel slumps in his chair, frustrated and confused. He drinks his coffee slowly before heading home, expecting to see Grace there.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.85 },
            widthRatio: 0.8
        }
    ],
    
    // TODO: Add chapter1 scenes here
    // Example:
    // chapter1: [
    //     {
    //         chapterId: "chapter1",
    //         id: "1_01",
    //         background: "assets/chapter1/1_01.png",
    //         text: "Chapter 1 begins...",
    //         textBoxType: "speech",
    //         textBoxPosition: { x: 0.5, y: 0.5 },
    //         side: "left",
    //         widthRatio: 0.4,
    //         game: {  // Optional mini-game
    //             id: "puzzle1",
    //             type: "jigsaw",
    //             overlayMode: "modal",
    //             position: { x: 0.5, y: 0.5 },
    //             size: { w: 0.8, h: 0.8 },
    //             blockSceneAdvance: true,
    //             startOnSceneEnter: true,
    //             closeOnComplete: true,
    //             completeEventName: "gameComplete"
    //         }
    //     }
    // ],
    
    chapter1: [
        // Scene 0 - Chapter Title
        {
            chapterId: "chapter1",
            id: "1_00",
            background: "assets/1_chapter1/apt2.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: {
                line1: "CHAPTER",
                line2: "1"
            }
        },
        // Scene 1
        {
            chapterId: "chapter1",
            id: "1_01",
            background: "assets/1_chapter1/apt1.png",
            text: "Daniel enters the apartment.\nGrace is not there...",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 2
        {
            chapterId: "chapter1",
            id: "1_02",
            background: "assets/1_chapter1/apt1.png",
            text: "But Daniel notices...\nThe coffee maker is still warm - HE made coffee for both of them this morning before their date",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 3
        {
            chapterId: "chapter1",
            id: "1_03",
            background: "assets/1_chapter1/apt1.png",
            text: "Ceci's area in the corner is pristine - HE cleaned her pee pads and refreshed everything before they left",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 4
        {
            chapterId: "chapter1",
            id: "1_04",
            background: "assets/1_chapter1/apt1.png",
            text: "Dinner ingredients prepped on the counter - HE was planning to grill for them tonight",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 5
        {
            chapterId: "chapter1",
            id: "1_05",
            background: "assets/1_chapter1/apt1.png",
            text: "Grace's jacket by the door - the one she had at the cafe...",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 6 - Character sprite
        {
            chapterId: "chapter1",
            id: "1_06",
            background: "assets/1_chapter1/apt2.png",
            text: "Her jacket... she came back here. But where did she go?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.3 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.4, y: 0.8 },
                    scale: 1.
                }
            ]
        },
        // Scene 7 - Player objective with start button
        {
            chapterId: "chapter1",
            id: "1_07",
            background: "assets/1_chapter1/apt1.png",
            text: "Player objective:\nSearch the apartment for clues.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            hasStartButton: true,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 8 - Interactive note
        {
            chapterId: "chapter1",
            id: "1_08",
            background: "assets/1_chapter1/apt1.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            interactiveItems: [
                {
                    id: "folded_note",
                    image: "assets/1_chapter1/folded_note.png",
                    position: { x: 0.85, y: 0.9 },
                    scale: 0.7,
                    glow: true,
                    clickable: true,
                    clickAction: "showNote"
                }
            ],
            blockAdvance: true
        },
        // Scene 9 - Opened note full screen
        {
            chapterId: "chapter1",
            id: "1_09",
            background: "assets/1_chapter1/apt1.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            fullScreenOverlay: {
                image: "assets/1_chapter1/opened_note.png",
                hasCloseButton: true,
                closeButtonPosition: { x: 0.5, y: 0.9 }
            },
            blockAdvance: true
        },
        // Scene 10 - Character sprite
        {
            chapterId: "chapter1",
            id: "1_10",
            background: "assets/1_chapter1/apt2.png",
            text: "I don't understand. I made her coffee, I cleaned up, I was listening at the cafe... What more does she need?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.3 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.4, y: 0.8 },
                    scale: 1.0
                }
            ]
        },
        // Scene 11
        {
            chapterId: "chapter1",
            id: "1_11",
            background: "assets/1_chapter1/apt2.png",
            text: "Daniel sighs and heads out the door.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6
        },
        // Scene 12
        {
            chapterId: "chapter1",
            id: "1_12",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "Daniel heads outside but feels lost on where to go..",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.3 },
            widthRatio: 0.6,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9
                }
            ]
        },
        // Scene 13
        {
            chapterId: "chapter1",
            id: "1_13",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "Hey Daniel! Done with your date already?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9            
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 14
        {
            chapterId: "chapter1",
            id: "1_14",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "Hey Sun! Yeah... hey, have you seen Grace?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel.png",
                    position: { x: 0.72, y: 0.8 },
                    scale: 0.7              
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 15
        {
            chapterId: "chapter1",
            id: "1_15",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "She ran through here toward the park maybe 20 minutes ago. She seemed upset.\nYou okay?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel.png",
                    position: { x: 0.72, y: 0.8 },
                    scale: 0.7  
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 16
        {
            chapterId: "chapter1",
            id: "1_16",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "I honestly don't know what I did wrong. I was trying to help her with her work problem...",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 17
        {
            chapterId: "chapter1",
            id: "1_17",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "(knowing smile)\nSometimes people don't need solutions, Daniel.\nSometimes they just need someone to say \"that sounds really hard\"",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 18
        {
            chapterId: "chapter1",
            id: "1_18",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "But... I was engaged! I was problem-solving with her.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9 
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 19
        {
            chapterId: "chapter1",
            id: "1_19",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "I know you were. That's how you show love. But maybe she needed something different today?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 20
        {
            chapterId: "chapter1",
            id: "1_20",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "Anyway, don't forget to pick up Ceci in a few hours when I need to head out!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel_sad.png",
                    position: { x: 0.7, y: 0.8 },
                    scale: 0.9
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        },
        // Scene 21
        {
            chapterId: "chapter1",
            id: "1_21",
            background: "assets/1_chapter1/broadstone_centralpark.png",
            text: "Right, yes!\nI'll be back soon. Thanks, Sun!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.1 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/1_chapter1/daniel.png",
                    position: { x: 0.72, y: 0.8 },
                    scale: 0.7  
                },
                {
                    image: "assets/1_chapter1/sun.png",
                    position: { x: 0.3, y: 0.8 },
                    scale: 0.8
                }
            ]
        }
    ],
    chapter2: [
        // Title page
        {
            chapterId: "chapter2",
            id: "2_00",
            background: "assets/2_chapter2/park1.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: {
                line1: "CHAPTER",
                line2: "2"
            },
            interactiveItems: [
                {
                    id: "journal_open",
                    image: "assets/2_chapter2/journal_open.png",
                    position: { x: 0.66, y: 0.55 },
                    scale: 0.3,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 1 - Journal on bench, must click to advance
        {
            chapterId: "chapter2",
            id: "2_01",
            background: "assets/2_chapter2/park1.png",
            text: "Look for a clue",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            blockAdvance: true,
            characters: [
                {
                    image: "assets/2_chapter2/daniel.png",
                    position: { x: 0.52, y: 0.55 },
                    scale: 0.4
                }
            ],
            interactiveItems: [
                {
                    id: "journal_open",
                    image: "assets/2_chapter2/journal_open.png",
                    position: { x: 0.66, y: 0.55 },
                    scale: 0.3,
                    glow: true,
                    clickable: true,
                    clickAction: "showNote"
                }
            ]
        },
        // Scene 2 - Journal text fullscreen, close to advance
        {
            chapterId: "chapter2",
            id: "2_02",
            background: "assets/2_chapter2/park1.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            fullScreenOverlay: {
                image: "assets/2_chapter2/journal_text.png",
                hasCloseButton: true,
                closeButtonPosition: { x: 0.5, y: 0.9 }
            },
            blockAdvance: true
        },
        // Scene 3
        {
            chapterId: "chapter2",
            id: "2_03",
            background: "assets/2_chapter2/park1.png",
            text: "She handles all our calendar stuff.... and Ceci's vet appointments. And she's planning another date for us?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/2_chapter2/daniel_thinking.png",
                    position: { x: 0.5, y: 0.55 },
                    scale: 0.5
                }
            ],
            interactiveItems: [
                {
                    id: "journal_open",
                    image: "assets/2_chapter2/journal_open.png",
                    position: { x: 0.66, y: 0.55 },
                    scale: 0.3,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 4
        {
            chapterId: "chapter2",
            id: "2_04",
            background: "assets/2_chapter2/park1.png",
            text: "She crossed out 'talk to Daniel about work stress'... why? She tried to talk to me today and I... oh. ",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.7,
            characters: [
                {
                    image: "assets/2_chapter2/daniel_thinking.png",
                    position: { x: 0.5, y: 0.55 },
                    scale: 0.5
                }
            ],
            interactiveItems: [
                {
                    id: "journal_open",
                    image: "assets/2_chapter2/journal_open.png",
                    position: { x: 0.66, y: 0.55 },
                    scale: 0.3,
                    glow: false,
                    clickable: false
                }
            ]
        },
        // Scene 5 - Go button to next chapter
        {
            chapterId: "chapter2",
            id: "2_05",
            background: "assets/2_chapter2/park1.png",
            text: "Time to pick up Ceci from Sun's apartment!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.7,
            textBoxOnTop: true,
            blockAdvance: true,
            hasStartButton: true,
            startButtonLabel: "Go",
            characters: [
                {
                    image: "assets/2_chapter2/daniel_thinking.png",
                    position: { x: 0.5, y: 0.55 },
                    scale: 0.5
                }
            ],
            interactiveItems: [
                {
                    id: "journal_open",
                    image: "assets/2_chapter2/journal_open.png",
                    position: { x: 0.66, y: 0.55 },
                    scale: 0.3,
                    glow: false,
                    clickable: false
                }
            ]

        }
    ],
    chapter3: [
        // Title
        {
            chapterId: "chapter3",
            id: "3_00",
            background: "assets/3_chapter3/sun_apt.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: { line1: "CHAPTER", line2: "3" }
        },
        // Scene 1
        {
            chapterId: "chapter3",
            id: "3_01",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: Daniel! Perfect timing. Here's Ceci's bag with everything.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .85 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 }
            ]
        },
        // Scene 2 - Backpack with items (background = backpack, items on top with tooltips)
        {
            chapterId: "chapter3",
            id: "3_02",
            background: "assets/3_chapter3/Backpack_inside.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            blockAdvance: true,
            hasStartButton: true,
            startButtonLabel: "Close",
            interactiveItems: [
                { id: "ceci_sweetpotatoes", image: "assets/3_chapter3/ceci_sweetpotatoes.png", position: { x: 0.6, y: 0.42 }, scale: 0.6, zIndex: 1, tooltip: "sweet potato snackies" },
                { id: "ceci_peepads", image: "assets/3_chapter3/ceci_peepads.png", position: { x: 0.68, y: 0.5 }, scale: 0.9, zIndex: 2, tooltip: "pee pads" },
                { id: "ceci_kibbies", image: "assets/3_chapter3/ceci_kibbies.png", position: { x: 0.45, y: 0.43 }, scale: 0.5, zIndex: 3, tooltip: "kibbies" },
                { id: "ceci_towel", image: "assets/3_chapter3/ceci_towel.png", position: { x: 0.55, y: 0.66 }, scale: .85, zIndex: 4, tooltip: "place towel" },
                { id: "ceci_meds", image: "assets/3_chapter3/ceci_meds.png", position: { x: 0.72, y: 0.65 }, scale: 0.75, zIndex: 5, tooltip: "eye meds with instructions" },
                { id: "ceci_nylabone", image: "assets/3_chapter3/ceci_nylabone.png", position: { x: 0.45, y: 0.68 }, scale: 0.45, zIndex: 6, tooltip: "nylabone for when she's bored" }
            ]
        },
        // Scene 3
        {
            chapterId: "chapter3",
            id: "3_03",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Daniel: She did a great job packing everything, even her Nylabone! And her meds with instructions.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 4
        {
            chapterId: "chapter3",
            id: "3_04",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: She pays attention. Maybe different than how you do, but she does.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 5
        {
            chapterId: "chapter3",
            id: "3_05",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: Oh! I saw Grace about 15 minutes ago heading toward downtown.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 6
        {
            chapterId: "chapter3",
            id: "3_06",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: She said something about finishing something she started while clearing her head.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 7
        {
            chapterId: "chapter3",
            id: "3_07",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Daniel pulls out his phone and opens their shared calendar that Grace maintains",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 8 - iPhone calendar fullscreen
        {
            chapterId: "chapter3",
            id: "3_08",
            background: "assets/3_chapter3/sun_apt.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.3,
            fullScreenOverlay: {
                image: "assets/3_chapter3/iphone.png",
                hasCloseButton: true,
                closeButtonPosition: { x: 0.5, y: 0.92 },
                textBlocks: [
                    { text: "LAST MONTH\nF1 racing sim + tacos - Daniel's going to luv this!", position: { x: 0.5, y: 0.32 } },
                    { text: "THIS WEEKEND\nSurprise date for Daniel!", position: { x: 0.5, y: 0.5 } },
                    { text: "NEXT WEEK:\nCeci vet appt 4pm - Grace handling", position: { x: 0.5, y: 0.68 } }
                ]
            },
            blockAdvance: true
        },
        // Scene 9
        {
            chapterId: "chapter3",
            id: "3_09",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: You good, Daniel?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 10
        {
            chapterId: "chapter3",
            id: "3_10",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Daniel: Yeah... I think I might know where she could be. Thanks, Sun.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 11
        {
            chapterId: "chapter3",
            id: "3_11",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: Good luck. And Daniel? Just... listen to her, okay?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 12
        {
            chapterId: "chapter3",
            id: "3_12",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Daniel: (nods) I'm trying to understand.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 13 - Quiz
        {
            chapterId: "chapter3",
            id: "3_13",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Where would Grace go if she can't go home and needs to relax?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.35 },
            widthRatio: 0.8,
            blockAdvance: true,
            choices: [
                { label: "a. Shopping mall", goToSceneIndex: 14 },   // 14 = wrong answer (back to quiz)
                { label: "b. Wine bar", goToSceneIndex: 15 },        // 15 = correct (next)
                { label: "c. Swimming pool", goToSceneIndex: 14 }    // 14 = wrong answer (back to quiz)
            ]
        },
        // Scene 14 - Wrong answer, go back to quiz
        {
            chapterId: "chapter3",
            id: "3_14",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Sun: Hmmm, not sure if Grace would be able to relax there...",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            advanceGoToSceneIndex: 13,
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        },
        // Scene 15 - Correct answer; "Let's go!" button goes to chapter 4
        {
            chapterId: "chapter3",
            id: "3_15",
            background: "assets/3_chapter3/sun_apt.png",
            text: "Daniel: That's it! Grace loves wine and quiet spaces to think. Let's go, Ceci!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            blockAdvance: true,
            hasStartButton: true,
            startButtonLabel: "Let's go!",
            characters: [
                { image: "assets/3_chapter3/sun.png", position: { x: 0.25, y: .9 }, scale: .8 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.6, y: 0.7 }, scale: 0.35 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.8, y: 0.8 }, scale: 1 }
            ]
        }
    ],
    chapter4: [
        // Title
        {
            chapterId: "chapter4",
            id: "4_00",
            background: "assets/4_chapter4/wine_bar.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: { line1: "CHAPTER", line2: "4" }
        },
        // Scene 1
        {
            chapterId: "chapter4",
            id: "4_01",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Waiter: Daniel! Grace was just here. Seemed like she needed some time alone. Everything okay?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/4_chapter4/wine_bar_waiter.png", position: { x: 0.25, y: 0.85 }, scale: 0.9, zIndex: 3 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.7, y: 0.85 }, scale: 0.75, zIndex: 2 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.88, y: 0.85 }, scale: 2, zIndex: 1, flipX: true }
            ]
        },
        // Scene 2
        {
            chapterId: "chapter4",
            id: "4_02",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: I hope so. Did she say where she was going?",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/4_chapter4/wine_bar_waiter.png", position: { x: 0.25, y: 0.85 }, scale: 0.9 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.7, y: 0.85 }, scale: 0.75, zIndex: 2 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.88, y: 0.85 }, scale: 2, zIndex: 1, flipX: true }
            ]
        },
        // Scene 3
        {
            chapterId: "chapter4",
            id: "4_03",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Waiter: Not specifically, but she left in a hurry. Left some stuff on that corner table.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/4_chapter4/wine_bar_waiter.png", position: { x: 0.25, y: 0.85 }, scale: 0.9 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.7, y: 0.85 }, scale: 0.75, zIndex: 2 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.88, y: 0.85 }, scale: 2, zIndex: 1, flipX: true }
            ]
        },
        // Scene 4
        {
            chapterId: "chapter4",
            id: "4_04",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel looks and sees many traces of Grace on the corner table.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.18, y: 0.85 }, scale: 0.75, flipX: true, zIndex: 2 },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.45, y: 0.9 }, scale: .55, zIndex: 1 }
            ]
        },
        // Scene 5 – table zoom with separate text boxes (no typewriter)
        {
            chapterId: "chapter4",
            id: "4_05",
            background: "assets/4_chapter4/table_zoom_phone.png",
            blockAdvance: false,
            textBoxes: [
                { text: "Her wine glass (half-finished).", position: { x: 0.57, y: 0.18 }, widthRatio: 0.2 },
                { text: "An abandoned puzzle she was fidgeting with.", position: { x: 0.35, y: 0.5 }, widthRatio: 0.22 },
                { text: "A small tag attached to the yarn: \"For your morning runs - because you mentioned how cold it can get ♡\"", position: { x: 0.45, y: 0.8 }, widthRatio: 0.28 },
                { text: "Forest green (Daniel's fav color).", position: { x: 0.7, y: 0.4 }, widthRatio: 0.2 },
                { text: "Grace's phone left forgotten on the table.", position: { x: 0.8, y: 0.75 }, widthRatio: 0.22 }
            ]
        },
        // Scene 6
        {
            chapterId: "chapter4",
            id: "4_06",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: She remembered I said it was cold on my morning runs... that was weeks ago. She's been working on this all this time.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.2, y: 0.85 }, scale: 0.92, flipX: true },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.45, y: 0.9 }, scale: .55, zIndex: 1 }
            ]
        },
        // Scene 7
        {
            chapterId: "chapter4",
            id: "4_07",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: And all those evenings she asked if I wanted to sit with her while she knit at home... I said I had work to do or needed to go workout. She wasn't asking me to knit with her. She just wanted me there.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel_sad.png", position: { x: 0.2, y: 0.85 }, scale: 0.9, flipX: true },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.45, y: 0.9 }, scale: .55, zIndex: 1 }
            ]
        },
        // Scene 8 – Check phone button
        {
            chapterId: "chapter4",
            id: "4_08",
            background: "assets/4_chapter4/table_zoom_phone_lit.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            blockAdvance: true,
            hasStartButton: true,
            startButtonLabel: "Check phone"
        },
        // Scene 9 – iPhone overlay with reminder, close to advance
        {
            chapterId: "chapter4",
            id: "4_09",
            background: "assets/4_chapter4/wine_bar.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.4,
            fullScreenOverlay: {
                image: "assets/4_chapter4/iphone.png",
                hasCloseButton: true,
                closeButtonPosition: { x: 0.5, y: 0.92 },
                textBlocks: [
                    { text: "Reminder: Research restaurants & activity for next date - find one Daniel hasn't tried yet.", position: { x: 0.5, y: 0.5 } }
                ]
            },
            blockAdvance: true
        },
        // Scene 10
        {
            chapterId: "chapter4",
            id: "4_10",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: She's planning another date. She always does - every few months, something new, something she thinks I'd enjoy --",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.25, y: 0.85 }, scale: 0.9, flipX: true },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.45, y: 0.9 }, scale: .55, zIndex: 1 }
            ]
        },
        // Scene 11
        {
            chapterId: "chapter4",
            id: "4_11",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: The F1 sim, the scavenger hunt, that BBQ place across town... And she handles all of Ceci's vet stuff, updates our calendar so I don't forget anything...",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.25, y: 0.85 }, scale: 0.9, flipX: true },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.5, y: 0.9 }, scale: .5, zIndex: 1 }
            ]
        },
        // Scene 12
        {
            chapterId: "chapter4",
            id: "4_12",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: She's thinking ahead, planning our life together.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel_thinking.png", position: { x: 0.25, y: 0.85 }, scale: 0.9, flipX: true },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.5, y: 0.9 }, scale: .5, zIndex: 1 }
            ]
        },
        // Scene 13
        {
            chapterId: "chapter4",
            id: "4_13",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: But at the cafe today, she didn't need me to plan or fix anything. She just needed me there - listening, present, on her side. Just like she wanted me there while she knit. Just simply being with her.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/3_chapter3/daniel_sad.png", position: { x: 0.25, y: 0.85 }, scale: 0.9, flipX: true },
                { image: "assets/3_chapter3/ceci.png", position: { x: 0.5, y: 0.9 }, scale: .55, zIndex: 1 }
            ]
        },
        // Scene 14 – table zoom + Check puzzle button
        {
            chapterId: "chapter4",
            id: "4_14",
            background: "assets/4_chapter4/table_zoom_phone.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            blockAdvance: true,
            hasStartButton: true,
            startButtonLabel: "Check puzzle",
            textBoxes: [
                { text: "Her wine glass (half-finished).", position: { x: 0.57, y: 0.18 }, widthRatio: 0.2 },
                { text: "An abandoned puzzle she was fidgeting with.", position: { x: 0.35, y: 0.5 }, widthRatio: 0.22 },
                { text: "A small tag attached to the yarn: \"For your morning runs - because you mentioned how cold it can get ♡\"", position: { x: 0.45, y: 0.8 }, widthRatio: 0.28 },
                { text: "Forest green (Daniel's fav color).", position: { x: 0.7, y: 0.4 }, widthRatio: 0.2 },
                { text: "Grace's phone left forgotten on the table.", position: { x: 0.8, y: 0.75 }, widthRatio: 0.22 }
            ]
        },
        // Scene 15 – puzzle game (placeholder; complete to advance)
        {
            chapterId: "chapter4",
            id: "4_15",
            background: "assets/4_chapter4/table_zoom_phone.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            blockAdvance: true,
            game: {
                id: "ch4_puzzle",
                type: "puzzle",
                overlayMode: "modal",
                position: { x: 0.5, y: 0.5 },
                size: { w: 0.9, h: 0.85 },
                startOnSceneEnter: true,
                blockSceneAdvance: true,
                completeEventName: "ch4_puzzle_complete"
            }
        },
        // Scene 16
        {
            chapterId: "chapter4",
            id: "4_16",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Waiter: She left about 15 min ago. Mentioned something about wanting to watch a sunset at a park.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/4_chapter4/wine_bar_waiter.png", position: { x: 0.25, y: 0.85 }, scale: 0.9 },
                { image: "assets/4_chapter4/daniel.png", position: { x: 0.7, y: 0.85 }, scale: 0.75, zIndex: 2 },
                { image: "assets/4_chapter4/ceci.png", position: { x: 0.88, y: 0.85 }, scale: 2, zIndex: 1, flipX: true }
            ]
        },
        // Scene 17
        {
            chapterId: "chapter4",
            id: "4_17",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: Ralph B Clark Park. Thank you!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/4_chapter4/wine_bar_waiter.png", position: { x: 0.25, y: 0.85 }, scale: 0.9 },
                { image: "assets/4_chapter4/daniel.png", position: { x: 0.7, y: 0.85 }, scale: 0.75, zIndex: 2 },
                { image: "assets/4_chapter4/ceci.png", position: { x: 0.88, y: 0.85 }, scale: 2, zIndex: 1, flipX: true }
            ]
        },
        // Scene 18
        {
            chapterId: "chapter4",
            id: "4_18",
            background: "assets/4_chapter4/wine_bar.png",
            text: "Daniel: Come on boo boo, let's go find Grace!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/4_chapter4/daniel.png", position: { x: 0.7, y: 0.85 }, scale: 0.75, zIndex: 2 },
                { image: "assets/4_chapter4/ceci.png", position: { x: 0.45, y: 0.9 }, scale: .55, zIndex: 1 }
            ]
        }
    ],
    chapter5: [
        // Title
        {
            chapterId: "chapter5",
            id: "5_00",
            background: "assets/5_chapter5/park1.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: { line1: "CHAPTER", line2: "5" }
        },
        // Scene 1 – Ceci excited, two text boxes (typewriter on each)
        {
            chapterId: "chapter5",
            id: "5_01",
            background: "assets/5_chapter5/park1.png",
            typewriterTextBoxes: true,
            textBoxes: [
                { text: "As soon as they enter the park trail, Ceci suddenly gets excited, pulling hard on the leash!", position: { x: 0.3, y: 0.15 }, widthRatio: 0.45 },
                { text: "Daniel: Woah, Ceci! Easyyy!", position: { x: 0.7, y: 0.42 }, widthRatio: 0.35 }
            ],
            blockAdvance: false,
            characters: [
                { image: "assets/5_chapter5/ceci.png", position: { x: 0.6, y: 0.9 }, scale: 0.5, zIndex: 1 },
                { image: "assets/5_chapter5/daniel.png", position: { x: 0.78, y: 0.85 }, scale: 0.75, zIndex: 2 }
            ]
        },
        // Scene 2 – Leash slips
        {
            chapterId: "chapter5",
            id: "5_02",
            background: "assets/5_chapter5/park1.png",
            text: "But Ceci is too excited - she smells Grace! The leash slips from Daniel's hand!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.25 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/5_chapter5/ceci.png", position: { x: 0.6, y: 0.9 }, scale: 0.5, zIndex: 1 },
                { image: "assets/3_chapter3/daniel.png", position: { x: 0.78, y: 0.85 }, scale: 0.75, zIndex: 2 }
            ]
        },
        // Scene 3 – Game placeholder (complete to advance to scene 4)
        {
            chapterId: "chapter5",
            id: "5_03",
            background: "assets/5_chapter5/park1.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            blockAdvance: true,
            game: {
                id: "ch5_game",
                type: "minigame",
                overlayMode: "modal",
                position: { x: 0.5, y: 0.5 },
                size: { w: 0.9, h: 0.85 },
                startOnSceneEnter: true,
                blockSceneAdvance: true,
                completeEventName: "ch5_game_complete"
            }
        },
        // Scene 4 – Daniel catches up, Ceci at Grace
        {
            chapterId: "chapter5",
            id: "5_04",
            background: "assets/5_chapter5/park2.png",
            text: "Finally, Daniel catches up to where Ceci has stopped. Ceci is wagging her tail intensely, looking ahead.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.22 },
            widthRatio: 0.75,
            characters: [
                { image: "assets/5_chapter5/ceci.png", position: { x: 0.45, y: 0.85 }, scale: 0.35, zIndex: 1 },
                { image: "assets/5_chapter5/daniel.png", position: { x: 0.48, y: 0.85 }, scale: 0.55, zIndex: 2 },
                { image: "assets/5_chapter5/grace_back.png", position: { x: 0.7, y: 0.57 }, scale: 0.45, zIndex: 3 }
            ]
        },
        // Scene 5 – Reunion
        {
            chapterId: "chapter5",
            id: "5_05",
            background: "assets/5_chapter5/park2.png",
            text: "Daniel sees Grace sitting on a blanket by the lake, watching the sunset alone. Ceci runs to Grace and jumps on her, licking her face. Grace laughs and Daniel silently goes to sit down on the blanket with Ceci between them.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.8,
            characters: [
                { image: "assets/5_chapter5/ceci.png", position: { x: 0.45, y: 0.85 }, scale: 0.35, zIndex: 1 },
                { image: "assets/5_chapter5/daniel_walk2.png", position: { x: 0.4, y: 0.85 }, scale: 1.6, zIndex: 2 },
                { image: "assets/5_chapter5/grace_back.png", position: { x: 0.7, y: 0.57}, scale: 0.45, zIndex: 3 }
            ]
        }
    ],
    chapter6: [
        // Title
        {
            chapterId: "chapter6",
            id: "6_00",
            background: "assets/6_chapter6/park3.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            isChapterTitle: true,
            chapterTitle: { line1: "CHAPTER", line2: "6" }
        },
        // Scene 1
        {
            chapterId: "chapter6",
            id: "6_01",
            background: "assets/6_chapter6/park3.png",
            text: "Daniel: I found your scarf. All those nights you asked me to sit with you... I thought you wanted space, but you just wanted me there. And at the café, I jumped to solutions instead of just listening. I get it now.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_serious.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 2
        {
            chapterId: "chapter6",
            id: "6_02",
            background: "assets/6_chapter6/park3.png",
            text: "Grace: You do so much for me—coffee, Ceci's walks, cleaning, everything. I love that. But sometimes I don't need you to do something or fix my problems. It sometimes makes me feel like I'm a problem you want to get rid of. Sometimes I just need you to listen to me and to give me a hug. Both/and, not either/or.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_serious.png",position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 3
        {
            chapterId: "chapter6",
            id: "6_03",
            background: "assets/6_chapter6/park3.png",
            text: "Daniel: Both/and. I can do that. And Grace... you do so much too. You plan our dates, our calendar, Ceci's vet stuff. I found your phone—you were researching more dates for us. We're both showing up, just differently. I see you. I'm going to be better at being present, not just doing things for you, but being with you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_serious.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 4
        {
            chapterId: "chapter6",
            id: "6_04",
            background: "assets/6_chapter6/park3.png",
            text: "Grace: (tears up) That's all I needed. I love you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_touched.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 5
        {
            chapterId: "chapter6",
            id: "6_05",
            background: "assets/6_chapter6/park3.png",
            text: "Daniel: I love you too. Now tell me about your boss—I'll just listen this time.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_madeup.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 6
        {
            chapterId: "chapter6",
            id: "6_06",
            background: "assets/6_chapter6/park3.png",
            text: "Grace: He said I should've anticipated the problem... made me feel like I'm not capable.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_serious.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 7
        {
            chapterId: "chapter6",
            id: "6_07",
            background: "assets/6_chapter6/park3.png",
            text: "Daniel: (listening, nodding) That sounds really frustrating. You always think ahead.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_serious.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 8
        {
            chapterId: "chapter6",
            id: "6_08",
            background: "assets/6_chapter6/park3.png",
            text: "Grace: (exhales, relieved) Thank you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_touched.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 9
        {
            chapterId: "chapter6",
            id: "6_09",
            background: "assets/6_chapter6/park3.png",
            text: "They watch the sunset together in comfortable silence.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_happy.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        },
        // Scene 10
        {
            chapterId: "chapter6",
            id: "6_10",
            background: "assets/6_chapter6/park3.png",
            text: "... very sweet silence : D",
            textBoxType: "notification",
            textBoxPosition: { x: 0.75, y: 0.15 },
            widthRatio: 0.45,
            textBoxAnchor: "top",
            characters: [
                { image: "assets/6_chapter6/together_kiss.png", position: { x: 0.5, y: 0.53 }, scale: 0.45, zIndex: 1 }
            ]
        }
    ],
    epilogue: [
        // Title
        {
            chapterId: "epilogue",
            id: "ep_00",
            background: "assets/7_epilogue/couch.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: { line1: "EPILOGUE", line2: "" }
        },
        // Scene 1
        {
            chapterId: "epilogue",
            id: "ep_01",
            background: "assets/7_epilogue/couch.png",
            text: "Grace: (surprised, smiling) Hey you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/daniel_ceci.png", position: { x: 0.28, y: 0.58 }, scale: 0.8, zIndex: 1 },
                { image: "assets/7_epilogue/grace_knitting2.png", position: { x: 0.72, y: 0.58 }, scale: 0.77, zIndex: 2 }
            ]
        },
        // Scene 2
        {
            chapterId: "epilogue",
            id: "ep_02",
            background: "assets/7_epilogue/couch.png",
            text: "Daniel: Hey. Just wanted to sit with you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/daniel_ceci.png", position: { x: 0.28, y: 0.58 }, scale: 0.8, zIndex: 1 },
                { image: "assets/7_epilogue/grace_knitting2.png", position: { x: 0.72, y: 0.58 }, scale: 0.77, zIndex: 2 }
            ]
        },
        // Scene 3
        {
            chapterId: "epilogue",
            id: "ep_03",
            background: "assets/7_epilogue/couch.png",
            text: "Grace continues knitting. Daniel watches, asking each other about their days. They're just... together.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/daniel_ceci.png", position: { x: 0.28, y: 0.58 }, scale: 0.8, zIndex: 1 },
                { image: "assets/7_epilogue/grace_knitting1.png", position: { x: 0.72, y: 0.58 }, scale: 0.77, zIndex: 2 }
            ]
        },
        // Scene 4
        {
            chapterId: "epilogue",
            id: "ep_04",
            background: "assets/7_epilogue/couch.png",
            text: "Grace: My coworker said I should apologize to my boss for the stakeholder situation—even though it wasn't my fault.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/daniel_ceci.png", position: { x: 0.28, y: 0.58 }, scale: 0.8, zIndex: 1 },
                { image: "assets/7_epilogue/grace_knitting2.png", position: { x: 0.72, y: 0.58 }, scale: 0.77, zIndex: 2 }
            ]
        },
        // Scene 5
        {
            chapterId: "epilogue",
            id: "ep_05",
            background: "assets/7_epilogue/couch.png",
            text: "Daniel: (present, listening) That sounds frustrating. She doesn't really get the full picture.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/daniel_ceci.png", position: { x: 0.28, y: 0.58 }, scale: 0.8, zIndex: 1 },
                { image: "assets/7_epilogue/grace_knitting1.png", position: { x: 0.72, y: 0.58 }, scale: 0.77, zIndex: 2 }
            ]
        },
        // Scene 6
        {
            chapterId: "epilogue",
            id: "ep_06",
            background: "assets/7_epilogue/couch.png",
            text: "Grace: (smiles, noticing) Exactly. Thank you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/daniel_ceci.png", position: { x: 0.28, y: 0.58 }, scale: 0.8, zIndex: 1 },
                { image: "assets/7_epilogue/grace_knitting2.png", position: { x: 0.72, y: 0.58 }, scale: 0.77, zIndex: 2 }
            ]
        },
        // Scene 7 – Good morning (grace_sleepy only)
        {
            chapterId: "epilogue",
            id: "ep_07",
            background: "assets/7_epilogue/apt1.png",
            text: "THE NEXT MORNING\n Grace: *yawns* Good morning!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/grace_sleepy.png", position: { x: 0.72, y: 0.8 }, scale: 1.6, zIndex: 1 }
            ]
        },
        // Scene 8
        {
            chapterId: "epilogue",
            id: "ep_08",
            background: "assets/7_epilogue/apt1.png",
            text: "Daniel: Good morning, here you go!",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/grace_sleepy.png", position: { x: 0.72, y: 0.8 }, scale: 1.6, zIndex: 1 },
                { image: "assets/7_epilogue/daniel_coffee.png", position: { x: 0.45, y: 0.7 }, scale: 0.6, zIndex: 2 }
            ]
        },
        // Scene 9
        {
            chapterId: "epilogue",
            id: "ep_09",
            background: "assets/7_epilogue/apt1.png",
            text: "Grace: Thank you. I love that you do this every day.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/grace_sleepy_smile.png", position: { x: 0.68, y: 0.8 }, scale: 1, zIndex: 1 },
                { image: "assets/7_epilogue/daniel_coffee.png", position: { x: 0.45, y: 0.7 }, scale: 0.6, zIndex: 2 }
            ]
        },
        // Scene 10
        {
            chapterId: "epilogue",
            id: "ep_10",
            background: "assets/7_epilogue/apt1.png",
            text: "Daniel: I love doing it for you.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.2 },
            widthRatio: 0.6,
            characters: [
                { image: "assets/7_epilogue/grace_sleepy_smile.png", position: { x: 0.68, y: 0.8 }, scale: 1, zIndex: 1 },
                { image: "assets/7_epilogue/daniel_coffee.png", position: { x: 0.45, y: 0.7 }, scale: 0.6, zIndex: 2 }
            ]
        }
    ],
    ending: [
        {
            chapterId: "ending",
            id: "end_01",
            backgroundGradient: "linear-gradient(to bottom, #3d6b35, #2a4a24)",
            backgroundRightImage: "assets/8_ending/dance.png",
            text: "Love isn't just one language.\n\nIt's learning to speak each other's dialects.\n\nAnd choosing, again and again, to care enough to understand.",
            textBoxType: "notification",
            textBoxPosition: { x: 0.25, y: 0.28 },
            widthRatio: 0.45,
            textBoxAnchor: "top"
        },
        {
            chapterId: "ending",
            id: "end_02",
            backgroundGradient: "linear-gradient(to bottom, #3d6b35, #2a4a24)",
            backgroundRightImage: "assets/8_ending/dance.png",
            text: "",
            textBoxType: "notification",
            textBoxPosition: { x: 0.5, y: 0.5 },
            widthRatio: 0.6,
            isChapterTitle: true,
            chapterTitle: { line1: "THE", line2: "END" }
        }
    ]
};

// Chapter order (defines play sequence)
const CHAPTER_ORDER = [
    "pre_opener",
    "opener",
    "chapter1",
    "chapter2",
    "chapter3",
    "chapter4",
    "chapter5",
    "chapter6",
    "epilogue",
    "ending"
];
