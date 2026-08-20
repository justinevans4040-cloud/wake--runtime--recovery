if(void 0===annotations)var annotations=[];if(void 0===currentTool)var currentTool=null;if(void 0===_canvasSnapshot)var _canvasSnapshot=null;if(void 0===_selectedAnnotationIdx)var _selectedAnnotationIdx=-1;function _translateAnnotation(e,t,n){let o=JSON.parse(JSON.stringify(e));return"freehand"===o.type?o.points=o.points.map(function(e){return{x:e.x+t,y:e.y+n}}):(o.startX+=t,o.startY+=n,o.endX+=t,o.endY+=n),o}function _drawSingleAnnotation(e,t){e.strokeStyle="#FF3B30",e.lineWidth="freehand"===t.type?t.lineWidth:3,"freehand"===t.type?drawFreehand(e,t.points,t.color,t.lineWidth):"rectangle"===t.type?drawRectangle(e,t.startX,t.startY,t.endX,t.endY):"arrow"===t.type?drawArrow(e,t.startX,t.startY,t.endX,t.endY):"highlight"===t.type&&drawHighlight(e,t.startX,t.startY,t.endX,t.endY)}function showPreviewModal(e,t,n,o,i){$("#screenshotPreviewModal").length&&$("#screenshotPreviewModal").remove();let a=`
  <div id="screenshotPreviewModal" style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
  ">
      <div style="
          background: #f5f5f5; 
          padding: 20px; 
          border-radius: 12px; 
          text-align: center; 
          position: relative; 
          min-width: 600px; 
          max-width: 90%; 
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); 
          overflow: hidden;
      ">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <h4 style="margin: 0; color: #162B35; font-size: 18px;">Screenshot Preview</h4>
              <div style="display: flex; gap: 15px;">
                  <button id="reselectScreenshot" style="
                      padding: 8px 15px; 
                      background-color: transparent; 
                      color: #616161; 
                      border: 2px solid #616161; 
                      border-radius: 8px; 
                      font-size: 14px;cursor:pointer; 
                      transition: all 0.3s ease;">
                      Reselect
                  </button>
                  <button id="copyScreenshot" style="
                      padding: 8px 15px; 
                      background-color: #2196F3; 
                      color: white; 
                      border: none; 
                      border-radius: 8px; cursor:pointer;
                      font-size: 14px;">
                      Copy
                  </button>
                  <button id="cancelScreenshot" style="
                      padding: 8px 15px; 
                      background-color: #f44336; 
                      color: white; 
                      border: none; 
                      border-radius: 8px; cursor:pointer;
                      font-size: 14px;">
                      Cancel
                  </button>
                  <button id="confirmScreenshot" style="
                      padding: 8px 15px; 
                      background-color: #4CAF50; 
                      color: white; 
                      border: none; 
                      border-radius: 8px; cursor:pointer;
                      font-size: 14px;">
                      Save
                  </button>
              </div>
          </div>

<div style="
    position: relative; 
    margin-bottom: 30px; 
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: 80vw;
    max-height: 80vh;
    overflow: hidden;
">
    <img id="screenshotPreviewImage" 
         src="${e}" 
         alt="Screenshot" 
         style="
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            display: block;
         " />
    <canvas id="annotationCanvas" 
            style="
                position: absolute; 
                max-width: 100%; 
                max-height: 100%;
                top: 0; 
                left: 0; 
                pointer-events: none;
            ">
    </canvas>
</div>



  <div id="annotationButtons" 
       style="position: absolute; bottom: 0; 
              display: flex; gap: 25px; justify-content: center; 
              width: 100%; padding: 8px 20px; box-sizing: border-box;    margin-left: -15px;">
    


      <div style="position: relative; text-align: center;">
    <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/draw.svg"  alt="Freehand" id="annotateButton"
         style="width: 25px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" 
         />
 <span class="tooltip">Draw Freehand</span>  </div>
    
             <div style="position: relative; text-align: center;">
  <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/draw_highlight.svg" alt="Highlight" id="highlightButton"
       style="width: 21px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
  <span class="tooltip">Highlight Text</span>
</div>


    <!-- Rectangle Icon -->
    <div style="position: relative; text-align: center;">
       <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/rectangle.svg" alt="Shape (Rectangle)" id="shapeButton"
                style="width: 30px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" 

           />
            <span class="tooltip">Add Shape</span>
    </div>
            <div style="position: relative; text-align: center;">
              <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/draw_arrow.svg" alt="Add Arrow" id="addArrowToImage"
                   style="width: 24px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
              <span class="tooltip">Add Arrow</span>
            </div>

    <!-- Add Text Icon -->
    <div style="position: relative; text-align: center;">
       <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/text.svg" alt="Add Text"  id="addTextToImage"
                style="width: 25px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" 

           />
            <span class="tooltip">Add Text</span>
    </div>
  </div>


<style>
  /* Tooltip Styles */
  .tooltip {
    visibility: hidden;
    position: absolute;
    bottom: 45px;
    left: 50%;
    transform: translateX(-50%);
    background-color: rgba(0, 0, 0, 0.8);
    color: #fff;
    padding: 5px 10px;
    border-radius: 4px;
    font-size: 12px;
    z-index: 100;
    opacity: 0;
    transition: opacity 0.3s, visibility 0.3s;
     width:auto;
    min-width: 50px;
      white-space: nowrap; 
  }

  /* Show Tooltip on Hover */
  #annotationButtons div:hover .tooltip {
    visibility: visible;
    opacity: 1;
  }
</style>


<div id="notification" style="display: none; position: fixed; top: 20px; left: 50%; transform: translateX(-50%); background-color: #4CAF50; color: white; padding: 10px 20px; border-radius: 8px; font-size: 16px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1); z-index: 1000;">
    Copied!
</div>


  `;function s(e){$("#annotationButtons img").css({boxShadow:""}),$(`#${e}`).css({boxShadow:"0px 3px 0px red"})}$("body").append(a),annotations=[],currentTool=null,$("#confirmScreenshot").off("click").on("click",()=>{exportAnnotatedImage().then(e=>{if(0==$("#pageFusionPanelContainer").length){var t={selectedType:2};t.add=!1,t.selected_text="",showPagefusionPopup(t),$("#pageFusionPanelContainer").hide(),setTimeout(function(){chrome.runtime.sendMessage({message:"get_setting"},function(e){"left"==(setting=e.setting).docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==setting.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")}),setTimeout(function(){chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot1",selectedImg:e},function(e){})},500)},500)}else chrome.runtime.sendMessage({message:"get_setting"},function(e){"left"==(setting=e.setting).docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==setting.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")}),chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot1",selectedImg:e},function(e){});$("#screenshotPreviewModal").remove()})}),$("#cancelScreenshot").off("click").on("click",()=>{i(),$("#screenshotPreviewModal").remove()}),document.getElementById("reselectScreenshot").addEventListener("click",()=>{i(),$("#screenshotPreviewModal").remove(),annotations=[],setTimeout(()=>{chrome.runtime.sendMessage({message:"capture",format:"png",quality:100},e=>{let t=new Image;t.src=e.image,t.onload=function(){let e=document.createElement("canvas"),n=e.getContext("2d");e.width=t.width,e.height=t.height,n.drawImage(t,0,0);let o=e.toDataURL("image/jpeg",1);"panel"===window._pnCaptureSource?(chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot1",selectedImg:o}),setTimeout(function(){chrome.runtime.sendMessage({message:"get_setting"},function(e){var t=e.setting;"left"==t.docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==t.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")})},300)):chrome.runtime.sendMessage({message:"save_screenshot_silent",selectedImg:o})}})},200)}),document.getElementById("copyScreenshot").addEventListener("click",()=>{exportAnnotatedImage_copy().then(e=>{let t=new Image;t.src=e,t.onload=()=>{let e=document.createElement("canvas"),n=e.getContext("2d");e.width=t.naturalWidth,e.height=t.naturalHeight,n.drawImage(t,0,0),e.toBlob(e=>{navigator.clipboard.write([new ClipboardItem({"image/png":e})]).then(()=>{(function e(){let t=document.getElementById("notification");t.style.display="block",setTimeout(()=>{t.style.display="none"},2e3)})()}).catch(e=>{})},"image/png",1)}})}),$("#annotateButton").off("click").on("click",function(){clearCanvasEvents(),s("annotateButton"),enableFreehandDrawing()}),$("#highlightButton").off("click").on("click",function(){clearCanvasEvents(),s("highlightButton"),enableHighlighting()}),$("#shapeButton").off("click").on("click",function(){clearCanvasEvents(),s("shapeButton"),enableRectangleDrawing()}),$("#addTextToImage").off("click").on("click",function(){clearCanvasEvents(),s("addTextToImage"),enableTextAddition()}),$("#addArrowToImage").off("click").on("click",function(){clearCanvasEvents(),s("addArrowToImage"),enableArrowDrawing()});let r=document.getElementById("screenshotPreviewImage");r.src=e,r.onload=()=>{let e=document.getElementById("annotationCanvas");e.width=r.offsetWidth,e.height=r.offsetHeight;let t=e.getContext("2d");t.clearRect(0,0,e.width,e.height)}}function clearCanvasEvents(){document.body.style.cursor="";let e=document.getElementById("annotationCanvas");if(!e)return;e.style.cursor="default",e.onmousedown=null,e.onmousemove=null,e.onmouseup=null,e.onmouseleave=null,e.style.pointerEvents="none",$(document).off("keydown.textTool"),$(document).off("keydown.canvasAnn"),_selectedAnnotationIdx=-1;let t=document.getElementById("screenshotPreviewImage");t&&t.parentElement&&$(t.parentElement).off("click.textTool")}function enableFreehandDrawing(){clearCanvasEvents(),currentTool="freehand",setupCanvasEvents()}function enableHighlighting(){clearCanvasEvents(),currentTool="highlight",setupCanvasEvents()}function enableRectangleDrawing(){clearCanvasEvents(),currentTool="rectangle",setupCanvasEvents()}function enableArrowDrawing(){clearCanvasEvents(),currentTool="arrow",setupCanvasEvents()}function setupCanvasEvents(){let e=document.getElementById("annotationCanvas"),t=e.getContext("2d"),n=!1,o=0,i=0,a=0,s=0,r=!1,l=null;e.style.cursor="crosshair",t.strokeStyle="#FF3B30",t.lineWidth="freehand"===currentTool?6:3,e.style.pointerEvents="auto",$(document).off("keydown.canvasAnn").on("keydown.canvasAnn",function(e){("Delete"===e.key||"Backspace"===e.key)&&-1!==_selectedAnnotationIdx&&_selectedAnnotationIdx<annotations.length&&!$(document.activeElement).hasClass("textBox-content")&&(annotations.splice(_selectedAnnotationIdx,1),_selectedAnnotationIdx=-1,redrawCanvas(),e.preventDefault())}),e.onmousedown=r=>{let d=e.getBoundingClientRect(),c=r.clientX-d.left,g=r.clientY-d.top,h=getAnnotationAtPosition(c,g);if(-1!==h){_selectedAnnotationIdx=h;let p=JSON.parse(JSON.stringify(annotations[h]));annotations.splice(h,1),redrawCanvas(),annotations.splice(h,0,p),l={index:h,origAnn:p,startX:c,startY:g},e.style.cursor="grabbing";return}_selectedAnnotationIdx=-1,n=!0,o=c,i=g,a=c,s=g,_canvasSnapshot=t.getImageData(0,0,e.width,e.height),"freehand"===currentTool?annotations.push({type:"freehand",points:[{x:o,y:i}],color:"#FF3B30",lineWidth:t.lineWidth}):"rectangle"===currentTool?annotations.push({type:"rectangle",startX:o,startY:i,endX:o,endY:i}):"arrow"===currentTool?annotations.push({type:"arrow",startX:o,startY:i,endX:o,endY:i}):"highlight"===currentTool&&annotations.push({type:"highlight",startX:o,startY:i,endX:o,endY:i})},e.onmousemove=o=>{let i=e.getBoundingClientRect();if(a=o.clientX-i.left,s=o.clientY-i.top,l){if(r)return;r=!0,requestAnimationFrame(function(){r=!1;let e=a-l.startX,n=s-l.startY,o=_translateAnnotation(l.origAnn,e,n);annotations[l.index]=o,_canvasSnapshot&&t.putImageData(_canvasSnapshot,0,0),_drawSingleAnnotation(t,o)});return}if(!n){e.style.cursor=-1!==getAnnotationAtPosition(a,s)?"grab":"crosshair";return}r||(r=!0,requestAnimationFrame(function(){r=!1;let e=annotations[annotations.length-1];if(e){if("freehand"===currentTool){let n=e.points[e.points.length-1],o=a-n.x,i=s-n.y;o*o+i*i>9&&e.points.push({x:a,y:s})}else e.endX=a,e.endY=s;_canvasSnapshot&&t.putImageData(_canvasSnapshot,0,0),t.strokeStyle="#FF3B30",t.lineWidth="freehand"===currentTool?e.lineWidth:3,"freehand"===e.type?drawFreehand(t,e.points,e.color,e.lineWidth):"rectangle"===e.type?drawRectangle(t,e.startX,e.startY,e.endX,e.endY):"arrow"===e.type?drawArrow(t,e.startX,e.startY,e.endX,e.endY):"highlight"===e.type&&drawHighlight(t,e.startX,e.startY,e.endX,e.endY)}}))},e.onmouseup=t=>{if(l){let o=e.getBoundingClientRect(),i=t.clientX-o.left-l.startX,a=t.clientY-o.top-l.startY;annotations[l.index]=_translateAnnotation(l.origAnn,i,a),l=null,e.style.cursor="grab",redrawCanvas();return}n&&(n=!1,r=!1,redrawCanvas())},e.onmouseleave=()=>{if(l){l=null,redrawCanvas();return}n&&(n=!1,r=!1,redrawCanvas())}}function redrawCanvas(){let e=document.getElementById("annotationCanvas"),t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.strokeStyle="#FF3B30",t.lineWidth=3,annotations.forEach(e=>{"freehand"===e.type?drawFreehand(t,e.points,e.color,e.lineWidth):"rectangle"===e.type?drawRectangle(t,e.startX,e.startY,e.endX,e.endY):"arrow"===e.type?drawArrow(t,e.startX,e.startY,e.endX,e.endY):"highlight"===e.type&&drawHighlight(t,e.startX,e.startY,e.endX,e.endY)}),_canvasSnapshot=t.getImageData(0,0,e.width,e.height)}function drawFreehand(e,t,n,o){if(t.length<2)return;e.strokeStyle=n,e.lineWidth=o,e.lineJoin="round",e.lineCap="round",e.beginPath(),e.moveTo(t[0].x,t[0].y);for(let i=1;i<t.length-1;i++){let a=(t[i].x+t[i+1].x)/2,s=(t[i].y+t[i+1].y)/2;e.quadraticCurveTo(t[i].x,t[i].y,a,s)}let r=t[t.length-1];e.lineTo(r.x,r.y),e.stroke()}function drawHighlight(e,t,n,o,i){e.fillStyle="rgba(255, 255, 0, 0.4)",e.fillRect(t,n,o-t,i-n)}function drawRectangle(e,t,n,o,i){e.beginPath(),e.rect(t,n,o-t,i-n),e.stroke()}function drawArrow(e,t,n,o,i){let a=o-t,s=i-n,r=Math.sqrt(a*a+s*s);if(r<2)return;let l=Math.atan2(s,a),d=Math.min(18,.4*r);e.save(),e.strokeStyle="#FF3B30",e.lineWidth=3,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t,n),e.lineTo(o-.5*d*Math.cos(l),i-.5*d*Math.sin(l)),e.stroke(),e.beginPath(),e.moveTo(o,i),e.lineTo(o-d*Math.cos(l-Math.PI/6),i-d*Math.sin(l-Math.PI/6)),e.lineTo(o-d*Math.cos(l+Math.PI/6),i-d*Math.sin(l+Math.PI/6)),e.closePath(),e.fillStyle="#FF3B30",e.fill(),e.restore()}function getAnnotationAtPosition(e,t){for(let n=annotations.length-1;n>=0;n--){let o=annotations[n];if("freehand"===o.type&&isPointOnFreehand(o,e,t))return n;if("rectangle"===o.type&&isPointOnRectangle(o,e,t))return n;if("arrow"===o.type&&isPointOnArrow(o,e,t))return n;else if("highlight"===o.type&&isPointOnHighlight(o,e,t))return n}return -1}function isPointOnFreehand(e,t,n){for(let o=0;o<e.points.length-1;o++){let i=e.points[o],a=e.points[o+1];if(isPointNearLine(t,n,i.x,i.y,a.x,a.y,10))return!0}return!1}function isPointOnHighlight(e,t,n){let o=Math.min(e.startX,e.endX),i=Math.max(e.startX,e.endX),a=Math.min(e.startY,e.endY),s=Math.max(e.startY,e.endY);return!(t<o-8)&&!(t>i+8)&&!(n<a-8)&&!(n>s+8)&&(8>=Math.abs(t-o)||8>=Math.abs(t-i)||8>=Math.abs(n-a)||8>=Math.abs(n-s))}function isPointOnRectangle(e,t,n){let o=Math.min(e.startX,e.endX),i=Math.max(e.startX,e.endX),a=Math.min(e.startY,e.endY),s=Math.max(e.startY,e.endY);return!(t<o-8)&&!(t>i+8)&&!(n<a-8)&&!(n>s+8)&&(8>=Math.abs(t-o)||8>=Math.abs(t-i)||8>=Math.abs(n-a)||8>=Math.abs(n-s))}function isPointOnArrow(e,t,n){let{startX:o,startY:i,endX:a,endY:s}=e,r=a-o,l=s-i,d=Math.sqrt(r*r+l*l);return 5>Math.abs((t-o)*(l/d)-(n-i)*(r/d))&&t>=Math.min(o,a)&&t<=Math.max(o,a)&&n>=Math.min(i,s)&&n<=Math.max(i,s)}function isPointNearLine(e,t,n,o,i,a,s){let r=i-n,l=a-o,d=Math.sqrt(r*r+l*l);return Math.abs((e-n)*(l/d)-(t-o)*(r/d))<s&&e>=Math.min(n,i)&&e<=Math.max(n,i)&&t>=Math.min(o,a)&&t<=Math.max(o,a)}function enableTextAddition(){clearCanvasEvents(),document.body.style.cursor="crosshair";let e=$("#screenshotPreviewImage").parent();e.off("click.textTool").on("click.textTool",function(t){if($(t.target).closest(".textBox-wrapper").length)return;let n=e[0].getBoundingClientRect(),o=t.clientX-n.left,i=t.clientY-n.top;_createTextBox(o,i,e)}),$(document).off("keydown.textTool").on("keydown.textTool",function(e){if("Delete"===e.key||"Escape"===e.key){if($(document.activeElement).hasClass("textBox-content"))return;let t=$(".textBox-wrapper.tb-selected");t.length&&(t.remove(),e.preventDefault())}})}function _createTextBox(e,t,n){let o=$("<div>",{class:"textBox-wrapper",style:"position:absolute; top:"+t+"px; left:"+e+"px; min-width:80px; z-index:1000; border:1.5px dashed transparent; border-radius:5px; box-sizing:border-box; cursor:move;"}),i=$("<div>",{class:"textBox textBox-content",contenteditable:!0,style:"font-size:24px; color:#FF3B30; font-weight:500; font-family:Arial,sans-serif; padding:5px 10px; background:rgba(255,255,255,0.92); cursor:text; line-height:1.4; border-radius:4px; outline:none; min-width:60px; white-space:pre-wrap; word-break:break-word; user-select:text;"}),a=$("<div>",{class:"textBox-delete-btn",html:"&times;",style:"position:absolute; top:-9px; right:-9px; width:18px; height:18px; background:#FF3B30; color:#fff; border-radius:50%; font-size:14px; line-height:18px; text-align:center; cursor:pointer; font-weight:bold; user-select:none; z-index:1002; display:none;"}).on("mousedown",function(e){e.preventDefault(),e.stopPropagation(),o.remove()});o.append(i).append(a),n.append(o),o.draggable({containment:n,scroll:!1,cancel:".textBox-content",start:function(){_selectTextBox(o)}}),o.draggable("disable"),o.on("mouseenter.tb",function(){o.css("border-color","rgba(255,59,48,0.45)"),a.show()}).on("mouseleave.tb",function(){o.hasClass("tb-selected")||i.is(":focus")||(o.css("border-color","transparent"),a.hide())}),o.on("mousedown.tb",function(e){$(e.target).is(i[0])||$(e.target).hasClass("textBox-delete-btn")||(e.stopPropagation(),i.blur(),_selectTextBox(o))}),i.on("focus",function(){_deselectAllTextBoxes(),o.css("border-color","rgba(255,59,48,0.6)"),a.show(),o.draggable("disable"),o.css("cursor","text")}).on("blur",function(){if(!i.text().trim()){o.remove();return}o.css("border-color","transparent"),o.css("cursor","move"),o.removeClass("tb-selected"),a.hide()}),setTimeout(function(){i.focus()},30)}function _selectTextBox(e){_deselectAllTextBoxes(),e.addClass("tb-selected"),e.css({"border-color":"rgba(255,59,48,0.6)",cursor:"move"}),e.find(".textBox-delete-btn").show(),e.draggable("enable")}function _deselectAllTextBoxes(){$(".textBox-wrapper.tb-selected").each(function(){$(this).removeClass("tb-selected"),$(this).css("border-color","transparent"),$(this).find(".textBox-delete-btn").hide();try{$(this).draggable("disable")}catch(e){}})}function exportAnnotatedImage(){return new Promise(e=>{let t=document.getElementById("screenshotPreviewImage"),n=document.getElementById("annotationCanvas"),o=document.createElement("canvas"),i=o.getContext("2d"),a=t.naturalWidth,s=t.naturalHeight,r=t.width,l=t.height,d=a/r,c=s/l;o.width=a,o.height=s;let g=new Image;g.src=t.src,g.onload=()=>{i.drawImage(g,0,0,o.width,o.height),i.drawImage(n,0,0,o.width,o.height),$(".textBox-wrapper").each(function(){let e=$(this),t=e.find(".textBox-content")[0],n=t?$(t).text().trim():"";if(!n)return;let o=e.position().left*d,a=e.position().top*c,s=window.getComputedStyle(t||this),r=parseFloat(s.fontSize)*d;i.font=`${r}px Arial`,i.fillStyle="#FF3B30",i.fillText(n,o,a+r)});let t=o.toDataURL("image/webp",.8);e(t)}})}function exportAnnotatedImage_copy(){return new Promise(e=>{let t=document.getElementById("screenshotPreviewImage"),n=document.getElementById("annotationCanvas"),o=document.createElement("canvas"),i=o.getContext("2d");o.width=t.width,o.height=t.height;let a=new Image;a.src=t.src,a.onload=()=>{i.drawImage(a,0,0,o.width,o.height),i.drawImage(n,0,0,o.width,o.height),$(".textBox-wrapper").each(function(){let e=$(this),t=e.find(".textBox-content")[0],n=t?$(t).text().trim():"";if(!n)return;let o=e.position().left,a=e.position().top,s=window.getComputedStyle(t||this),r=parseFloat(s.fontSize);i.font=`${r}px Arial`,i.fillStyle="#FF3B30",i.fillText(n,o,a+r)});let t=o.toDataURL("image/png");e(t)}})}$("#screenshotPreviewModal").length&&$("#screenshotPreviewModal").remove(),$(".pageFusionNotification").remove(),chrome.runtime.sendMessage({message:"capture",format:"png",quality:100},e=>{let t=new Image;t.src=e.image,t.onload=function(){let e=document.createElement("canvas"),n=e.getContext("2d");e.width=t.width,e.height=t.height,n.drawImage(t,0,0);let o=e.toDataURL("image/jpeg",1);"panel"===window._pnCaptureSource?(chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot1",selectedImg:o}),setTimeout(function(){chrome.runtime.sendMessage({message:"get_setting"},function(e){var t=e.setting;"left"==t.docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==t.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")})},300)):chrome.runtime.sendMessage({message:"save_screenshot_silent",selectedImg:o})}});