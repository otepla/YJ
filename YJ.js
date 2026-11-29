 const bibleVerses = {

            angry: [
                {
                    text: "Be ye angry, and sin not: let not the sun go down upon your wrath:",
                    reference: "Ephesians 4:26"
                },
                {
                    text: "A soft answer turneth away wrath: but grievous words stir up anger.",
                    reference: "Proverbs 15:1"
                },
                {
                    text: "He that is slow to anger is better than the mighty; and he that ruleth his spirit than he that taketh a city.",
                    reference: "Proverbs 16:32"
                },
                {
                    text: "Wherefore, my beloved brethren, let every man be swift to hear, slow to speak, slow to wrath:",
                    reference: "James 1:19"
                },
                {
                    text: "Cease from anger, and forsake wrath: fret not thyself in any wise to do evil.",
                    reference: "Psalm 37:8"
                }
            ],

            happy: [
                {
                    text: "Rejoice in the Lord alway: and again I say, Rejoice.",
                    reference: "Philippians 4:4"
                },
                {
                    text: "A merry heart doeth good like a medicine: but a broken spirit drieth the bones.",
                    reference: "Proverbs 17:22"
                },
                {
                    text: "This is the day which the LORD hath made; we will rejoice and be glad in it.",
                    reference: "Psalm 118:24"
                },
                {
                    text: "The joy of the LORD is your strength.",
                    reference: "Nehemiah 8:10"
                },
                {
                    text: "Thou wilt shew me the path of life: in thy presence is fulness of joy; at thy right hand there are pleasures for evermore.",
                    reference: "Psalm 16:11"
                }
            ],

            sad: [
                {
                    text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.",
                    reference: "Psalm 34:18"
                },
                {
                    text: "Blessed are they that mourn: for they shall be comforted.",
                    reference: "Matthew 5:4"
                },
                {
                    text: "Casting all your care upon him; for he careth for you.",
                    reference: "1 Peter 5:7"
                },
                {
                    text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.",
                    reference: "Matthew 11:28"
                },
                {
                    text: "Weeping may endure for a night, but joy cometh in the morning.",
                    reference: "Psalm 30:5"
                }
            ],

            thankful: [
                {
                    text: "O give thanks unto the LORD; for he is good: for his mercy endureth for ever.",
                    reference: "Psalm 107:1"
                },
                {
                    text: "In every thing give thanks: for this is the will of God in Christ Jesus concerning you.",
                    reference: "1 Thessalonians 5:18"
                },
                {
                    text: "Giving thanks always for all things unto God and the Father in the name of our Lord Jesus Christ;",
                    reference: "Ephesians 5:20"
                },
                {
                    text: "Bless the LORD, O my soul: and all that is within me, bless his holy name.",
                    reference: "Psalm 103:1"
                },
                {
                    text: "Enter into his gates with thanksgiving, and into his courts with praise: be thankful unto him, and bless his name.",
                    reference: "Psalm 100:4"
                }
            ]

        };

        // Store the currently selected emotion
        let currentEmotion = "";

        // Store the last verse shown for each emotion
        const lastVerseIndex = {
            angry: -1,
            happy: -1,
            sad: -1,
            thankful: -1
        };

        // Get HTML elements
        const emotionButtons =
            document.querySelectorAll(".emotion-btn");

        const emotionTitle =
            document.getElementById("emotionTitle");

        const verseText =
            document.getElementById("verseText");

        const verseReference =
            document.getElementById("verseReference");

        const anotherBtn =
            document.getElementById("anotherBtn");

        const copyBtn =
            document.getElementById("copyBtn");

        const message =
            document.getElementById("message");


        // Generate a random Bible verse
        function generateVerse(emotion) {

            const verses = bibleVerses[emotion];

            let randomIndex;

            // Avoid repeating the previous verse
            do {
                randomIndex = Math.floor(
                    Math.random() * verses.length
                );
            } while (
                randomIndex === lastVerseIndex[emotion]
            );

            // Save the selected verse index
            lastVerseIndex[emotion] = randomIndex;

            // Get the selected verse
            const selectedVerse = verses[randomIndex];

            // Display the verse
            verseText.textContent = selectedVerse.text;

            verseReference.textContent =
                selectedVerse.reference;

            // Update the heading
            const titles = {
                angry: "A Verse for Your Anger",
                happy: "A Verse for Your Happiness",
                sad: "A Verse for Your Sadness",
                thankful: "A Verse for Your Gratitude"
            };

            emotionTitle.textContent = titles[emotion];

            // Show the action buttons
            anotherBtn.hidden = false;
            copyBtn.hidden = false;

            // Clear previous messages
            message.textContent = "";

        }


        // Handle emotion button clicks
        emotionButtons.forEach(function(button) {

            button.addEventListener("click", function() {

                // Get the chosen emotion
                currentEmotion = button.dataset.emotion;

                // Remove active class from all buttons
                emotionButtons.forEach(function(btn) {
                    btn.classList.remove("active");
                });

                // Highlight selected emotion
                button.classList.add("active");

                // Generate a random verse
                generateVerse(currentEmotion);

            });

        });


        // Generate another verse
        anotherBtn.addEventListener("click", function() {

            if (currentEmotion !== "") {
                generateVerse(currentEmotion);
            }

        });


        // Copy the displayed verse
        copyBtn.addEventListener("click", async function() {

            const verse = verseText.textContent +
                "\n" + verseReference.textContent;

            try {

                await navigator.clipboard.writeText(verse);

                message.textContent = "Verse copied successfully!";

            } catch (error) {

                // Fallback for browsers without clipboard access
                const textArea = document.createElement("textarea");

                textArea.value = verse;

                document.body.appendChild(textArea);

                textArea.select();

                const copied = document.execCommand("copy");

                textArea.remove();

                message.textContent = copied
                    ? "Verse copied successfully!"
                    : "Please select and copy the verse manually.";

            }

        });