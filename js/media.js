// media.js
document.addEventListener('DOMContentLoaded', function() {
    // Аудио элементы
    const audioPlayer = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progress = document.getElementById('progress');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const volumeSlider = document.getElementById('volume');
    const volumeValue = document.getElementById('volumeValue');
    const volumeIcon = document.getElementById('volumeIcon');
    const playlist = document.getElementById('playlist');
    
    // Данные треков с существующими изображениями
    const tracks = [
        {
            id: 1,
            title: '3 Nights',
            artist: 'Dominic Fike',
            album: 'What Could Possibly Go Wrong',
            year: '2020',
            cover: 'img/tracks/dominic-fike-3nights.jpg',
            audio: 'audio/3nights.mp3',
            duration: '3:45',
            links: {
                youtube: 'https://www.youtube.com/watch?v=dv13gl0a-FA',
                spotify: 'https://open.spotify.com/track/1vX35e4d5XqBPCBP4tOQnF',
                apple: 'https://music.apple.com/us/album/3-nights/1528433621?i=1528433622',
                vk: 'https://vk.com/audio-2000330695_456239055'
            }
        },
        {
            id: 2,
            title: 'pockets',
            artist: 'Easy Life',
            album: "life's a beach",
            year: '2021',
            cover: 'img/tracks/easy-life-pockets.jpg',
            audio: 'audio/pockets.mp3',
            duration: '3:12',
            links: {
                youtube: 'https://www.youtube.com/watch?v=oFRqYzmy7uA',
                spotify: 'https://open.spotify.com/track/35qDkD5XWnQyf4YdzZLy4B',
                apple: 'https://music.apple.com/us/album/pockets/1553374287?i=1553374293',
                vk: 'https://vk.com/audio-2000168258_456239076'
            }
        },
        {
            id: 3,
            title: "She Don't Dance",
            artist: 'Everyone You Know',
            album: "She Don't Dance",
            year: '2019',
            cover: 'img/tracks/everyone-you-know-shedontdance.jpg',
            audio: 'audio/shedontdance.mp3',
            duration: '3:25',
            links: {
                youtube: 'https://www.youtube.com/watch?v=9mFEKdHtpeo',
                spotify: 'https://open.spotify.com/track/5YuYqZ2cLq7jEMPGQe3z5m',
                apple: 'https://music.apple.com/us/album/she-dont-dance/1471351283?i=1471351653',
                vk: 'https://vk.com/audio-2000402383_456239082'
            }
        },
        {
            id: 4,
            title: 'Legend',
            artist: 'The Score',
            album: 'Atlas',
            year: '2017',
            cover: 'img/tracks/the-score-legend.jpg',
            audio: 'audio/legend.mp3',
            duration: '3:10',
            links: {
                youtube: 'https://www.youtube.com/watch?v=7F37r50VUTQ',
                spotify: 'https://open.spotify.com/track/3SWqGa1J0M7hSBUDM0KePD',
                apple: 'https://music.apple.com/us/album/legend/1199537553?i=1199537558',
                vk: 'https://vk.com/audio-2000230358_456239063'
            }
        },
        {
            id: 5,
            title: 'Let You Down',
            artist: 'NF',
            album: 'Perception',
            year: '2017',
            cover: 'img/tracks/nf-letyoudown.jpg',
            audio: 'audio/letyoudown.mp3',
            duration: '3:45',
            links: {
                youtube: 'https://www.youtube.com/watch?v=0e3GPea1Tyg',
                spotify: 'https://open.spotify.com/track/52okn5MNA47tk87PeZJLEL',
                apple: 'https://music.apple.com/us/album/let-you-down/1274813567?i=1274813914',
                vk: 'https://vk.com/audio-2000276869_456239068'
            }
        }
    ];
    
    let currentTrackIndex = 0;
    let isPlaying = false;
    
    // Инициализация плеера
    function initPlayer() {
        // Загружаем первый трек
        loadTrack(currentTrackIndex);
        
        // Создаем плейлист
        createPlaylist();
        
        // Обновляем время трека
        audioPlayer.addEventListener('loadedmetadata', function() {
            totalTimeEl.textContent = formatTime(audioPlayer.duration);
        });
        
        // Обновляем прогресс
        audioPlayer.addEventListener('timeupdate', updateProgress);
        
        // Трек закончился
        audioPlayer.addEventListener('ended', nextTrack);
    }
    
    // Форматирование времени
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    // Загрузка трека
    function loadTrack(index) {
        const track = tracks[index];
        
        // Обновляем аудио источник
        audioPlayer.src = track.audio;
        
        // Обновляем интерфейс
        document.getElementById('currentTrackTitle').textContent = track.title;
        document.getElementById('currentTrackArtist').textContent = track.artist;
        document.getElementById('currentTrackAlbum').textContent = track.album;
        document.getElementById('currentTrackYear').textContent = track.year;
        
        // Загружаем обложку
        const coverImg = document.getElementById('currentTrackCover');
        const tempImg = new Image();
        
        tempImg.onload = function() {
            coverImg.src = track.cover;
        };
        
        tempImg.onerror = function() {
            // Если обложки нет, используем fallback
            coverImg.src = 'img/article.jpg';
        };
        
        tempImg.src = track.cover;
        
        // Обновляем активный трек в плейлисте
        updateActiveTrack();
    }
    
    // Создание плейлиста
    function createPlaylist() {
        playlist.innerHTML = '';
        
        tracks.forEach((track, index) => {
            const trackElement = document.createElement('div');
            trackElement.className = `track-item ${index === currentTrackIndex ? 'active' : ''}`;
            trackElement.setAttribute('data-index', index);
            
            trackElement.innerHTML = `
                <span class="track-number">${index + 1}</span>
                <button class="track-play-btn" data-index="${index}">
                    <i class="fas fa-play"></i>
                </button>
                <div class="track-info-small">
                    <h4>${track.title}</h4>
                    <p>${track.artist}</p>
                </div>
                <span class="track-duration">${track.duration}</span>
            `;
            
            // Клик по треку
            trackElement.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                if (index !== currentTrackIndex) {
                    currentTrackIndex = index;
                    loadTrack(currentTrackIndex);
                }
                playTrack();
            });
            
            // Клик по кнопке воспроизведения
            const playBtn = trackElement.querySelector('.track-play-btn');
            playBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const index = parseInt(this.getAttribute('data-index'));
                if (index !== currentTrackIndex) {
                    currentTrackIndex = index;
                    loadTrack(currentTrackIndex);
                }
                playTrack();
            });
            
            playlist.appendChild(trackElement);
        });
    }
    
    // Обновление активного трека
    function updateActiveTrack() {
        document.querySelectorAll('.track-item').forEach((item, index) => {
            if (index === currentTrackIndex) {
                item.classList.add('active');
                item.querySelector('.track-play-btn').innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                item.classList.remove('active');
                item.querySelector('.track-play-btn').innerHTML = '<i class="fas fa-play"></i>';
            }
        });
    }
    
    // Воспроизведение/пауза
    function playPause() {
        if (isPlaying) {
            pauseTrack();
        } else {
            playTrack();
        }
    }
    
    function playTrack() {
        audioPlayer.play();
        isPlaying = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        
        // Обновляем кнопки в плейлисте
        document.querySelectorAll('.track-item').forEach((item, index) => {
            if (index === currentTrackIndex) {
                item.querySelector('.track-play-btn').innerHTML = '<i class="fas fa-pause"></i>';
            }
        });
    }
    
    function pauseTrack() {
        audioPlayer.pause();
        isPlaying = false;
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        
        // Обновляем кнопки в плейлисте
        document.querySelectorAll('.track-item').forEach((item, index) => {
            if (index === currentTrackIndex) {
                item.querySelector('.track-play-btn').innerHTML = '<i class="fas fa-play"></i>';
            }
        });
    }
    
    // Следующий трек
    function nextTrack() {
        currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            playTrack();
        }
    }
    
    // Предыдущий трек
    function prevTrack() {
        currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
        loadTrack(currentTrackIndex);
        if (isPlaying) {
            playTrack();
        }
    }
    
    // Обновление прогресса
    function updateProgress() {
        const currentTime = audioPlayer.currentTime;
        const duration = audioPlayer.duration;
        
        if (duration) {
            const progressPercent = (currentTime / duration) * 100;
            progress.style.width = `${progressPercent}%`;
            currentTimeEl.textContent = formatTime(currentTime);
        }
    }
    
    // Клик по прогресс-бару
    progress.parentElement.addEventListener('click', function(e) {
        const progressBar = this;
        const clickPosition = e.offsetX;
        const progressBarWidth = progressBar.clientWidth;
        const duration = audioPlayer.duration;
        
        if (duration) {
            const seekTime = (clickPosition / progressBarWidth) * duration;
            audioPlayer.currentTime = seekTime;
        }
    });
    
    // Громкость
    volumeSlider.addEventListener('input', function() {
        const volume = this.value / 100;
        audioPlayer.volume = volume;
        volumeValue.textContent = `${this.value}%`;
        
        // Обновляем иконку
        if (volume === 0) {
            volumeIcon.className = 'fas fa-volume-mute';
        } else if (volume < 0.5) {
            volumeIcon.className = 'fas fa-volume-down';
        } else {
            volumeIcon.className = 'fas fa-volume-up';
        }
    });
    
    // Кнопка громкости (mute/unmute)
    volumeIcon.addEventListener('click', function() {
        if (audioPlayer.volume > 0) {
            audioPlayer.volume = 0;
            volumeSlider.value = 0;
            volumeValue.textContent = '0%';
            volumeIcon.className = 'fas fa-volume-mute';
        } else {
            audioPlayer.volume = 0.7;
            volumeSlider.value = 70;
            volumeValue.textContent = '70%';
            volumeIcon.className = 'fas fa-volume-up';
        }
    });
    
    // Инициализация
    initPlayer();
    
    // События кнопок
    playBtn.addEventListener('click', playPause);
    prevBtn.addEventListener('click', prevTrack);
    nextBtn.addEventListener('click', nextTrack);
    
    // Горячие клавиши
    document.addEventListener('keydown', function(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            playPause();
        } else if (e.code === 'ArrowRight') {
            nextTrack();
        } else if (e.code === 'ArrowLeft') {
            prevTrack();
        } else if (e.code === 'ArrowUp') {
            const newVolume = Math.min(100, volumeSlider.valueAsNumber + 10);
            volumeSlider.value = newVolume;
            volumeSlider.dispatchEvent(new Event('input'));
        } else if (e.code === 'ArrowDown') {
            const newVolume = Math.max(0, volumeSlider.valueAsNumber - 10);
            volumeSlider.value = newVolume;
            volumeSlider.dispatchEvent(new Event('input'));
        }
    });
});