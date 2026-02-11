// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Data Handling - Centralized Video Data
// In a real app this would come from an API or database.
// Since we are not using Node.js, we will store it here for easy editing.

const videoData = [
    {
        id: '1',
        title: 'Introduction to Organic Chemistry - Part 01',
        thumbnail: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?q=80&w=1000&auto=format&fit=crop',
        category: 'Organic',
        duration: '12:30',
        date: '2024-02-10',
        description: 'Learn the basics of organic compounds and their structures in this comprehensive intro.',
        youtubeId: 'dQw4w9WgXcQ' // Example ID
    },
    {
        id: '2',
        title: 'Thermodynamics Advanced Discussion',
        thumbnail: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?q=80&w=1000&auto=format&fit=crop',
        category: 'Physical',
        duration: '45:10',
        date: '2024-02-05',
        description: 'Deep dive into entropy and enthalpy changes in chemical reactions.',
        youtubeId: 'dQw4w9WgXcQ'
    },
    {
        id: '3',
        title: 'Periodic Table Trends Explained',
        thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop',
        category: 'Inorganic',
        duration: '30:00',
        date: '2024-01-20',
        description: 'Master the trends of the periodic table with easy to remember tricks.',
        youtubeId: 'dQw4w9WgXcQ'
    },
    {
        id: '4',
        title: 'Chemical Bonding Fundamentals',
        thumbnail: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop',
        category: 'General',
        duration: '25:15',
        date: '2024-01-15',
        description: 'Understanding ionic, covalent, and metallic bonds.',
        youtubeId: 'dQw4w9WgXcQ'
    },
    {
        id: '5',
        title: 'Electrochemistry Explained',
        thumbnail: 'https://images.unsplash.com/photo-1581093458791-9f302e6d8a6b?q=80&w=1000&auto=format&fit=crop',
        category: 'Physical',
        duration: '40:20',
        date: '2024-01-05',
        description: 'Redox reactions, galvanic cells and electrolysis.',
        youtubeId: 'dQw4w9WgXcQ'
    }
];

// Function to render videos on the videos.html page
function renderVideoGrid(videos, containerId = 'video-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = videos.map(video => `
        <div class="group relative bg-brand-surface rounded-2xl overflow-hidden border border-white/5 hover:border-brand-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-primary/10 fade-in-up">
            <div class="aspect-video bg-gray-800 relative overflow-hidden cursor-pointer" onclick="openVideoModal('${video.youtubeId}', '${video.title}')">
                <img src="${video.thumbnail}" alt="${video.title}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div class="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                        <i class="ph-fill ph-play text-white text-2xl"></i>
                    </div>
                </div>
                <span class="absolute bottom-3 right-3 bg-black/80 px-2 py-1 rounded text-xs text-white font-medium">${video.duration}</span>
            </div>
            <div class="p-5">
                <div class="flex gap-2 mb-3">
                        <span class="px-2 py-1 rounded-md bg-brand-primary/10 text-brand-primary text-xs font-semibold uppercase tracking-wider">${video.category}</span>
                </div>
                <h3 class="text-xl font-bold mb-2 group-hover:text-brand-primary transition-colors line-clamp-2 cursor-pointer" onclick="openVideoModal('${video.youtubeId}')">${video.title}</h3>
                    <p class="text-gray-400 text-sm mb-4 line-clamp-2">${video.description}</p>
                    
                    <div class="flex items-center justify-between border-t border-white/5 pt-4">
                    <span class="text-xs text-gray-500">${video.date}</span>
                    <button onclick="openVideoModal('${video.youtubeId}', '${video.title}')" class="text-brand-primary hover:text-white transition-colors text-sm font-medium">Watch Now</button>
                    </div>
            </div>
        </div>
    `).join('');
}

// Modal Logic
// Create modal overlay dynamically
const modalHtml = `
<div id="video-modal" class="fixed inset-0 z-[100] hidden">
    <div class="absolute inset-0 bg-black/90 backdrop-blur-sm" onclick="closeVideoModal()"></div>
    <div class="absolute inset-0 flex items-center justify-center p-4">
        <div class="bg-brand-surface w-full max-w-4xl rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative">
            <div class="p-4 flex justify-between items-center border-b border-white/10 bg-black/20">
                <h3 id="modal-title" class="text-lg font-bold text-white truncate pr-4">Video Player</h3>
                <button onclick="closeVideoModal()" class="w-8 h-8 rounded-full bg-white/10 hover:bg-red-500/20 hover:text-red-500 flex items-center justify-center transition-colors">
                    <i class="ph-bold ph-x"></i>
                </button>
            </div>
            <div class="aspect-video bg-black relative">
                <iframe id="youtube-player" class="w-full h-full" src="" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
            </div>
        </div>
    </div>
</div>
`;

// Inject modal into DOM
document.body.insertAdjacentHTML('beforeend', modalHtml);

const videoModal = document.getElementById('video-modal');
const youtubePlayer = document.getElementById('youtube-player');
const modalTitle = document.getElementById('modal-title');

window.openVideoModal = function (videoId, title) {
    if (videoModal && youtubePlayer) {
        // Embed URL logic
        // Ensuring we use 'embed' format
        const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        youtubePlayer.src = embedUrl;
        if (title) modalTitle.innerText = title;

        videoModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

window.closeVideoModal = function () {
    if (videoModal && youtubePlayer) {
        youtubePlayer.src = ''; // Stop video
        videoModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}


// Initialize Grid if on videos page
if (document.getElementById('video-grid')) {
    renderVideoGrid(videoData);
}
