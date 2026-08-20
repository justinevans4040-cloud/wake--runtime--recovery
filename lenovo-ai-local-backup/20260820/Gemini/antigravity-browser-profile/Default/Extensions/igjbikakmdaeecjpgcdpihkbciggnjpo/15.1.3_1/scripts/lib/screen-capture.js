if(void 0===annotations)var active,timeout,jcrop,selection,annotations=[];if(void 0===currentTool)var currentTool=null;if(void 0===_canvasSnapshot)var _canvasSnapshot=null;if(void 0===_selectedAnnotationIdx)var _selectedAnnotationIdx=-1;var overlay=(active=!1,e=>{active="boolean"==typeof e?e:null===e?active:!active,$(".jcrop-holder")[active?"show":"hide"](),chrome.runtime.sendMessage({message:"active",active})}),image=e=>{var t=new Image;t.id="fake-image",t.src=chrome.runtime.getURL("images/pixel.png"),t.onload=()=>{$("body").append(t),e()}},init=e=>{$("#fake-image").Jcrop({bgOpacity:.8,bgColor:"#000",addClass:"jcrop-light",onSelect(e){selection=e,capture()},onChange(e){selection=e},onRelease(){setTimeout(()=>{selection=null},100)}},function t(){jcrop=this,$(".jcrop-hline, .jcrop-vline").css({backgroundImage:`url(${chrome.runtime.getURL("/images/Jcrop.gif")})`,opacity:1}),selection&&jcrop.setSelect([selection.x,selection.y,selection.x2,selection.y2,]),e&&e()})};function showPreviewModal(e,t,n,o,i){$("#screenshotPreviewModal").length&&$("#screenshotPreviewModal").remove();let a=`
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


<div style="background: #f5f5f5; padding: 20px; border-radius: 12px; text-align: center; position: relative; min-width: 600px;min-height: 150px;max-width:90%; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h4 style="margin: 0; color: #162B35; font-family: 'Arial', sans-serif; font-size: 18px;">
            Screenshot Preview
        </h4>
        <div style="display: flex; gap: 15px;">
     
           <button id="reselectScreenshot" 
        style="padding: 8px 15px; background-color: transparent; color: #616161;cursor:pointer; border: 2px solid #616161; border-radius: 8px; font-size: 14px; transition: all 0.3s ease;">
        Reselect
    </button>
       <button id="copyScreenshot" style="padding: 8px 15px; background-color: #2196F3;cursor:pointer; color: white; border: none; border-radius: 8px; font-size: 14px; transition: background-color 0.3s ease;">
                Copy
            </button>
            <button id="cancelScreenshot" style="padding: 8px 15px; background-color: #f44336; cursor:pointer;color: white; border: none; border-radius: 8px; font-size: 14px; transition: background-color 0.3s ease;">
                Cancel
            </button>
            <button id="confirmScreenshot" style="padding: 8px 15px; background-color: #4CAF50;cursor:pointer; color: white; border: none; border-radius: 8px; font-size: 14px; transition: background-color 0.3s ease;">
                Save
            </button>
        </div>
    </div>
    
 

  <div style="position: relative; overflow-y: auto; max-height: 75vh"> <!-- Add max-height and overflow-y here -->
          <img id="screenshotPreviewImage" src="${e}" alt="Screenshot" width="${t}" height="${n}" style="transition: transform 0.3s ease;" />
          <canvas id="annotationCanvas" width="${t}" height="${n}" style="position: absolute; top: 0; left: 0; pointer-events: none;"></canvas>
 </div>

          <!-- Buttons Container -->
          <div id="annotationButtons" 
               style="display: flex; gap: 25px; justify-content: center; 
                      width: 100%; padding: 2px 20px; box-sizing: border-box; margin-top: 10px;">
            <div style="position: relative; text-align: center;">
              <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/draw.svg" alt="Freehand" id="annotateButton"
                   style="width: 25px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
              <span class="tooltip">Draw Freehand</span>
            </div>
            <div style="position: relative; text-align: center;">
  <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/draw_highlight.svg" alt="Highlight" id="highlightButton"
       style="width: 21px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
  <span class="tooltip">Highlight Text</span>
</div>

            <div style="position: relative; text-align: center;">
              <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/rectangle.svg" alt="Shape (Rectangle)" id="shapeButton"
                   style="width: 30px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
              <span class="tooltip">Add Shape</span>
            </div>
            <div style="position: relative; text-align: center;">
              <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/draw_arrow.svg" alt="Add Arrow" id="addArrowToImage"
                   style="width: 24px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
              <span class="tooltip">Add Arrow</span>
            </div>
            <div style="position: relative; text-align: center;">
              <img src="chrome-extension://igjbikakmdaeecjpgcdpihkbciggnjpo/images/text.svg" alt="Add Text" id="addTextToImage"
                   style="width: 25px; height: 30px; cursor: pointer; transition: transform 0.3s ease;" />
              <span class="tooltip">Add Text</span>
            </div>
          </div>


<style>

   #copyScreenshot {
      cursor: pointer;
    }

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


  `;$("body").append(a),annotations=[],currentTool=null;let r=document.getElementById("screenshotPreviewImage"),s=document.getElementById("annotationCanvas");function l(e){$("#annotationButtons img").css({boxShadow:""}),$(`#${e}`).css({boxShadow:"0px 3px 0px red"})}r.onload=()=>{s.width=r.naturalWidth,s.height=r.naturalHeight,s.style.width=`${r.width}px`,s.style.height=`${r.height}px`},$("#confirmScreenshot").off("click").on("click",()=>{exportAnnotatedImage().then(e=>{if(0==$("#pageFusionPanelContainer").length){var t={selectedType:2};t.add=!1,t.selected_text="",showPagefusionPopup(t),$("#pageFusionPanelContainer").hide(),setTimeout(function(){chrome.runtime.sendMessage({message:"get_setting"},function(e){"left"==(setting=e.setting).docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==setting.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")}),setTimeout(function(){chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot",selectedImg:e},function(e){})},500)},500)}else chrome.runtime.sendMessage({message:"get_setting"},function(e){"left"==(setting=e.setting).docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==setting.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")}),chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot",selectedImg:e},function(e){});$("#screenshotPreviewModal").remove()})}),$("#cancelScreenshot").off("click").on("click",()=>{i(),$("#screenshotPreviewModal").remove()}),document.getElementById("reselectScreenshot").addEventListener("click",()=>{i(),$("#screenshotPreviewModal").remove(),annotations=[],void 0!==jcrop&&(jcrop.release(),jcrop.destroy()),selection=null,init(()=>{overlay(!0)})}),document.getElementById("copyScreenshot").addEventListener("click",()=>{exportAnnotatedImage_copy().then(e=>{let t=new Image;t.src=e,t.onload=()=>{let e=document.createElement("canvas"),n=e.getContext("2d");e.width=t.naturalWidth,e.height=t.naturalHeight,n.drawImage(t,0,0),e.toBlob(e=>{navigator.clipboard.write([new ClipboardItem({"image/png":e})]).then(()=>{(function e(){let t=document.getElementById("notification");t.style.display="block",setTimeout(()=>{t.style.display="none"},2e3)})()}).catch(e=>{})},"image/png",1)}})}),$("#annotateButton").off("click").on("click",function(){clearCanvasEvents(),l("annotateButton"),enableFreehandDrawing()}),$("#highlightButton").off("click").on("click",function(){clearCanvasEvents(),l("highlightButton"),enableHighlighting()}),$("#shapeButton").off("click").on("click",function(){clearCanvasEvents(),l("shapeButton"),enableRectangleDrawing()}),$("#addTextToImage").off("click").on("click",function(){clearCanvasEvents(),l("addTextToImage"),enableTextAddition()}),$("#addArrowToImage").off("click").on("click",function(){clearCanvasEvents(),l("addArrowToImage"),enableArrowDrawing()});let c=document.getElementById("screenshotPreviewImage");c.src=e,c.onload=()=>{let e=document.getElementById("annotationCanvas");e.width=c.offsetWidth,e.height=c.offsetHeight;let t=e.getContext("2d");t.clearRect(0,0,e.width,e.height)}}function clearCanvasEvents(){document.body.style.cursor="";let e=document.getElementById("annotationCanvas");if(!e)return;e.style.cursor="default",e.onmousedown=null,e.onmousemove=null,e.onmouseup=null,e.onmouseleave=null,e.style.pointerEvents="none",$(document).off("keydown.textTool"),$(document).off("keydown.canvasAnn"),_selectedAnnotationIdx=-1;let t=document.getElementById("screenshotPreviewImage");t&&t.parentElement&&$(t.parentElement).off("click.textTool")}function enableFreehandDrawing(){clearCanvasEvents(),currentTool="freehand",setupCanvasEvents()}function enableHighlighting(){clearCanvasEvents(),currentTool="highlight",setupCanvasEvents()}function enableRectangleDrawing(){clearCanvasEvents(),currentTool="rectangle",setupCanvasEvents()}function enableArrowDrawing(){clearCanvasEvents(),currentTool="arrow",setupCanvasEvents()}function setupCanvasEvents(){let e=document.getElementById("annotationCanvas"),t=e.getContext("2d"),n=!1,o=0,i=0,a=0,r=0,s=!1,l=null;e.style.cursor="crosshair",t.strokeStyle="#FF3B30",t.lineWidth="freehand"===currentTool?6:3,e.style.pointerEvents="auto",$(document).off("keydown.canvasAnn").on("keydown.canvasAnn",function(e){("Delete"===e.key||"Backspace"===e.key)&&-1!==_selectedAnnotationIdx&&_selectedAnnotationIdx<annotations.length&&!$(document.activeElement).hasClass("textBox-content")&&(annotations.splice(_selectedAnnotationIdx,1),_selectedAnnotationIdx=-1,redrawCanvas(),e.preventDefault())}),e.onmousedown=s=>{let c=e.getBoundingClientRect(),d=s.clientX-c.left,g=s.clientY-c.top,h=getAnnotationAtPosition(d,g);if(-1!==h){_selectedAnnotationIdx=h;let p=JSON.parse(JSON.stringify(annotations[h]));annotations.splice(h,1),redrawCanvas(),annotations.splice(h,0,p),l={index:h,origAnn:p,startX:d,startY:g},e.style.cursor="grabbing";return}_selectedAnnotationIdx=-1,n=!0,o=d,i=g,a=d,r=g,_canvasSnapshot=t.getImageData(0,0,e.width,e.height),"freehand"===currentTool?annotations.push({type:"freehand",points:[{x:o,y:i}],color:"#FF3B30",lineWidth:t.lineWidth}):"rectangle"===currentTool?annotations.push({type:"rectangle",startX:o,startY:i,endX:o,endY:i}):"arrow"===currentTool?annotations.push({type:"arrow",startX:o,startY:i,endX:o,endY:i}):"highlight"===currentTool&&annotations.push({type:"highlight",startX:o,startY:i,endX:o,endY:i})},e.onmousemove=o=>{let i=e.getBoundingClientRect();if(a=o.clientX-i.left,r=o.clientY-i.top,l){if(s)return;s=!0,requestAnimationFrame(function(){s=!1;let e=a-l.startX,n=r-l.startY,o=_translateAnnotation(l.origAnn,e,n);annotations[l.index]=o,_canvasSnapshot&&t.putImageData(_canvasSnapshot,0,0),_drawSingleAnnotation(t,o)});return}if(!n){e.style.cursor=-1!==getAnnotationAtPosition(a,r)?"grab":"crosshair";return}s||(s=!0,requestAnimationFrame(function(){s=!1;let e=annotations[annotations.length-1];if(e){if("freehand"===currentTool){let n=e.points[e.points.length-1],o=a-n.x,i=r-n.y;o*o+i*i>9&&e.points.push({x:a,y:r})}else e.endX=a,e.endY=r;_canvasSnapshot&&t.putImageData(_canvasSnapshot,0,0),t.strokeStyle="#FF3B30",t.lineWidth="freehand"===currentTool?e.lineWidth:3,"freehand"===e.type?drawFreehand(t,e.points,e.color,e.lineWidth):"rectangle"===e.type?drawRectangle(t,e.startX,e.startY,e.endX,e.endY):"arrow"===e.type?drawArrow(t,e.startX,e.startY,e.endX,e.endY):"highlight"===e.type&&drawHighlight(t,e.startX,e.startY,e.endX,e.endY)}}))},e.onmouseup=t=>{if(l){let o=e.getBoundingClientRect(),i=t.clientX-o.left-l.startX,a=t.clientY-o.top-l.startY;annotations[l.index]=_translateAnnotation(l.origAnn,i,a),l=null,e.style.cursor="grab",redrawCanvas();return}n&&(n=!1,s=!1,redrawCanvas())},e.onmouseleave=()=>{if(l){l=null,redrawCanvas();return}n&&(n=!1,s=!1,redrawCanvas())}}function redrawCanvas(){let e=document.getElementById("annotationCanvas"),t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.strokeStyle="#FF3B30",t.lineWidth=3,annotations.forEach(e=>{"freehand"===e.type?drawFreehand(t,e.points,e.color,e.lineWidth):"rectangle"===e.type?drawRectangle(t,e.startX,e.startY,e.endX,e.endY):"arrow"===e.type?drawArrow(t,e.startX,e.startY,e.endX,e.endY):"highlight"===e.type&&drawHighlight(t,e.startX,e.startY,e.endX,e.endY)}),_canvasSnapshot=t.getImageData(0,0,e.width,e.height)}function drawFreehand(e,t,n,o){if(t.length<2)return;e.strokeStyle=n,e.lineWidth=o,e.lineJoin="round",e.lineCap="round",e.beginPath(),e.moveTo(t[0].x,t[0].y);for(let i=1;i<t.length-1;i++){let a=(t[i].x+t[i+1].x)/2,r=(t[i].y+t[i+1].y)/2;e.quadraticCurveTo(t[i].x,t[i].y,a,r)}let s=t[t.length-1];e.lineTo(s.x,s.y),e.stroke()}function drawHighlight(e,t,n,o,i){e.fillStyle="rgba(255, 255, 0, 0.4)",e.fillRect(t,n,o-t,i-n)}function drawRectangle(e,t,n,o,i){e.beginPath(),e.rect(t,n,o-t,i-n),e.stroke()}function drawArrow(e,t,n,o,i){let a=o-t,r=i-n,s=Math.sqrt(a*a+r*r);if(s<2)return;let l=Math.atan2(r,a),c=Math.min(18,.4*s);e.save(),e.strokeStyle="#FF3B30",e.lineWidth=3,e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t,n),e.lineTo(o-.5*c*Math.cos(l),i-.5*c*Math.sin(l)),e.stroke(),e.beginPath(),e.moveTo(o,i),e.lineTo(o-c*Math.cos(l-Math.PI/6),i-c*Math.sin(l-Math.PI/6)),e.lineTo(o-c*Math.cos(l+Math.PI/6),i-c*Math.sin(l+Math.PI/6)),e.closePath(),e.fillStyle="#FF3B30",e.fill(),e.restore()}function getAnnotationAtPosition(e,t){for(let n=annotations.length-1;n>=0;n--){let o=annotations[n];if("freehand"===o.type&&isPointOnFreehand(o,e,t))return n;if("rectangle"===o.type&&isPointOnRectangle(o,e,t))return n;if("arrow"===o.type&&isPointOnArrow(o,e,t))return n;else if("highlight"===o.type&&isPointOnHighlight(o,e,t))return n}return -1}function isPointOnFreehand(e,t,n){for(let o=0;o<e.points.length-1;o++){let i=e.points[o],a=e.points[o+1];if(isPointNearLine(t,n,i.x,i.y,a.x,a.y,10))return!0}return!1}function isPointOnHighlight(e,t,n){let o=Math.min(e.startX,e.endX),i=Math.max(e.startX,e.endX),a=Math.min(e.startY,e.endY),r=Math.max(e.startY,e.endY);return!(t<o-8)&&!(t>i+8)&&!(n<a-8)&&!(n>r+8)&&(8>=Math.abs(t-o)||8>=Math.abs(t-i)||8>=Math.abs(n-a)||8>=Math.abs(n-r))}function isPointOnRectangle(e,t,n){let o=Math.min(e.startX,e.endX),i=Math.max(e.startX,e.endX),a=Math.min(e.startY,e.endY),r=Math.max(e.startY,e.endY);return!(t<o-8)&&!(t>i+8)&&!(n<a-8)&&!(n>r+8)&&(8>=Math.abs(t-o)||8>=Math.abs(t-i)||8>=Math.abs(n-a)||8>=Math.abs(n-r))}function isPointOnArrow(e,t,n){let{startX:o,startY:i,endX:a,endY:r}=e,s=a-o,l=r-i,c=Math.sqrt(s*s+l*l);return 5>Math.abs((t-o)*(l/c)-(n-i)*(s/c))&&t>=Math.min(o,a)&&t<=Math.max(o,a)&&n>=Math.min(i,r)&&n<=Math.max(i,r)}function isPointNearLine(e,t,n,o,i,a,r){let s=i-n,l=a-o,c=Math.sqrt(s*s+l*l);return Math.abs((e-n)*(l/c)-(t-o)*(s/c))<r&&e>=Math.min(n,i)&&e<=Math.max(n,i)&&t>=Math.min(o,a)&&t<=Math.max(o,a)}function enableTextAddition(){clearCanvasEvents(),document.body.style.cursor="crosshair";let e=$("#screenshotPreviewImage").parent();e.off("click.textTool").on("click.textTool",function(t){if($(t.target).closest(".textBox-wrapper").length)return;let n=e[0].getBoundingClientRect(),o=t.clientX-n.left,i=t.clientY-n.top;_createTextBox(o,i,e)}),$(document).off("keydown.textTool").on("keydown.textTool",function(e){if("Delete"===e.key||"Escape"===e.key){if($(document.activeElement).hasClass("textBox-content"))return;let t=$(".textBox-wrapper.tb-selected");t.length&&(t.remove(),e.preventDefault())}})}function exportAnnotatedImage(){return new Promise(e=>{let t=document.getElementById("screenshotPreviewImage"),n=document.getElementById("annotationCanvas"),o=document.createElement("canvas"),i=o.getContext("2d");o.width=t.width,o.height=t.height;let a=new Image;a.src=t.src,a.onload=()=>{i.drawImage(a,0,0,o.width,o.height),i.drawImage(n,0,0,o.width,o.height),$(".textBox-wrapper").each(function(){let e=$(this),t=e.find(".textBox-content")[0],n=t?$(t).text().trim():"";if(!n)return;let o=e.position().left,a=e.position().top,r=window.getComputedStyle(t||this),s=parseFloat(r.fontSize);i.font=`${s}px Arial`,i.fillStyle="#FF3B30",i.fillText(n,o,a+s)});let t=o.toDataURL("image/webp");e(t)}})}function exportAnnotatedImage_copy(){return new Promise(e=>{let t=document.getElementById("screenshotPreviewImage"),n=document.getElementById("annotationCanvas"),o=document.createElement("canvas"),i=o.getContext("2d");o.width=t.width,o.height=t.height;let a=new Image;a.src=t.src,a.onload=()=>{i.drawImage(a,0,0,o.width,o.height),i.drawImage(n,0,0,o.width,o.height),$(".textBox-wrapper").each(function(){let e=$(this),t=e.find(".textBox-content")[0],n=t?$(t).text().trim():"";if(!n)return;let o=e.position().left,a=e.position().top,r=window.getComputedStyle(t||this),s=parseFloat(r.fontSize);i.font=`${s}px Arial`,i.fillStyle="#FF3B30",i.fillText(n,o,a+s)});let t=o.toDataURL("image/png");e(t)}})}$("#screenshotPreviewModal").length&&$("#screenshotPreviewModal").remove();var capture=e=>{selection&&(jcrop.release(),setTimeout(()=>{var e=selection;chrome.runtime.sendMessage({message:"capture",format:"png",quality:100},t=>{overlay(!1),crop(t.image,e,devicePixelRatio,!0,"png",(e,t,n)=>{"panel"===window._pnCaptureSource?(chrome.runtime.sendMessage({message:"add_to_notebook_Screenshot",selectedImg:e}),setTimeout(function(){chrome.runtime.sendMessage({message:"get_setting"},function(e){var t=e.setting;"left"==t.docking_style?$("#pageFusionPanelContainer").show("slide",{direction:"left"},"fast"):"right"==t.docking_style&&$("#pageFusionPanelContainer").show("slide",{direction:"right"},"fast")})},300)):chrome.runtime.sendMessage({message:"save_screenshot_silent",selectedImg:e}),selection=null})})},50))};function crop(e,t,n,o,i,a){var r=t.y*n,s=t.x*n,l=t.w*n,c=t.h*n,d=1!==n&&o?l:t.w,g=1!==n&&o?c:t.h,h=t.w,p=t.h,u=null,f=null;if(u||(f=document.createElement("template"),u=document.createElement("canvas"),$("body").append(f),f.appendChild(u)),u.width=d,u.height=g,e instanceof Array)!function t(n,o){if(e.length===n){o();return}var i=new Image;i.onload=()=>{u.getContext("2d").drawImage(i,s,r,l,c,0,e[n].offset,d,g),t(++n,o)},i.src=e[n].image}(0,()=>{a(u.toDataURL(`image/${i}`))});else{var v=new Image;v.onload=()=>{u.getContext("2d").drawImage(v,s,r,l,c,0,0,d,g),a(u.toDataURL(`image/${i}`),h,p)},v.src=e}}window.addEventListener("resize",()=>{clearTimeout(timeout),timeout=setTimeout(()=>{jcrop.destroy(),init(()=>overlay(null))},100)}),jcrop?(overlay(),capture(!0)):image(()=>init(()=>{overlay(),capture()}));