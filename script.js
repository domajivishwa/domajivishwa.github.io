document.addEventListener('DOMContentLoaded', () => {

    const artData = [
        {
            id: 1,
            image: 'images/art-1.jpg',
            source: 'images/art-1-source.jpg',
            prompt: 'A surrealist painting of a majestic clockwork whale swimming through a nebula of vibrant colors. Gears and cogs are visible beneath its translucent skin, and smaller planet-like fish orbit around it. The lighting is ethereal, casting long shadows and highlighting the metallic textures. This piece explores the intersection of nature and machine, symbolizing the universe as a grand, intricate mechanism.'
        },
        {
            id: 2,
            image: 'images/art-2.jpg',
            source: 'images/art-2-source.jpg',
            prompt: 'A cyberpunk cityscape at night, drenched in neon rain. Reflections shimmer on the wet streets, showing towering holographic advertisements. A lone figure in a trench coat stands under a glowing umbrella, looking up at the sprawling metropolis. The mood is melancholic yet awe-inspiring, capturing the loneliness within a technologically advanced, overpopulated world. The color palette is dominated by electric blues, purples, and pinks.'
        },
        {
            id: 3,
            image: 'images/art-3.jpg',
            source: 'images/art-3-source.jpg',
            prompt: 'An ancient, overgrown library hidden within a giant tree. Sunbeams filter through the canopy, illuminating dust particles floating in the air. Books with glowing runes line shelves that spiral up the inside of the trunk. A wise, elderly elf is seen carefully tending to the magical flora that intertwines with the books. This artwork represents the timeless connection between knowledge and nature, suggesting wisdom is a living, growing entity.'
        },
        {
            id: 4,
            image: 'images/art-4.jpg',
            source: 'images/art-4-source.jpg',
            prompt: 'A portrait of a futuristic geisha, her traditional kimono replaced with circuits and fiber optics that glow softly. Her face is serene, but one eye is a complex bionic lens, hinting at a deeper story. Cherry blossom petals, made of light, float around her. The piece is a commentary on how tradition adapts and merges with modernity, questioning what it means to be human in an age of technological augmentation. The background is a simple, dark gradient to emphasize the subject.'
        },
        {
            id: 5,
            image: 'images/art-5.jpg',
            source: 'images/art-5-source.jpg',
            prompt: 'A desolate alien landscape with two suns setting on the horizon, casting a crimson and amber glow. Crystalline structures jut out from the sandy ground, and strange, bioluminescent fungi provide a soft, cool light. A crashed spaceship lies half-buried in the sand, telling a story of exploration and survival. The vastness of the scene evokes a sense of both wonder and isolation, highlighting the beauty and danger of the unknown cosmos.'
        },
        {
            id: 6,
            image: 'images/art-6.jpg',
            source: 'images/art-6-source.jpg',
            prompt: 'An abstract representation of a jazz quartet. Bold, sweeping lines and explosive shapes of color capture the chaotic energy and improvisation of the music. Each instrument is represented by a different color scheme and form—a golden spiral for the saxophone, deep blue cubes for the bass, and sharp red triangles for the drums. The piece is not about realistic depiction but about translating the auditory experience of jazz into a dynamic visual language.'
        },
        {
            id: 7,
            image: 'images/art-7.jpg',
            source: 'images/art-7-source.jpg',
            prompt: 'A fantasy scene of a floating island held aloft by giant, luminous crystals. A magnificent waterfall cascades from its edge into the clouds below. At the top of the island sits a serene, white-marbled temple, its architecture a blend of Grecian and Elven styles. This work aims to inspire a sense of peace and magic, a sanctuary far removed from the troubles of the world below. The color palette is bright and airy, with soft pastels dominating the sky.'
        },
        {
            id: 8,
            image: 'images/art-8.jpg',
            source: 'images/art-8-source.jpg',
            prompt: 'A close-up shot of a robotic hummingbird, its metallic feathers iridescent in the sunlight. It hovers over a flower made of glass and glowing filaments. The detail is hyper-realistic, showing tiny screws, wires, and the subtle wear on its metallic body. The image explores the delicate balance between the artificial and the natural, questioning whether technology can truly replicate the intricate beauty of life. The background is softly blurred to keep focus on the interaction.'
        },
        {
            id: 9,
            image: 'images/art-9.jpg',
            source: 'images/art-9-source.jpg',
            prompt: 'A noir-style detective office in a rain-swept city. Light from the window blinds cuts across the room, illuminating smoke curling up from a cigarette. The detective, a grizzled man with a tired expression, looks over a case file. The room is filled with details: a half-empty bottle of whiskey, old case photos pinned to a board, and the silhouette of the city outside. The piece captures a mood of mystery, weariness, and quiet determination, using a high-contrast, almost black-and-white style.'
        },
        {
            id: 10,
            image: 'images/art-10.jpg',
            source: 'images/art-10-source.jpg',
            prompt: 'An enchanted forest where the trees have glowing, translucent bark, revealing the flow of magical energy within. The forest floor is covered in moss that emits a soft, blue light, and whimsical creatures peek from behind the trees. A young adventurer with a lantern stands at a crossroads, looking deeper into the mystical woods. This image is about the allure of the unknown and the beginning of a magical journey, filled with both enchantment and potential peril.'
        },
        {
            id: 11,
            image: 'images/art-11.jpg',
            source: 'images/art-11-source.jpg',
            prompt: 'A bustling spice market in a fantastical desert city. The architecture is inspired by Middle Eastern and Moroccan design, with intricate archways and colorful mosaics. Merchants in vibrant robes sell exotic goods from overflowing stalls—glowing potions, rare herbs, and enchanted artifacts. The air is thick with the implied scent of spices and magic. The artwork is a feast for the senses, intended to transport the viewer to a world of adventure, trade, and hidden secrets.'
        },
        {
            id: 12,
            image: 'images/art-12.jpg',
            source: 'images/art-12-source.jpg',
            prompt: 'A powerful storm elemental, a being made of swirling clouds, wind, and lightning, raging over an ocean. Its form is vaguely humanoid, with crackling lightning for eyes. It raises its arms, summoning a colossal wave that threatens a tiny, distant ship. This piece is a pure expression of nature’s raw power and fury, depicting a force that is both beautiful and terrifying. The color palette is dark and dramatic, with flashes of brilliant white and electric blue against a stormy grey sea.'
        },
        {
            id: 13,
            image: 'images/art-13.jpg',
            source: 'images/art-13-source.jpg',
            prompt: 'A tranquil Zen garden on Mars. The iconic red sand is raked into perfect, swirling patterns around dark, monolithic stones. In the center, a single, bio-engineered cherry blossom tree thrives under a protective dome. The Earth is visible as a small blue star in the pinkish sky. This artwork is a contemplation on humanity\'s future and our innate desire to carry beauty and tranquility with us, even to the most inhospitable of places. It symbolizes hope and adaptation.'
        },
        {
            id: 14,
            image: 'images/art-14.jpg',
            source: 'images/art-14-source.jpg',
            prompt: 'A steampunk inventor in her workshop, surrounded by half-finished contraptions of brass and copper. She is putting the finishing touches on a mechanical songbird, her face lit by the glow of a magnifying lens attached to her goggles. The room is cluttered but organized, filled with blueprints, tools, and jars of strange components. The piece celebrates creativity, precision, and the passion of invention, set in a romanticized, steam-powered alternate history.'
        },
        {
            id: 15,
            image: 'images/art-15.jpg',
            source: 'images/art-15-source.jpg',
            prompt: 'A colossal, ancient golem, covered in moss and vines, sits sleeping in the middle of a dense jungle. It has been dormant for centuries, becoming part of the landscape itself. A small village has been built on and around its massive stone body, its inhabitants living in harmony with the gentle giant. This image explores themes of symbiosis, peace, and the idea that even great power can become a foundation for community and life when at rest.'
        },
        {
            id: 16,
            image: 'images/art-16.jpg',
            source: 'images/art-16-source.jpg',
            prompt: 'A ghost-like figure, translucent and glowing, playing a violin in a deserted, moonlit ballroom. The music seems to manifest physically, as shimmering notes drift through the air and cause the decaying curtains to sway gently. The mood is one of beautiful sorrow and timelessness, a memory replaying itself in an endless loop. The piece uses a limited color palette of blues, whites, and silvers to create a cold, ethereal atmosphere that feels both haunting and poignant.'
        }
    ];

    const galleryContainer = document.getElementById('gallery-container');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxDownload = document.getElementById('lightbox-download');
    const lightboxCopyBtn = document.getElementById('lightbox-copy');
    const closeBtn = document.querySelector('.close-btn');

    let itemsToShow = 12;
    const itemsPerLoad = 4;

    const createArtCard = (artItem) => {
        const escapedPrompt = artItem.prompt.replace(/"/g, '&quot;');
        return `
            <div class="art-card" data-id="${artItem.id}">
                <img src="${artItem.image}" alt="Artwork titled ${artItem.prompt.substring(0, 30)}...">
                <div class="card-content">
                    <div class="card-buttons">
                        <a href="${artItem.source}" class="download-btn" download>Download</a>
                        <a href="https://wa.me/c/917249007979" class="whatsapp-btn" target="_blank" rel="noopener noreferrer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/></svg>
                            <span>WhatsApp</span>
                        </a>
                        <button class="copy-caption-btn" data-caption="${escapedPrompt}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/><path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/></svg>
                            <span>Copy</span>
                        </button>
                    </div>
                    <div class="caption-box">
                        <p>${artItem.prompt}</p>
                    </div>
                </div>
            </div>
        `;
    };

    const renderGallery = () => {
        const artToShow = artData.slice(0, itemsToShow);
        galleryContainer.innerHTML = artToShow.map(createArtCard).join('');
        
        if (itemsToShow >= artData.length) {
            loadMoreBtn.classList.add('hidden');
        } else {
            loadMoreBtn.classList.remove('hidden');
        }
    };

    // MODIFIED: Simplified this function to be more reliable
    const openLightbox = (id) => {
        const artItem = artData.find(item => item.id == id);
        if (artItem) {
            lightboxImg.src = artItem.image;
            lightboxCaption.textContent = artItem.prompt;
            lightboxDownload.href = artItem.source;
            lightboxCopyBtn.dataset.caption = artItem.prompt; // Set data for the copy button
            lightbox.classList.add('active');
        }
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
    };

    const copyTextToClipboard = (text, buttonElement) => {
        navigator.clipboard.writeText(text).then(() => {
            const buttonSpan = buttonElement.querySelector('span');
            if (buttonSpan) buttonSpan.textContent = 'Copied!';
            buttonElement.classList.add('copied');

            setTimeout(() => {
                if (buttonSpan) buttonSpan.textContent = 'Copy';
                buttonElement.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    };

    // --- Event Listeners ---
    loadMoreBtn.addEventListener('click', () => {
        itemsToShow += itemsPerLoad;
        renderGallery();
    });

    // MODIFIED: This is a more robust way to open the lightbox
    galleryContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.art-card');
        // Make sure the click is on the card but not on a button/link
        if (card && !e.target.closest('a') && !e.target.closest('button')) {
            openLightbox(card.dataset.id);
        }
    });

    closeBtn.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // MODIFIED: A single listener for all copy buttons
    document.body.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('.copy-caption-btn');
        if (copyBtn) {
            const textToCopy = copyBtn.dataset.caption;
            if (textToCopy) {
                copyTextToClipboard(textToCopy, copyBtn);
            }
        }
    });

    renderGallery();
});