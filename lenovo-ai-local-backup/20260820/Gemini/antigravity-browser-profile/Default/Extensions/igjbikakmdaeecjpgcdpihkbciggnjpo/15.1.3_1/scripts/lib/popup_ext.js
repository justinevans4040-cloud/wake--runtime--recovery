$(document).ready(function(){
	
	chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
	
		 var valid = validUrl(tabs[0].url);
		
		   if(valid==true)
		   {
			    window.close();
				
			    chrome.tabs.sendMessage(tabs[0].id, { message: "ext_click" }, (response) => {
				   
			   })
			
		   }
		  
	
	});
	
	
	function validUrl(tabURL)
	{
		var result = true;
		var not_supported_url = ["chrome://", "chrome.google.com", "addons.mozilla.org", "about:devtools", "about:newtab", "microsoftedge.microsoft.com", "edge://"];
		for(var i=0;i<not_supported_url.length;i++)
		{
			
			if(tabURL.indexOf(not_supported_url[i]) >-1)
			{
				result = false;
				break;	
			}
		}
		
		return result;
		
	}
	
	
})