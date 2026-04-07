// Coordinate Tracker Application
class CoordinateTracker {
    constructor() {
        this.loadingEl = document.getElementById('loading');
        this.coordinatesEl = document.getElementById('coordinates');
        this.errorEl = document.getElementById('error');
        this.errorMessageEl = document.getElementById('error-message');
        this.latitudeEl = document.getElementById('latitude');
        this.longitudeEl = document.getElementById('longitude');
        this.accuracyEl = document.getElementById('accuracy');
        this.timestampEl = document.getElementById('timestamp');
        this.refreshBtn = document.getElementById('refresh-btn');
        
        this.init();
    }
    
    init() {
        // Check if geolocation is supported
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by your browser');
            return;
        }
        
        // Get initial location
        this.getLocation();
        
        // Add refresh button listener
        this.refreshBtn.addEventListener('click', () => {
            this.getLocation();
        });
    }
    
    getLocation() {
        this.showLoading();
        
        navigator.geolocation.getCurrentPosition(
            (position) => this.handleSuccess(position),
            (error) => this.handleError(error),
            {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            }
        );
    }
    
    handleSuccess(position) {
        const { latitude, longitude, accuracy } = position.coords;
        const timestamp = new Date(position.timestamp);
        
        this.latitudeEl.textContent = latitude.toFixed(6);
        this.longitudeEl.textContent = longitude.toFixed(6);
        this.accuracyEl.textContent = `±${accuracy.toFixed(2)} meters`;
        this.timestampEl.textContent = timestamp.toLocaleString();
        
        this.showCoordinates();
        
        // Log to console for debugging
        console.log('Location retrieved:', {
            latitude,
            longitude,
            accuracy,
            timestamp: timestamp.toISOString()
        });
    }
    
    handleError(error) {
        let message = 'Unable to retrieve your location';
        
        switch(error.code) {
            case error.PERMISSION_DENIED:
                message = 'Location permission denied. Please enable location access in your browser settings.';
                break;
            case error.POSITION_UNAVAILABLE:
                message = 'Location information is unavailable.';
                break;
            case error.TIMEOUT:
                message = 'The request to get your location timed out.';
                break;
        }
        
        this.showError(message);
        console.error('Geolocation error:', error);
    }
    
    showLoading() {
        this.loadingEl.classList.remove('hidden');
        this.coordinatesEl.classList.add('hidden');
        this.errorEl.classList.add('hidden');
    }
    
    showCoordinates() {
        this.loadingEl.classList.add('hidden');
        this.coordinatesEl.classList.remove('hidden');
        this.errorEl.classList.add('hidden');
    }
    
    showError(message) {
        this.loadingEl.classList.add('hidden');
        this.coordinatesEl.classList.add('hidden');
        this.errorEl.classList.remove('hidden');
        this.errorMessageEl.textContent = message;
    }
}

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new CoordinateTracker();
});

// Made with Bob
