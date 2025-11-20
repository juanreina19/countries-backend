const mongoose = require('mongoose');

const countrySchema = new mongoose.Schema({
    name: {
        common: { type: String, required: true, unique: true },
        official: { type: String, required: true }
    },
    capital: [String],
    region: String,
    subregion: String,
    population: Number,
    area: Number,
    languages: Object,
    currencies: Object,
    flags: {
        png: String,
        svg: String,
        alt: String
    },
    maps: {
        googleMaps: String,
        openStreetMaps: String
    },
    borders: [String],
    timezones: [String],
    cca2: String,
    cca3: String,
    independent: Boolean,
    landlocked: Boolean
}, {
    timestamps: true
});

module.exports = mongoose.model('Country', countrySchema);