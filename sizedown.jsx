app.bringToFront();
var doc = app.activeDocument;
if (doc) {
    var layer = doc.activeLayer;
    if (layer && layer.kind == LayerKind.TEXT) {
        try {
            var ppi = doc.resolution;
            // 1. 读取底层物理大小
            var currentPt = layer.textItem.size.as("pt");
            
            // 2. 换算成你 UI 面板上看到的数字
            var uiVal = currentPt * (ppi / 72.0);
            
            // 3. 强行四舍五入到最近的 0.5，消除残渣
            var snappedUiVal = Math.round(uiVal * 2) / 2;
            
            // 4. 减去 2.5
            var newUiVal = snappedUiVal - 2.5;
            
            // 5. 【防呆保护】防止字号变成负数或 0（PS 最小字号通常是 0.1）
            if (newUiVal < 0.1) {
                newUiVal = 0.1;
            }
            
            // 6. 直接赋值
            layer.textItem.size = newUiVal;
        } catch(e){}
    }
}