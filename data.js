// Mock Data Structure for Gamestival Tournament Platform
// This file contains realistic data that can be easily integrated with your Laravel backend

const gamestivalData = {
    // Tournament Data
    tournaments: [
        {
            id: 1,
            name: "VALORANT World Championship 2024",
            game: "VALORANT",
            gameIcon: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=60&h=60&fit=crop&crop=center",
            status: "live",
            prizePool: 500000,
            participants: 128,
            currentStage: "Quarter Finals",
            progress: 75,
            startDate: "2024-11-15T10:00:00Z",
            endDate: "2024-11-25T18:00:00Z",
            description: "The ultimate VALORANT competition featuring the world's best teams",
            rules: "Best of 5, Double Elimination",
            featured: true,
            viewers: 125000,
            brackets: {
                quarterFinals: [
                    { team1: "Team Liquid", team2: "Fnatic", score1: 2, score2: 1, status: "live" },
                    { team1: "Sentinels", team2: "LOUD", score1: 1, score2: 2, status: "completed" },
                    { team1: "DRX", team2: "NAVI", score1: 0, score2: 0, status: "upcoming" },
                    { team1: "NRG", team2: "Paper Rex", score1: 0, score2: 0, status: "upcoming" }
                ]
            }
        },
        {
            id: 2,
            name: "League of Legends Spring Split Finals",
            game: "League of Legends",
            gameIcon: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=60&h=60&fit=crop&crop=center",
            status: "upcoming",
            prizePool: 250000,
            participants: 64,
            currentStage: "Registration Open",
            progress: 0,
            startDate: "2024-12-02T14:00:00Z",
            endDate: "2024-12-15T20:00:00Z",
            description: "Spring Split championship with the best LoL teams",
            rules: "Best of 3, Swiss Format + Playoffs",
            featured: false,
            registrationOpen: true
        },
        {
            id: 3,
            name: "Counter-Strike 2 Major Championship",
            game: "CS2",
            gameIcon: "https://images.unsplash.com/photo-1589739900243-493d96e8bead?w=60&h=60&fit=crop&crop=center",
            status: "live",
            prizePool: 1000000,
            participants: 32,
            currentStage: "Grand Finals",
            progress: 95,
            startDate: "2024-11-10T12:00:00Z",
            endDate: "2024-11-19T22:00:00Z",
            description: "The biggest CS2 tournament of the year",
            rules: "Best of 3, Single Elimination Finals",
            featured: false,
            viewers: 89000
        },
        {
            id: 4,
            name: "Apex Legends Global Series",
            game: "Apex Legends",
            gameIcon: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=60&h=60&fit=crop&crop=center",
            status: "upcoming",
            prizePool: 300000,
            participants: 60,
            currentStage: "Registration Ends Soon",
            progress: 15,
            startDate: "2024-12-20T16:00:00Z",
            endDate: "2024-12-30T19:00:00Z",
            description: "Battle royale championship with top-tier teams",
            rules: "Points System, Multiple Rounds",
            featured: false
        }
    ],

    // Live Matches Data
    liveMatches: [
        {
            id: 1,
            game: "VALORANT",
            tournamentId: 1,
            tournamentName: "World Championship 2024",
            team1: {
                name: "Team Liquid",
                logo: "https://images.unsplash.com/photo-1611916656173-875e20b99633?w=50&h=50&fit=crop&crop=center",
                country: "USA",
                players: ["ScreaM", "Nivera", "Jamppi", "soulcas", "dimasick"]
            },
            team2: {
                name: "Fnatic",
                logo: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=50&h=50&fit=crop&crop=center",
                country: "UK",
                players: ["Boaster", "Derke", "Chronicle", "Leo", "Alfajer"]
            },
            score1: 2,
            score2: 1,
            currentMap: "Ascent",
            round: "24",
            status: "live",
            viewers: 45231,
            stream: {
                platform: "Twitch",
                url: "https://twitch.tv/valorant",
                quality: "1080p"
            }
        },
        {
            id: 2,
            game: "League of Legends",
            tournamentId: 2,
            tournamentName: "Spring Split Finals",
            team1: {
                name: "T1",
                logo: "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=50&h=50&fit=crop&crop=center",
                country: "KR",
                players: ["Faker", "Zeus", "Oner", "Gumayusi", "Keria"]
            },
            team2: {
                name: "G2 Esports",
                logo: "https://images.unsplash.com/photo-1606235842764-11b2c7c9e433?w=50&h=50&fit=crop&crop=center",
                country: "DE",
                players: ["Caps", "BrokenBlade", "Yike", "Hans sama", "Mikyx"]
            },
            score1: 1,
            score2: 0,
            currentGame: "Game 2",
            gameTime: "25:43",
            status: "live",
            viewers: 89432,
            stream: {
                platform: "YouTube",
                url: "https://youtube.com/riotgames",
                quality: "4K"
            }
        },
        {
            id: 3,
            game: "CS2",
            tournamentId: 3,
            tournamentName: "Major Championship",
            team1: {
                name: "NAVI",
                logo: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=50&h=50&fit=crop&crop=center",
                country: "UA",
                players: ["s1mple", "electronic", "Perfecto", "b1t", "sdy"]
            },
            team2: {
                name: "FaZe Clan",
                logo: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=50&h=50&fit=crop&crop=center",
                country: "EU",
                players: ["karrigan", "rain", "Twistzz", "broky", "ropz"]
            },
            score1: 0,
            score2: 0,
            currentMap: "Mirage",
            status: "upcoming",
            scheduledTime: "2024-11-19T20:30:00Z",
            viewers: 0,
            description: "Grand Final - Best of 5"
        }
    ],

    // Player Leaderboards
    leaderboards: {
        overall: [
            {
                rank: 1,
                playerId: "pg_x_2024",
                playerName: "ProGamer_X",
                avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=center",
                country: "🇺🇸",
                countryName: "USA",
                points: 2847,
                wins: 127,
                losses: 23,
                earnings: 45230,
                winRate: 84.7,
                mainGames: ["VALORANT", "CS2"],
                achievements: ["World Champion 2023", "MVP Spring 2024"],
                isChampion: true
            },
            {
                rank: 2,
                playerId: "skillmaster_kr",
                playerName: "SkillMaster",
                avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=40&h=40&fit=crop&crop=center",
                country: "🇰🇷",
                countryName: "South Korea",
                points: 2756,
                wins: 115,
                losses: 28,
                earnings: 38950,
                winRate: 80.4,
                mainGames: ["League of Legends", "VALORANT"],
                achievements: ["LCK Champion 2024", "MSI Winner 2024"]
            },
            {
                rank: 3,
                playerId: "elite_shooter",
                playerName: "EliteShooter",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=center",
                country: "🇸🇪",
                countryName: "Sweden",
                points: 2689,
                wins: 98,
                losses: 31,
                earnings: 32100,
                winRate: 76.0,
                mainGames: ["CS2", "VALORANT"],
                achievements: ["Major Winner 2024", "IEM Champion 2024"]
            },
            {
                rank: 4,
                playerId: "cyber_ninja_jp",
                playerName: "CyberNinja",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=center",
                country: "🇯🇵",
                countryName: "Japan",
                points: 2534,
                wins: 89,
                losses: 35,
                earnings: 28750,
                winRate: 71.8,
                mainGames: ["VALORANT", "Apex Legends"],
                achievements: ["VCT Pacific Winner 2024"]
            },
            {
                rank: 5,
                playerId: "thunderbolt_de",
                playerName: "ThunderBolt",
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=center",
                country: "🇩🇪",
                countryName: "Germany",
                points: 2467,
                wins: 82,
                losses: 41,
                earnings: 24890,
                winRate: 66.7,
                mainGames: ["League of Legends", "CS2"],
                achievements: ["LEC Champion 2024"]
            }
        ],
        valorant: [
            {
                rank: 1,
                playerId: "pg_x_2024",
                playerName: "ProGamer_X",
                avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=center",
                country: "🇺🇸",
                points: 1847,
                wins: 67,
                kdRatio: 1.34,
                adr: 178.5,
                earnings: 25230
            },
            {
                rank: 2,
                playerId: "cyber_ninja_jp",
                playerName: "CyberNinja",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=center",
                country: "🇯🇵",
                points: 1734,
                wins: 58,
                kdRatio: 1.28,
                adr: 165.2,
                earnings: 18750
            }
        ]
    },

    // Gaming Clubs
    clubs: [
        {
            id: 1,
            name: "Elite Esports",
            logo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=80&h=80&fit=crop&crop=center",
            level: 25,
            members: 2847,
            tournamentWins: 156,
            totalEarnings: 125000,
            winRate: 94.2,
            games: ["VALORANT", "CS2", "LOL"],
            description: "Professional esports organization competing at the highest level",
            founded: "2020-03-15",
            region: "North America",
            featured: true,
            achievements: [
                "VCT Champions 2023",
                "Major Winner CS2 2024",
                "LCS Spring Champions 2024"
            ],
            socialMedia: {
                twitter: "@EliteEsports",
                twitch: "eliteesports",
                youtube: "EliteEsportsOfficial"
            }
        },
        {
            id: 2,
            name: "Cyber Warriors",
            logo: "https://images.unsplash.com/photo-1611662100866-0345c324f399?w=80&h=80&fit=crop&crop=center",
            level: 22,
            members: 1945,
            tournamentWins: 89,
            totalEarnings: 87000,
            winRate: 87.3,
            games: ["APEX", "LOL"],
            description: "Rising stars in the competitive gaming scene",
            founded: "2021-07-20",
            region: "Europe",
            featured: false
        },
        {
            id: 3,
            name: "Phoenix Squad",
            logo: "https://images.unsplash.com/photo-1614632537197-38a17061c2bd?w=80&h=80&fit=crop&crop=center",
            level: 18,
            members: 756,
            tournamentWins: 45,
            totalEarnings: 34000,
            winRate: 78.1,
            games: ["VALORANT", "CS2"],
            description: "Tactical shooters specialists with incredible teamwork",
            founded: "2022-01-10",
            region: "Asia Pacific",
            featured: false
        }
    ],

    // Games Information
    games: [
        {
            id: "valorant",
            name: "VALORANT",
            developer: "Riot Games",
            genre: "Tactical FPS",
            releaseYear: 2020,
            description: "Tactical FPS with unique agent abilities",
            image: "https://images.unsplash.com/photo-1560419015-7c427e8ae5ba?w=300&h=200&fit=crop&crop=center",
            activeTournaments: 24,
            activePlayers: 15200,
            totalPrizePool: 850000,
            features: [
                "5v5 tactical gameplay",
                "Unique agent abilities",
                "Competitive ranking system",
                "Regular content updates"
            ],
            systemRequirements: {
                minimum: "4GB RAM, GTX 1050",
                recommended: "8GB RAM, GTX 1060"
            }
        },
        {
            id: "lol",
            name: "League of Legends",
            developer: "Riot Games",
            genre: "MOBA",
            releaseYear: 2009,
            description: "Strategic MOBA with endless possibilities",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=200&fit=crop&crop=center",
            activeTournaments: 18,
            activePlayers: 28700,
            totalPrizePool: 1200000,
            features: [
                "Strategic team-based gameplay",
                "150+ unique champions",
                "Ranked ladder system",
                "Worlds Championship"
            ]
        },
        {
            id: "cs2",
            name: "Counter-Strike 2",
            developer: "Valve",
            genre: "Tactical FPS",
            releaseYear: 2023,
            description: "Classic tactical shooter with modern updates",
            image: "https://images.unsplash.com/photo-1589739900243-493d96e8bead?w=300&h=200&fit=crop&crop=center",
            activeTournaments: 12,
            activePlayers: 19500,
            totalPrizePool: 1500000,
            features: [
                "Classic 5v5 tactical gameplay",
                "Source 2 engine",
                "Premier matchmaking",
                "Major championships"
            ]
        },
        {
            id: "apex",
            name: "Apex Legends",
            developer: "Respawn Entertainment",
            genre: "Battle Royale",
            releaseYear: 2019,
            description: "Battle royale with unique legends and abilities",
            image: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=300&h=200&fit=crop&crop=center",
            activeTournaments: 8,
            activePlayers: 11300,
            totalPrizePool: 400000,
            features: [
                "Squad-based battle royale",
                "Unique legend abilities",
                "Fast-paced gameplay",
                "Competitive ALGS circuit"
            ]
        }
    ],

    // Prize Information
    prizes: {
        totalMonthly: 5000000,
        weeklyTournaments: 50000,
        monthlyChampionships: 250000,
        annualWorldCup: 1000000,
        upcomingEvents: [
            {
                date: "2024-11-25",
                name: "VALORANT Weekly Cup",
                prizePool: 25000,
                description: "128 teams competing for the crown"
            },
            {
                date: "2024-12-02",
                name: "CS2 Major Championship",
                prizePool: 500000,
                description: "The biggest CS2 tournament of the year"
            },
            {
                date: "2024-12-15",
                name: "League World Finals",
                prizePool: 1000000,
                description: "Global championship with legendary status"
            }
        ]
    },

    // Platform Statistics
    platformStats: {
        registeredPlayers: 150000,
        activeTournaments: 2500,
        matchesPlayed: 50000,
        totalPrizeMoney: 5000000,
        monthlyGrowth: {
            newPlayers: 8500,
            newTournaments: 145,
            prizeIncrease: 15.3
        },
        regionalDistribution: {
            northAmerica: 35,
            europe: 28,
            asiaPacific: 22,
            southAmerica: 10,
            other: 5
        }
    },

    // Player Testimonials
    testimonials: [
        {
            id: 1,
            playerId: "pg_x_2024",
            playerName: "ProGamer_X",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop&crop=center",
            title: "VALORANT Champion",
            quote: "GameArena has transformed my gaming career. The tournaments are well-organized and the prize pools are incredible!",
            rating: 5,
            date: "2024-11-01"
        },
        {
            id: 2,
            playerId: "skillmaster_kr",
            playerName: "SkillMaster",
            avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=60&h=60&fit=crop&crop=center",
            title: "League of Legends Pro",
            quote: "The platform is amazing! Great community, fair competitions, and the best esports experience I've had.",
            rating: 5,
            date: "2024-10-28"
        },
        {
            id: 3,
            playerId: "elite_shooter",
            playerName: "EliteShooter",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=center",
            title: "CS2 Professional",
            quote: "From casual games to professional tournaments, GameArena provides everything a gamer needs to succeed.",
            rating: 5,
            date: "2024-10-25"
        }
    ],

    // API Endpoints (for Laravel Backend Integration)
    apiEndpoints: {
        tournaments: "/api/tournaments",
        liveMatches: "/api/matches/live",
        leaderboards: "/api/leaderboards",
        clubs: "/api/clubs",
        players: "/api/players",
        prizes: "/api/prizes",
        stats: "/api/stats"
    },

    // WebSocket Events (for real-time updates)
    websocketEvents: {
        scoreUpdate: "match.score.update",
        tournamentStart: "tournament.start",
        playerJoin: "player.join",
        chatMessage: "chat.message",
        viewerCount: "viewer.count.update"
    },

    // Configuration
    config: {
        updateIntervals: {
            liveScores: 5000,      // 5 seconds
            viewerCounts: 10000,   // 10 seconds
            leaderboards: 60000,   // 1 minute
            tournamentStatus: 300000 // 5 minutes
        },
        maxPlayersPerTournament: 128,
        minPrizePool: 1000,
        supportedRegions: ["NA", "EU", "APAC", "SA"],
        supportedLanguages: ["en", "es", "fr", "de", "pt", "ko", "ja", "zh"]
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = gamestivalData;
}

// Global variable for browser usage
window.gamestivalData = gamestivalData;

console.log('Gamestival Data Structure Loaded Successfully! 🎮', gamestivalData);