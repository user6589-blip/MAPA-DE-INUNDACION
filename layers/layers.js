var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_USODESUELO_1 = new ol.format.GeoJSON();
var features_USODESUELO_1 = format_USODESUELO_1.readFeatures(json_USODESUELO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_USODESUELO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_USODESUELO_1.addFeatures(features_USODESUELO_1);
var lyr_USODESUELO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_USODESUELO_1, 
                style: style_USODESUELO_1,
                popuplayertitle: 'USO DE SUELO',
                interactive: true,
    title: 'USO DE SUELO<br />\
    <img src="styles/legend/USODESUELO_1_0.png" /> Comercial<br />\
    <img src="styles/legend/USODESUELO_1_1.png" /> Educacion<br />\
    <img src="styles/legend/USODESUELO_1_2.png" /> Residencial<br />\
    <img src="styles/legend/USODESUELO_1_3.png" /> Servicio Social<br />' });
var format_REDDEDRENAJE_2 = new ol.format.GeoJSON();
var features_REDDEDRENAJE_2 = format_REDDEDRENAJE_2.readFeatures(json_REDDEDRENAJE_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_REDDEDRENAJE_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_REDDEDRENAJE_2.addFeatures(features_REDDEDRENAJE_2);
var lyr_REDDEDRENAJE_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_REDDEDRENAJE_2, 
                style: style_REDDEDRENAJE_2,
                popuplayertitle: 'RED DE DRENAJE ',
                interactive: true,
    title: 'RED DE DRENAJE <br />\
    <img src="styles/legend/REDDEDRENAJE_2_0.png" /> Colector Principal<br />\
    <img src="styles/legend/REDDEDRENAJE_2_1.png" /> Colector Secundario<br />' });
var format_VIASDERIESGO_3 = new ol.format.GeoJSON();
var features_VIASDERIESGO_3 = format_VIASDERIESGO_3.readFeatures(json_VIASDERIESGO_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VIASDERIESGO_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VIASDERIESGO_3.addFeatures(features_VIASDERIESGO_3);
var lyr_VIASDERIESGO_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VIASDERIESGO_3, 
                style: style_VIASDERIESGO_3,
                popuplayertitle: 'VIAS DE RIESGO ',
                interactive: true,
    title: 'VIAS DE RIESGO <br />\
    <img src="styles/legend/VIASDERIESGO_3_0.png" /> Alto<br />\
    <img src="styles/legend/VIASDERIESGO_3_1.png" /> Bajo<br />\
    <img src="styles/legend/VIASDERIESGO_3_2.png" /> Medio<br />' });
var format_AREASDERIESGO_4 = new ol.format.GeoJSON();
var features_AREASDERIESGO_4 = format_AREASDERIESGO_4.readFeatures(json_AREASDERIESGO_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREASDERIESGO_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREASDERIESGO_4.addFeatures(features_AREASDERIESGO_4);
var lyr_AREASDERIESGO_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREASDERIESGO_4, 
                style: style_AREASDERIESGO_4,
                popuplayertitle: 'AREAS DE RIESGO',
                interactive: true,
    title: 'AREAS DE RIESGO<br />\
    <img src="styles/legend/AREASDERIESGO_4_0.png" /> Alto<br />\
    <img src="styles/legend/AREASDERIESGO_4_1.png" /> Medio<br />\
    <img src="styles/legend/AREASDERIESGO_4_2.png" /> Bajo<br />' });
var lyr_PENDIENTE_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'PENDIENTE<br />\
    <img src="styles/legend/PENDIENTE_5_0.png" /> Plano (0-2%)<br />\
    <img src="styles/legend/PENDIENTE_5_1.png" /> Inclinación Leve (2-5%)<br />\
    <img src="styles/legend/PENDIENTE_5_2.png" /> Moderado (5-10%)<br />\
    <img src="styles/legend/PENDIENTE_5_3.png" /> Fuerte (10-15%)<br />\
    <img src="styles/legend/PENDIENTE_5_4.png" /> Escarpado (>15%)<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PENDIENTE_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8900448.339176, -363914.530848, -8899570.784480, -363005.892975]
        })
    });
var lyr_MAPADESOMBRAS_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'MAPA DE SOMBRAS<br />\
    <img src="styles/legend/MAPADESOMBRAS_6_0.png" /> 1<br />\
    <img src="styles/legend/MAPADESOMBRAS_6_1.png" /> 254<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/MAPADESOMBRAS_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-8900448.339176, -363914.530848, -8899570.784480, -363005.892975]
        })
    });
var format_CURVASDENIVEL_7 = new ol.format.GeoJSON();
var features_CURVASDENIVEL_7 = format_CURVASDENIVEL_7.readFeatures(json_CURVASDENIVEL_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CURVASDENIVEL_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CURVASDENIVEL_7.addFeatures(features_CURVASDENIVEL_7);
var lyr_CURVASDENIVEL_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CURVASDENIVEL_7, 
                style: style_CURVASDENIVEL_7,
                popuplayertitle: 'CURVAS DE NIVEL ',
                interactive: true,
                title: '<img src="styles/legend/CURVASDENIVEL_7.png" /> CURVAS DE NIVEL '
            });
