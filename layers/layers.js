var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 0.809000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_poligoni_saxelwodeba_1 = new ol.format.GeoJSON();
var features_poligoni_saxelwodeba_1 = format_poligoni_saxelwodeba_1.readFeatures(json_poligoni_saxelwodeba_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_poligoni_saxelwodeba_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_poligoni_saxelwodeba_1.addFeatures(features_poligoni_saxelwodeba_1);
var lyr_poligoni_saxelwodeba_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_poligoni_saxelwodeba_1, 
                style: style_poligoni_saxelwodeba_1,
                popuplayertitle: 'poligoni_saxelwodeba',
                interactive: true,
    title: 'poligoni_saxelwodeba<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_0.png" /> bagrationi<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_1.png" /> baias baza<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_2.png" /> baramia<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_3.png" /> botanikuri<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_4.png" /> bulvari<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_5.png" /> dzveli qarxana<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_6.png" /> eklesia<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_7.png" /> moedani<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_8.png" /> moedani meore<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_9.png" /> nangrevebi<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_10.png" /> skateparki<br />\
    <img src="styles/legend/poligoni_saxelwodeba_1_11.png" /> <br />' });
var format_gzebi_2 = new ol.format.GeoJSON();
var features_gzebi_2 = format_gzebi_2.readFeatures(json_gzebi_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gzebi_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gzebi_2.addFeatures(features_gzebi_2);
var lyr_gzebi_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gzebi_2, 
                style: style_gzebi_2,
                popuplayertitle: 'gzebi',
                interactive: true,
    title: 'gzebi<br />\
    <img src="styles/legend/gzebi_2_0.png" /> aghmashenebeli<br />\
    <img src="styles/legend/gzebi_2_1.png" /> baramia<br />\
    <img src="styles/legend/gzebi_2_2.png" /> baratashvili<br />\
    <img src="styles/legend/gzebi_2_3.png" /> bulvari<br />\
    <img src="styles/legend/gzebi_2_4.png" /> chitawyari<br />\
    <img src="styles/legend/gzebi_2_5.png" /> javaxishvili<br />\
    <img src="styles/legend/gzebi_2_6.png" /> kostava<br />\
    <img src="styles/legend/gzebi_2_7.png" /> qantaria<br />\
    <img src="styles/legend/gzebi_2_8.png" /> rafava<br />\
    <img src="styles/legend/gzebi_2_9.png" /> tavisufleba<br />\
    <img src="styles/legend/gzebi_2_10.png" /> <br />' });
var format_mdinare_3 = new ol.format.GeoJSON();
var features_mdinare_3 = format_mdinare_3.readFeatures(json_mdinare_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mdinare_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mdinare_3.addFeatures(features_mdinare_3);
var lyr_mdinare_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mdinare_3, 
                style: style_mdinare_3,
                popuplayertitle: 'mdinare',
                interactive: true,
                title: '<img src="styles/legend/mdinare_3.png" /> mdinare'
            });
var format_bank_4 = new ol.format.GeoJSON();
var features_bank_4 = format_bank_4.readFeatures(json_bank_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bank_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bank_4.addFeatures(features_bank_4);
var lyr_bank_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bank_4, 
                style: style_bank_4,
                popuplayertitle: 'bank',
                interactive: true,
                title: '<img src="styles/legend/bank_4.png" /> bank'
            });
var format_atm_5 = new ol.format.GeoJSON();
var features_atm_5 = format_atm_5.readFeatures(json_atm_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_atm_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_atm_5.addFeatures(features_atm_5);
var lyr_atm_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_atm_5, 
                style: style_atm_5,
                popuplayertitle: 'atm',
                interactive: true,
                title: '<img src="styles/legend/atm_5.png" /> atm'
            });
