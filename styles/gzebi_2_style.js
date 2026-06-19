var size = 0;
var placement = 'point';
function categories_gzebi_2(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'aghmashenebeli':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(101,157,226,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'baramia':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(121,240,177,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'baratashvili':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(209,181,42,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'bulvari':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(236,164,135,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'chitawyari':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(211,123,147,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'javaxishvili':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(164,55,227,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'kostava':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(108,238,96,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'qantaria':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(221,101,199,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'rafava':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(81,67,202,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'tavisufleba':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(119,236,238,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
default:
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(152,220,43,1.0)', lineDash: null, lineCap: 'round', lineJoin: 'round', width: 7.068}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_gzebi_2 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("quchis saxeli");
    var labelFont = "13.0px \'Open Sans\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "#fafafa";
    var bufferWidth = 3.0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'line';
    if (feature.get("quchis saxeli") !== null) {
        labelText = String(feature.get("quchis saxeli"));
    }
    
    var style = categories_gzebi_2(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
