app.bringToFront();
var doc = app.activeDocument;
if (doc) {
    var layer = doc.activeLayer;
    if (layer && layer.kind == LayerKind.TEXT) {
        try {
            var ppi = doc.resolution;
            // 1. 读取底层物理大小 (比如 16.917)
            var currentPt = layer.textItem.size.as("pt");
            
            // 2. 换算成你 UI 面板上看到的数字 (比如 22.5)
            var uiVal = currentPt * (ppi / 72.0);
            
            // 3. 【核心消除残渣】强行四舍五入到最近的 0.5 (比如 22.56 强行变成 22.5)
            var snappedUiVal = Math.round(uiVal * 2) / 2;
            
            // 4. 加上你要的 2.5 (变成 25.0)
            var newUiVal = snappedUiVal + 2.5;
            
            // 5. 直接赋值，PS UI 会自动接收这个精确数值
            layer.textItem.size = newUiVal;
        } catch(e){}
    }
}