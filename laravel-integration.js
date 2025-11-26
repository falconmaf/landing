// Laravel Integration Helper
// Add this script to connect your landing page with Laravel 12 backend

class LaravelIntegration {
    constructor(baseUrl = '', csrfToken = '') {
        this.baseUrl = baseUrl;
        this.csrfToken = csrfToken;
        this.headers = {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': csrfToken,
            'Accept': 'application/json'
        };
    }

    // Tournament API calls
    async getTournaments() {
        try {
            const response = await fetch(`${this.baseUrl}/api/tournaments`, {
                headers: this.headers
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching tournaments:', error);
            return [];
        }
    }

    async getLiveMatches() {
        try {
            const response = await fetch(`${this.baseUrl}/api/matches/live`, {
                headers: this.headers
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching live matches:', error);
            return [];
        }
    }

    async getLeaderboards(game = 'overall') {
        try {
            const response = await fetch(`${this.baseUrl}/api/leaderboards?game=${game}`, {
                headers: this.headers
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching leaderboards:', error);
            return [];
        }
    }

    async getClubs() {
        try {
            const response = await fetch(`${this.baseUrl}/api/clubs`, {
                headers: this.headers
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching clubs:', error);
            return [];
        }
    }

    async getPlatformStats() {
        try {
            const response = await fetch(`${this.baseUrl}/api/stats`, {
                headers: this.headers
            });
            return await response.json();
        } catch (error) {
            console.error('Error fetching platform stats:', error);
            return {};
        }
    }

    // Tournament registration
    async registerForTournament(tournamentId, playerData) {
        try {
            const response = await fetch(`${this.baseUrl}/api/tournaments/${tournamentId}/register`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(playerData)
            });
            return await response.json();
        } catch (error) {
            console.error('Error registering for tournament:', error);
            throw error;
        }
    }

    // WebSocket connection for real-time updates
    connectWebSocket() {
        if (typeof window.Echo !== 'undefined') {
            // Laravel Echo setup
            window.Echo.channel('tournaments')
                .listen('TournamentUpdated', (e) => {
                    this.updateTournamentDisplay(e.tournament);
                });

            window.Echo.channel('matches')
                .listen('MatchScoreUpdated', (e) => {
                    this.updateMatchScore(e.match);
                });

            window.Echo.channel('leaderboards')
                .listen('LeaderboardUpdated', (e) => {
                    this.updateLeaderboards(e.leaderboard);
                });
        }
    }

    // Update display methods
    updateTournamentDisplay(tournament) {
        const tournamentCard = document.querySelector(`[data-tournament-id="${tournament.id}"]`);
        if (tournamentCard) {
            // Update tournament card with new data
            const progressBar = tournamentCard.querySelector('.progress-fill');
            if (progressBar) {
                progressBar.style.width = `${tournament.progress}%`;
            }

            const status = tournamentCard.querySelector('.tournament-status');
            if (status) {
                status.textContent = tournament.status.toUpperCase();
                status.className = `tournament-status ${tournament.status}`;
            }
        }
    }

    updateMatchScore(match) {
        const matchCard = document.querySelector(`[data-match-id="${match.id}"]`);
        if (matchCard) {
            const scoreElements = matchCard.querySelectorAll('.score');
            if (scoreElements.length >= 2) {
                scoreElements[0].textContent = match.score1;
                scoreElements[1].textContent = match.score2;
                
                // Add animation to updated score
                scoreElements.forEach(el => {
                    el.style.transform = 'scale(1.2)';
                    el.style.color = '#ffaa00';
                    setTimeout(() => {
                        el.style.transform = 'scale(1)';
                        el.style.color = '#00f5ff';
                    }, 500);
                });
            }
        }
    }

    updateLeaderboards(leaderboard) {
        const activeTab = document.querySelector('.tab-btn.active');
        if (activeTab && activeTab.dataset.tab === leaderboard.game) {
            this.renderLeaderboard(leaderboard.data);
        }
    }

    renderLeaderboard(players) {
        const leaderboardTable = document.querySelector('.leaderboard-table');
        if (!leaderboardTable) return;

        // Clear existing rows except header
        const existingRows = leaderboardTable.querySelectorAll('.table-row');
        existingRows.forEach(row => row.remove());

        // Add new rows
        players.forEach((player, index) => {
            const row = this.createLeaderboardRow(player, index + 1);
            leaderboardTable.appendChild(row);
        });
    }

    createLeaderboardRow(player, rank) {
        const row = document.createElement('div');
        row.className = `table-row ${rank === 1 ? 'champion' : ''}`;
        row.innerHTML = `
            <div class="rank">
                ${rank === 1 ? '<i class="fas fa-crown"></i>' : ''}
                <span>${rank}</span>
            </div>
            <div class="player">
                <img src="${player.avatar || 'https://via.placeholder.com/40x40'}" alt="Player">
                <div class="player-info">
                    <span class="name">${player.playerName}</span>
                    <span class="country">${player.country} ${player.countryName}</span>
                </div>
            </div>
            <div class="points">${player.points}</div>
            <div class="wins">${player.wins}</div>
            <div class="earnings">$${player.earnings.toLocaleString()}</div>
        `;
        return row;
    }

    // Initialize real data loading
    async initializePage() {
        try {
            // Load initial data
            const [tournaments, liveMatches, leaderboards, clubs, stats] = await Promise.all([
                this.getTournaments(),
                this.getLiveMatches(),
                this.getLeaderboards(),
                this.getClubs(),
                this.getPlatformStats()
            ]);

            // Update displays
            this.updateTournamentsDisplay(tournaments);
            this.updateLiveMatchesDisplay(liveMatches);
            this.updateLeaderboardsDisplay(leaderboards);
            this.updateClubsDisplay(clubs);
            this.updateStatsDisplay(stats);

            // Connect WebSocket for real-time updates
            this.connectWebSocket();

        } catch (error) {
            console.error('Error initializing page:', error);
            // Fall back to mock data
            console.log('Falling back to mock data');
        }
    }

    updateTournamentsDisplay(tournaments) {
        const tournamentsGrid = document.querySelector('.tournaments-grid');
        if (tournamentsGrid && tournaments.length > 0) {
            // Replace mock tournament cards with real data
            tournaments.forEach(tournament => {
                const card = this.createTournamentCard(tournament);
                // Replace existing or append new cards
            });
        }
    }

    createTournamentCard(tournament) {
        // Create tournament card HTML with real data
        return document.createElement('div'); // Placeholder
    }

    // Error handling
    handleApiError(error, fallbackData) {
        console.error('API Error:', error);
        return fallbackData || [];
    }
}

// Laravel Blade integration helper
function getLaravelData() {
    // Get data passed from Laravel Blade template
    const laravelData = window.laravelData || {};
    return {
        csrfToken: laravelData.csrfToken || document.querySelector('meta[name="csrf-token"]')?.content || '',
        baseUrl: laravelData.baseUrl || '',
        user: laravelData.user || null
    };
}

// Initialize Laravel integration when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const laravelData = getLaravelData();
    
    // Initialize Laravel integration
    window.laravelIntegration = new LaravelIntegration(
        laravelData.baseUrl,
        laravelData.csrfToken
    );

    // Load real data if available, otherwise use mock data
    if (laravelData.baseUrl) {
        window.laravelIntegration.initializePage();
    } else {
        console.log('Laravel backend not configured, using mock data');
    }
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LaravelIntegration;
}

/* 
Laravel Backend Setup Instructions:

1. Create API Routes (routes/api.php):
Route::get('/tournaments', [TournamentController::class, 'index']);
Route::get('/matches/live', [MatchController::class, 'live']);
Route::get('/leaderboards', [LeaderboardController::class, 'index']);
Route::get('/clubs', [ClubController::class, 'index']);
Route::get('/stats', [StatsController::class, 'platform']);
Route::post('/tournaments/{tournament}/register', [TournamentController::class, 'register']);

2. Create Controllers with proper API responses:
return response()->json([
    'status' => 'success',
    'data' => $tournaments,
    'meta' => ['total' => $tournaments->count()]
]);

3. Set up Laravel Echo for WebSocket (optional):
composer require pusher/pusher-php-server
npm install laravel-echo pusher-js

4. Configure CORS in config/cors.php:
'paths' => ['api/*', 'broadcasting/auth'],
'allowed_origins' => ['*'], // Configure properly for production

5. Pass data to Blade template:
@section('head')
<script>
window.laravelData = {
    csrfToken: "{{ csrf_token() }}",
    baseUrl: "{{ config('app.url') }}",
    user: @json(auth()->user())
};
</script>
@endsection
*/