var format_ZONADEESTUDIO_8 = new ol.format.GeoJSON();
var features_ZONADEESTUDIO_8 = format_ZONADEESTUDIO_8.readFeatures(json_ZONADEESTUDIO_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZONADEESTUDIO_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONADEESTUDIO_8.addFeatures(features_ZONADEESTUDIO_8);
var lyr_ZONADEESTUDIO_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONADEESTUDIO_8, 
                style: style_ZONADEESTUDIO_8,
                popuplayertitle: 'ZONA DE ESTUDIO',
                interactive: true,
                title: '<img src="styles/legend/ZONADEESTUDIO_8.png" /> ZONA DE ESTUDIO'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_USODESUELO_1.setVisible(false);lyr_REDDEDRENAJE_2.setVisible(false);lyr_VIASDERIESGO_3.setVisible(true);lyr_AREASDERIESGO_4.setVisible(true);lyr_PENDIENTE_5.setVisible(false);lyr_MAPADESOMBRAS_6.setVisible(false);lyr_CURVASDENIVEL_7.setVisible(false);lyr_ZONADEESTUDIO_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_USODESUELO_1,lyr_REDDEDRENAJE_2,lyr_VIASDERIESGO_3,lyr_AREASDERIESGO_4,lyr_PENDIENTE_5,lyr_MAPADESOMBRAS_6,lyr_CURVASDENIVEL_7,lyr_ZONADEESTUDIO_8];
lyr_USODESUELO_1.set('fieldAliases', {'fid': 'fid', 'Uso_de_suelo': 'Uso_de_suelo', 'Area_m²': 'Area_m²', });
lyr_REDDEDRENAJE_2.set('fieldAliases', {'fid': 'fid', 'Material': 'Material', 'Diametro_mm': 'Diametro_mm', 'tipo_red': 'tipo_red', });
lyr_VIASDERIESGO_3.set('fieldAliases', {'fid': 'fid', 'Nombre': 'Nombre', 'Tipo_de_via': 'Tipo_de_via', 'Tipo_de_riesgo': 'Tipo_de_riesgo', 'Nivel_de_riesgo': 'Nivel_de_riesgo', 'Longitud': 'Longitud', 'Material_superficie': 'Material_superficie', 'Estado_de_conservacion': 'Estado_de_conservacion', 'Capa_titl': 'Capa_titl', });
lyr_AREASDERIESGO_4.set('fieldAliases', {'fid': 'fid', 'Tipo_de_riesgo': 'Tipo_de_riesgo', 'Nivel_de_riesgo': 'Nivel_de_riesgo', 'Area_m2': 'Area_m2', });
lyr_CURVASDENIVEL_7.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ELEV': 'ELEV', });
lyr_ZONADEESTUDIO_8.set('fieldAliases', {'fid': 'fid', 'Nombre': 'Nombre', 'Area m²': 'Area m²', });
lyr_USODESUELO_1.set('fieldImages', {'fid': 'TextEdit', 'Uso_de_suelo': 'TextEdit', 'Area_m²': 'TextEdit', });
lyr_REDDEDRENAJE_2.set('fieldImages', {'fid': 'TextEdit', 'Material': 'TextEdit', 'Diametro_mm': 'TextEdit', 'tipo_red': 'TextEdit', });
lyr_VIASDERIESGO_3.set('fieldImages', {'fid': 'TextEdit', 'Nombre': 'TextEdit', 'Tipo_de_via': 'TextEdit', 'Tipo_de_riesgo': 'TextEdit', 'Nivel_de_riesgo': 'TextEdit', 'Longitud': 'TextEdit', 'Material_superficie': 'TextEdit', 'Estado_de_conservacion': 'TextEdit', 'Capa_titl': '', });
lyr_AREASDERIESGO_4.set('fieldImages', {'fid': 'TextEdit', 'Tipo_de_riesgo': 'TextEdit', 'Nivel_de_riesgo': 'TextEdit', 'Area_m2': 'TextEdit', });
lyr_CURVASDENIVEL_7.set('fieldImages', {'fid': 'TextEdit', 'ID': 'Range', 'ELEV': 'TextEdit', });
lyr_ZONADEESTUDIO_8.set('fieldImages', {'fid': 'TextEdit', 'Nombre': 'TextEdit', 'Area m²': 'TextEdit', });
lyr_USODESUELO_1.set('fieldLabels', {'fid': 'inline label - visible with data', 'Uso_de_suelo': 'inline label - visible with data', 'Area_m²': 'inline label - visible with data', });
lyr_REDDEDRENAJE_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'Material': 'inline label - visible with data', 'Diametro_mm': 'inline label - visible with data', 'tipo_red': 'inline label - visible with data', });
lyr_VIASDERIESGO_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'Nombre': 'inline label - visible with data', 'Tipo_de_via': 'inline label - visible with data', 'Tipo_de_riesgo': 'inline label - visible with data', 'Nivel_de_riesgo': 'inline label - visible with data', 'Longitud': 'inline label - visible with data', 'Material_superficie': 'inline label - visible with data', 'Estado_de_conservacion': 'inline label - visible with data', 'Capa_titl': 'hidden field', });
lyr_AREASDERIESGO_4.set('fieldLabels', {'fid': 'inline label - visible with data', 'Tipo_de_riesgo': 'inline label - visible with data', 'Nivel_de_riesgo': 'inline label - visible with data', 'Area_m2': 'inline label - visible with data', });
lyr_CURVASDENIVEL_7.set('fieldLabels', {'fid': 'inline label - visible with data', 'ID': 'inline label - visible with data', 'ELEV': 'inline label - visible with data', });
lyr_ZONADEESTUDIO_8.set('fieldLabels', {'fid': 'inline label - visible with data', 'Nombre': 'inline label - visible with data', 'Area m²': 'inline label - visible with data', });
lyr_ZONADEESTUDIO_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});