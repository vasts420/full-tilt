var wms_layers = [];


        var lyr_WorldStreetMap_0 = new ol.layer.Tile({
            'title': 'World Street Map',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Fulltiltstops_1 = new ol.format.GeoJSON();
var features_Fulltiltstops_1 = format_Fulltiltstops_1.readFeatures(json_Fulltiltstops_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fulltiltstops_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fulltiltstops_1.addFeatures(features_Fulltiltstops_1);
cluster_Fulltiltstops_1 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Fulltiltstops_1
});
var lyr_Fulltiltstops_1 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Fulltiltstops_1, 
                style: style_Fulltiltstops_1,
                popuplayertitle: 'Full tilt stops',
                interactive: true,
                title: '<img src="styles/legend/Fulltiltstops_1.png" /> Full tilt stops'
            });

lyr_WorldStreetMap_0.setVisible(true);lyr_Fulltiltstops_1.setVisible(true);
var layersList = [lyr_WorldStreetMap_0,lyr_Fulltiltstops_1];
lyr_Fulltiltstops_1.set('fieldAliases', {'fid': 'fid', 'Book name': 'Book name', 'Modern name': 'Modern name', 'Transport': 'Transport', 'Country': 'Country', 'Date': 'Date', 'x': 'x', 'y': 'y', 'multimedia': 'multimedia', });
lyr_Fulltiltstops_1.set('fieldImages', {'fid': 'TextEdit', 'Book name': 'TextEdit', 'Modern name': 'TextEdit', 'Transport': 'TextEdit', 'Country': 'TextEdit', 'Date': 'DateTime', 'x': 'TextEdit', 'y': 'TextEdit', 'multimedia': 'ExternalResource', });
lyr_Fulltiltstops_1.set('fieldLabels', {'fid': 'hidden field', 'Book name': 'inline label - always visible', 'Modern name': 'inline label - always visible', 'Transport': 'inline label - always visible', 'Country': 'inline label - always visible', 'Date': 'inline label - always visible', 'x': 'hidden field', 'y': 'hidden field', 'multimedia': 'no label', });
lyr_Fulltiltstops_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});