var format_uechveli_sanaxavi_6 = new ol.format.GeoJSON();
var features_uechveli_sanaxavi_6 = format_uechveli_sanaxavi_6.readFeatures(json_uechveli_sanaxavi_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_uechveli_sanaxavi_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_uechveli_sanaxavi_6.addFeatures(features_uechveli_sanaxavi_6);
var lyr_uechveli_sanaxavi_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_uechveli_sanaxavi_6, 
                style: style_uechveli_sanaxavi_6,
                popuplayertitle: 'uechveli_sanaxavi',
                interactive: true,
                title: '<img src="styles/legend/uechveli_sanaxavi_6.png" /> uechveli_sanaxavi'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_poligoni_saxelwodeba_1.setVisible(true);lyr_gzebi_2.setVisible(true);lyr_mdinare_3.setVisible(true);lyr_bank_4.setVisible(true);lyr_atm_5.setVisible(true);lyr_uechveli_sanaxavi_6.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_poligoni_saxelwodeba_1,lyr_gzebi_2,lyr_mdinare_3,lyr_bank_4,lyr_atm_5,lyr_uechveli_sanaxavi_6];
lyr_poligoni_saxelwodeba_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'saxelwodeba': 'saxelwodeba', 'el_energia': 'el_energia', 'misamarti': 'misamarti', 'area_WGS': 'area_WGS', 'area_UTM': 'area_UTM', 'edit': 'edit', 'edit_num': 'edit_num', });
lyr_gzebi_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'quchis saxeli': 'quchis saxeli', 'gza_sigrdze_WGS': 'gza_sigrdze_WGS', 'gza_sigrdze_UTM': 'gza_sigrdze_UTM', 'edit': 'edit', 'edit_num': 'edit_num', });
lyr_mdinare_3.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_bank_4.set('fieldAliases', {'fid': 'fid', '1185733831': '1185733831', '2601': '2601', 'bank': 'bank', 'ლიბ�': 'ლიბ�', '734955.855': '734955.855', '4708047.58': '4708047.58', });
lyr_atm_5.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'x': 'x', 'y': 'y', });
lyr_uechveli_sanaxavi_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'x_WGS': 'x_WGS', 'y_WGS': 'y_WGS', 'x_UTM': 'x_UTM', 'y_UTM': 'y_UTM', });
lyr_poligoni_saxelwodeba_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'saxelwodeba': 'TextEdit', 'el_energia': 'TextEdit', 'misamarti': 'TextEdit', 'area_WGS': '', 'area_UTM': '', 'edit': '', 'edit_num': '', });
lyr_gzebi_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'quchis saxeli': 'TextEdit', 'gza_sigrdze_WGS': '', 'gza_sigrdze_UTM': '', 'edit': '', 'edit_num': '', });
lyr_mdinare_3.set('fieldImages', {'fid': '', 'id': 'TextEdit', });
lyr_bank_4.set('fieldImages', {'fid': 'TextEdit', '1185733831': 'TextEdit', '2601': 'TextEdit', 'bank': 'TextEdit', 'ლიბ�': 'TextEdit', '734955.855': 'TextEdit', '4708047.58': 'TextEdit', });
lyr_atm_5.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'name': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', });
lyr_uechveli_sanaxavi_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'x_WGS': 'TextEdit', 'y_WGS': 'TextEdit', 'x_UTM': 'Range', 'y_UTM': 'Range', });
lyr_poligoni_saxelwodeba_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'saxelwodeba': 'header label - always visible', 'el_energia': 'header label - always visible', 'misamarti': 'header label - always visible', 'area_WGS': 'no label', 'area_UTM': 'no label', 'edit': 'no label', 'edit_num': 'no label', });
lyr_gzebi_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'quchis saxeli': 'header label - always visible', 'gza_sigrdze_WGS': 'header label - always visible', 'gza_sigrdze_UTM': 'no label', 'edit': 'no label', 'edit_num': 'no label', });
lyr_mdinare_3.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_bank_4.set('fieldLabels', {'fid': 'no label', '1185733831': 'no label', '2601': 'no label', 'bank': 'no label', 'ლიბ�': 'no label', '734955.855': 'no label', '4708047.58': 'no label', });
lyr_atm_5.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'header label - always visible', 'x': 'no label', 'y': 'no label', });
lyr_uechveli_sanaxavi_6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'x_WGS': 'no label', 'y_WGS': 'no label', 'x_UTM': 'no label', 'y_UTM': 'no label', });
lyr_uechveli_sanaxavi_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});