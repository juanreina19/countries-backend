const axios = require('axios');
const Country = require('../models/Country');

// Buscar país por nombre y guardarlo en la BD
exports.searchCountry = async (req, res) => {
    try {
        const { name } = req.params;

        // Primero verificar si ya existe en la BD
        let country = await Country.findOne({
            'name.common': new RegExp(name, 'i')
        });

        if (country) {
            return res.json({
                success: true,
                source: 'database',
                message: 'País encontrado en la base de datos',
                data: country
            });
        }

        // Si no existe, consultar la API externa
        const response = await axios.get(
            `https://restcountries.com/v3.1/name/${name}`
        );

        if (!response.data || response.data.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'País no encontrado'
            });
        }

        // Tomar el primer resultado
        const countryData = response.data[0];

        // Extraer solo la información importante
        const countryToSave = {
            name: {
                common: countryData.name.common,
                official: countryData.name.official
            },
            capital: countryData.capital || [],
            region: countryData.region,
            subregion: countryData.subregion,
            population: countryData.population,
            area: countryData.area,
            languages: countryData.languages || {},
            currencies: countryData.currencies || {},
            flags: countryData.flags,
            maps: countryData.maps,
            borders: countryData.borders || [],
            timezones: countryData.timezones || [],
            cca2: countryData.cca2,
            cca3: countryData.cca3,
            independent: countryData.independent,
            landlocked: countryData.landlocked
        };

        // Guardar en la base de datos
        country = await Country.create(countryToSave);

        res.status(201).json({
            success: true,
            source: 'api',
            message: 'País consultado y guardado en la base de datos',
            data: country
        });

    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Error al buscar el país',
            error: error.message
        });
    }
};

// Obtener todos los países guardados
exports.getAllCountries = async (req, res) => {
    try {
        const countries = await Country.find().sort({ 'name.common': 1 });

        res.json({
            success: true,
            count: countries.length,
            data: countries
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener países',
            error: error.message
        });
    }
};

// Obtener país por ID
exports.getCountryById = async (req, res) => {
    try {
        const country = await Country.findById(req.params.id);

        if (!country) {
            return res.status(404).json({
                success: false,
                message: 'País no encontrado'
            });
        }

        res.json({
            success: true,
            data: country
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener país',
            error: error.message
        });
    }
};

// Eliminar país
exports.deleteCountry = async (req, res) => {
    try {
        const country = await Country.findByIdAndDelete(req.params.id);

        if (!country) {
            return res.status(404).json({
                success: false,
                message: 'País no encontrado'
            });
        }

        res.json({
            success: true,
            message: 'País eliminado exitosamente'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar país',
            error: error.message
        });
    }
};