var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_KepadatanPendudukKotaYogyakarta_1 = new ol.format.GeoJSON();
var features_KepadatanPendudukKotaYogyakarta_1 = format_KepadatanPendudukKotaYogyakarta_1.readFeatures(json_KepadatanPendudukKotaYogyakarta_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KepadatanPendudukKotaYogyakarta_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KepadatanPendudukKotaYogyakarta_1.addFeatures(features_KepadatanPendudukKotaYogyakarta_1);
var lyr_KepadatanPendudukKotaYogyakarta_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KepadatanPendudukKotaYogyakarta_1, 
                style: style_KepadatanPendudukKotaYogyakarta_1,
                popuplayertitle: 'Kepadatan Penduduk Kota Yogyakarta',
                interactive: true,
    title: 'Kepadatan Penduduk Kota Yogyakarta<br />\
    <img src="styles/legend/KepadatanPendudukKotaYogyakarta_1_0.png" /> Rendah (8-12 per km2)<br />\
    <img src="styles/legend/KepadatanPendudukKotaYogyakarta_1_1.png" /> Sedang (12-14 per km2)<br />\
    <img src="styles/legend/KepadatanPendudukKotaYogyakarta_1_2.png" /> Tinggi (14-18 per km2)<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_KepadatanPendudukKotaYogyakarta_1.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_KepadatanPendudukKotaYogyakarta_1];
lyr_KepadatanPendudukKotaYogyakarta_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'TIPADM': 'TIPADM', 'WADMKC': 'Kecamatan', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'LUAS': 'LUAS', 'Field': 'Field', 'Join_No': 'Join_No', 'Join_Luas': 'Luas Wilayah', 'Join_Pendu': 'Jumlah Penduduk', 'Join_Kepad': 'Kepadatan Penduduk (ribu per km2)', 'Join_Banji': 'Join_Banji', 'Join_Cuaca': 'Join_Cuaca', 'Join_Erups': 'Join_Erups', 'Join_Gelom': 'Join_Gelom', 'Join_Gel_1': 'Join_Gel_1', 'Join_Gempa': 'Join_Gempa', 'Join_Kebak': 'Join_Kebak', 'Join_Keker': 'Join_Keker', 'Join_Tanah': 'Join_Tanah', });
lyr_KepadatanPendudukKotaYogyakarta_1.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'TIPADM': 'Hidden', 'WADMKC': 'TextEdit', 'WADMKD': 'Hidden', 'WADMKK': 'Hidden', 'WADMPR': 'Hidden', 'LUAS': 'TextEdit', 'Field': 'Hidden', 'Join_No': 'Hidden', 'Join_Luas': 'TextEdit', 'Join_Pendu': 'TextEdit', 'Join_Kepad': 'TextEdit', 'Join_Banji': 'Hidden', 'Join_Cuaca': 'Hidden', 'Join_Erups': 'Hidden', 'Join_Gelom': 'Hidden', 'Join_Gel_1': 'Hidden', 'Join_Gempa': 'Hidden', 'Join_Kebak': 'Hidden', 'Join_Keker': 'Hidden', 'Join_Tanah': 'Hidden', });
lyr_KepadatanPendudukKotaYogyakarta_1.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'LUAS': 'inline label - always visible', 'Join_Luas': 'inline label - always visible', 'Join_Pendu': 'inline label - always visible', 'Join_Kepad': 'inline label - always visible', });
lyr_KepadatanPendudukKotaYogyakarta_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});